import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'
import { io as createClient, type Socket } from 'socket.io-client'
import {
  createRemoteServer,
  type RemoteServerInstance,
} from '../src/server.ts'
import type { DeckRemoteState } from '../src/types.ts'

function waitForEvent<T>(
  socket: Socket,
  event: string,
  timeoutMs = 3000,
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      socket.off(event, onEvent)
      reject(new Error(`Timeout esperando evento "${event}"`))
    }, timeoutMs)

    const onEvent = (payload: T) => {
      clearTimeout(timer)
      resolve(payload)
    }

    socket.once(event, onEvent)
  })
}

async function createViewerSession(baseUrl: string, totalSlides = 16) {
  const viewer = createClient(baseUrl, {
    auth: { role: 'viewer' },
    transports: ['websocket'],
    reconnection: false,
  })
  await waitForEvent(viewer, 'connect')

  const initialState = {
    currentIndex: 0,
    totalSlides,
    slideTitle: 'Portada',
    slideSection: 'Inicio',
    notes: 'Notas iniciales',
    blackout: false,
  }

  const created = await new Promise<{
    ok: boolean
    sessionId: string
    viewerSecret: string
    controllerToken: string
  }>((resolve) => {
    viewer.emit('viewer:create-session', initialState, resolve)
  })

  assert.equal(created.ok, true)
  assert.ok(created.controllerToken.length >= 24)
  assert.ok(created.viewerSecret.length >= 32)

  return { viewer, created, initialState }
}

describe('Sparky Remote Control Server', () => {
  let server: RemoteServerInstance | null = null
  const openSockets: Socket[] = []

  afterEach(async () => {
    for (const socket of openSockets.splice(0)) {
      socket.disconnect()
    }
    if (server) {
      await server.stop()
      server = null
    }
  })

  it('expone /api/remote/health y /api/remote/network sin incluir localhost', async () => {
    server = createRemoteServer({ host: '127.0.0.1', port: 0 })
    const { port } = await server.start()
    const baseUrl = `http://127.0.0.1:${port}`

    const healthRes = await fetch(`${baseUrl}/api/remote/health`)
    assert.equal(healthRes.status, 200)
    assert.deepEqual(await healthRes.json(), { ok: true })

    const netRes = await fetch(`${baseUrl}/api/remote/network`)
    assert.equal(netRes.status, 200)
    const netBody = (await netRes.json()) as {
      interfaces: Array<{ address: string }>
      recommendedIp: string | null
    }
    assert.ok(Array.isArray(netBody.interfaces))
    for (const iface of netBody.interfaces) {
      assert.notEqual(iface.address, '127.0.0.1')
      assert.equal(iface.address.startsWith('169.254.'), false)
    }

    const notFoundRes = await fetch(`${baseUrl}/api/remote/unknown`)
    assert.equal(notFoundRes.status, 404)
  })

  it('vincula un controlador válido, sincroniza estado, navega en ambos sentidos y respeta límites', async () => {
    server = createRemoteServer({ host: '127.0.0.1', port: 0 })
    const { port } = await server.start()
    const baseUrl = `http://127.0.0.1:${port}`

    const { viewer, created } = await createViewerSession(baseUrl, 3)
    openSockets.push(viewer)

    // Simular lógica fuente de verdad del visor
    let deckIndex = 0
    let screenEffect: 'none' | 'blackout' | 'whiteout' | 'dim' | 'qa' = 'none'
    let activeZoomImageId: string | null = null
    const slideImages = [{ id: 'img-0', label: 'Figura 1 · Mapa funcional' }]
    const titles = ['Portada', 'Arquitectura', 'Cierre']
    viewer.on(
      'viewer:command',
      (cmd: {
        commandId: string
        type:
          | 'next'
          | 'prev'
          | 'toggle-blackout'
          | 'set-screen-effect'
          | 'zoom-image'
          | 'close-zoom'
        imageId?: string
        effect?: 'none' | 'blackout' | 'whiteout' | 'dim' | 'qa'
      }) => {
        if (cmd.type === 'next') deckIndex = Math.min(2, deckIndex + 1)
        if (cmd.type === 'prev') deckIndex = Math.max(0, deckIndex - 1)
        if (cmd.type === 'toggle-blackout') {
          screenEffect = screenEffect === 'blackout' ? 'none' : 'blackout'
        }
        if (cmd.type === 'set-screen-effect' && cmd.effect) {
          screenEffect = cmd.effect
        }
        if (cmd.type === 'zoom-image' && cmd.imageId) {
          activeZoomImageId = cmd.imageId
        }
        if (cmd.type === 'close-zoom') activeZoomImageId = null
        viewer.emit('viewer:state', {
          currentIndex: deckIndex,
          totalSlides: 3,
          slideTitle: titles[deckIndex],
          slideSection: 'Sección',
          notes: `Nota ${deckIndex + 1}`,
          blackout: screenEffect === 'blackout',
          screenEffect,
          slideImages,
          activeZoomImageId,
          ackCommandId: cmd.commandId,
        })
      },
    )

    const presencePromise = waitForEvent<{ connected: boolean }>(
      viewer,
      'viewer:controller-presence',
    )

    const controller = createClient(baseUrl, {
      auth: { role: 'controller', token: created.controllerToken },
      transports: ['websocket'],
      reconnection: false,
    })
    openSockets.push(controller)

    const initialSync = await waitForEvent<DeckRemoteState>(
      controller,
      'remote:state',
    )
    assert.equal(initialSync.currentIndex, 0)
    assert.equal(initialSync.slideTitle, 'Portada')

    const presence = await presencePromise
    assert.equal(presence.connected, true)

    // Límite inferior: prev en diapositiva 0 permanece en 0
    const stateAfterPrevBoundary = waitForEvent<DeckRemoteState>(
      controller,
      'remote:state',
    )
    controller.emit('remote:command', { commandId: 'cmd_0001', type: 'prev' })
    assert.equal((await stateAfterPrevBoundary).currentIndex, 0)

    // Avanzar desde celular
    const stateAfterNext = waitForEvent<DeckRemoteState>(
      controller,
      'remote:state',
    )
    controller.emit('remote:command', { commandId: 'cmd_0002', type: 'next' })
    const syncedNext = await stateAfterNext
    assert.equal(syncedNext.currentIndex, 1)
    assert.equal(syncedNext.slideTitle, 'Arquitectura')
    assert.equal(syncedNext.ackCommandId, 'cmd_0002')

    // Comando duplicado (mismo commandId) debe ignorarse
    const duplicateAck = await new Promise<{ ok: boolean; duplicate?: boolean }>(
      (resolve) => {
        controller.emit(
          'remote:command',
          { commandId: 'cmd_0002', type: 'next' },
          resolve,
        )
      },
    )
    assert.equal(duplicateAck.ok, true)
    assert.equal(duplicateAck.duplicate, true)
    assert.equal(deckIndex, 1)

    // Navegación simultánea desde el teclado del visor (salta a la última)
    deckIndex = 2
    const stateFromKeyboard = waitForEvent<DeckRemoteState>(
      controller,
      'remote:state',
    )
    viewer.emit('viewer:state', {
      currentIndex: deckIndex,
      totalSlides: 3,
      slideTitle: titles[deckIndex],
      slideSection: 'Fin',
      notes: 'Nota 3',
      blackout: false,
      screenEffect: 'none',
    })
    assert.equal((await stateFromKeyboard).currentIndex, 2)

    // Límite superior: next en última diapositiva permanece en 2
    const stateAfterEndBoundary = waitForEvent<DeckRemoteState>(
      controller,
      'remote:state',
    )
    controller.emit('remote:command', { commandId: 'cmd_0003', type: 'next' })
    assert.equal((await stateAfterEndBoundary).currentIndex, 2)

    // Oscurecer y restaurar pantalla
    const stateBlackout = waitForEvent<DeckRemoteState>(
      controller,
      'remote:state',
    )
    controller.emit('remote:command', {
      commandId: 'cmd_0004',
      type: 'toggle-blackout',
    })
    assert.equal((await stateBlackout).blackout, true)

    // Validar comando de efecto de pantalla (set-screen-effect)
    const stateQaEffect = waitForEvent<DeckRemoteState>(
      controller,
      'remote:state',
    )
    controller.emit('remote:command', {
      commandId: 'cmd_0004b',
      type: 'set-screen-effect',
      effect: 'qa',
    })
    assert.equal((await stateQaEffect).screenEffect, 'qa')

    // Maximizar y minimizar imagen de la diapositiva desde el control remoto
    const stateZoomed = waitForEvent<DeckRemoteState>(
      controller,
      'remote:state',
    )
    controller.emit('remote:command', {
      commandId: 'cmd_0005',
      type: 'zoom-image',
      imageId: 'img-0',
    })
    const zoomed = await stateZoomed
    assert.equal(zoomed.activeZoomImageId, 'img-0')
    assert.equal(zoomed.slideImages.length, 1)

    const stateMinimized = waitForEvent<DeckRemoteState>(
      controller,
      'remote:state',
    )
    controller.emit('remote:command', {
      commandId: 'cmd_0006',
      type: 'close-zoom',
    })
    assert.equal((await stateMinimized).activeZoomImageId, null)

    // Touchpad / zoom continuo hacia el visor
    const viewportPromise = waitForEvent<{ scale?: number; dx?: number }>(
      viewer,
      'viewer:viewport',
    )
    controller.emit('remote:viewport', { scale: 2.2, dx: 0.15 })
    const viewportUpdate = await viewportPromise
    assert.equal(viewportUpdate.scale, 2.2)
    assert.equal(viewportUpdate.dx, 0.15)
  })

  it('rechaza sesiones inválidas y comandos no permitidos', async () => {
    server = createRemoteServer({ host: '127.0.0.1', port: 0 })
    const { port } = await server.start()
    const baseUrl = `http://127.0.0.1:${port}`

    const badController = createClient(baseUrl, {
      auth: { role: 'controller', token: 'token-invalido-123456' },
      transports: ['websocket'],
      reconnection: false,
    })
    openSockets.push(badController)

    const errorPayload = await waitForEvent<{ code: string }>(
      badController,
      'remote:error',
    )
    assert.equal(errorPayload.code, 'INVALID_TOKEN')

    // Comando malformado o arbitrario rechazado en sesión válida
    const { viewer, created } = await createViewerSession(baseUrl, 5)
    openSockets.push(viewer)

    const controller = createClient(baseUrl, {
      auth: { role: 'controller', token: created.controllerToken },
      transports: ['websocket'],
      reconnection: false,
    })
    openSockets.push(controller)
    await waitForEvent(controller, 'remote:connected')

    const invalidCmdAck = await new Promise<{ ok: boolean; error?: string }>(
      (resolve) => {
        controller.emit(
          'remote:command',
          { commandId: 'cmd_exec', type: 'exec-shell' },
          resolve,
        )
      },
    )
    assert.equal(invalidCmdAck.ok, false)
    assert.equal(invalidCmdAck.error, 'INVALID_COMMAND')
  })

  it('resincroniza el estado tras reconexión temporal y permite desconectar o invalidar la sesión', async () => {
    server = createRemoteServer({ host: '127.0.0.1', port: 0 })
    const { port } = await server.start()
    const baseUrl = `http://127.0.0.1:${port}`

    const { viewer, created } = await createViewerSession(baseUrl, 10)
    openSockets.push(viewer)

    const initialPresence = waitForEvent<{ connected: boolean }>(
      viewer,
      'viewer:controller-presence',
    )

    const controller1 = createClient(baseUrl, {
      auth: { role: 'controller', token: created.controllerToken },
      transports: ['websocket'],
      reconnection: false,
    })
    openSockets.push(controller1)
    await waitForEvent(controller1, 'remote:connected')
    assert.equal((await initialPresence).connected, true)

    // Simular pérdida temporal de Wi-Fi / bloqueo de pantalla del celular
    const disconnectPresence = waitForEvent<{ connected: boolean }>(
      viewer,
      'viewer:controller-presence',
    )
    controller1.disconnect()
    assert.equal((await disconnectPresence).connected, false)

    // Mientras el celular está desconectado, la presentación avanza normalmente en la PC
    viewer.emit('viewer:state', {
      currentIndex: 6,
      totalSlides: 10,
      slideTitle: 'Diapositiva 7',
      slideSection: 'Resultados',
      notes: 'Notas actualizadas',
      blackout: false,
    })

    // El celular recupera la conexión con el mismo token y recibe el estado actualizado
    const controller2 = createClient(baseUrl, {
      auth: { role: 'controller', token: created.controllerToken },
      transports: ['websocket'],
      reconnection: false,
    })
    openSockets.push(controller2)

    const resynced = await waitForEvent<DeckRemoteState>(
      controller2,
      'remote:state',
    )
    assert.equal(resynced.currentIndex, 6)
    assert.equal(resynced.slideTitle, 'Diapositiva 7')

    // Desconectar el dispositivo desde la computadora
    const kickedPromise = waitForEvent<{ reason: string }>(
      controller2,
      'remote:kicked',
    )
    await new Promise((resolve) => {
      viewer.emit('viewer:disconnect-controller', resolve)
    })
    assert.equal((await kickedPromise).reason, 'disconnected-by-viewer')

    // Finalizar sesión invalida el token permanentemente
    await new Promise((resolve) => {
      viewer.emit('viewer:end-session', resolve)
    })

    const controllerAfterEnd = createClient(baseUrl, {
      auth: { role: 'controller', token: created.controllerToken },
      transports: ['websocket'],
      reconnection: false,
    })
    openSockets.push(controllerAfterEnd)

    const invalidAfterEnd = await waitForEvent<{ code: string }>(
      controllerAfterEnd,
      'remote:error',
    )
    assert.equal(invalidAfterEnd.code, 'INVALID_TOKEN')
  })

  it('mantiene viva la sesión cuando el visor navega temporalmente (ej. al editor) y vuelve', async () => {
    server = createRemoteServer({ host: '127.0.0.1', port: 0 })
    const { port } = await server.start()
    const baseUrl = `http://127.0.0.1:${port}`

    const { viewer, created } = await createViewerSession(baseUrl, 8)
    openSockets.push(viewer)

    const controller = createClient(baseUrl, {
      auth: { role: 'controller', token: created.controllerToken },
      transports: ['websocket'],
      reconnection: false,
    })
    openSockets.push(controller)
    await waitForEvent(controller, 'remote:connected')

    // El visor se desmonta al entrar al editor (desconecta sin emitir viewer:end-session)
    const offlineNotice = waitForEvent<{ online: boolean }>(
      controller,
      'remote:viewer-status',
    )
    viewer.disconnect()
    assert.equal((await offlineNotice).online, false)

    // El visor vuelve a la presentación y reconecta con sessionId + viewerSecret
    const onlineNotice = waitForEvent<{ online: boolean }>(
      controller,
      'remote:viewer-status',
    )
    const viewerRejoined = createClient(baseUrl, {
      auth: {
        role: 'viewer',
        sessionId: created.sessionId,
        viewerSecret: created.viewerSecret,
      },
      transports: ['websocket'],
      reconnection: false,
    })
    openSockets.push(viewerRejoined)

    const readyPayload = await waitForEvent<{
      sessionId: string
      controllerConnected: boolean
    }>(viewerRejoined, 'viewer:session-ready')
    assert.equal(readyPayload.sessionId, created.sessionId)
    assert.equal(readyPayload.controllerConnected, true)
    assert.equal((await onlineNotice).online, true)
  })
})
