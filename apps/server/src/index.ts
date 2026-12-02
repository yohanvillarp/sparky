import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadAuthConfig } from './auth.ts'
import { getLocalNetworkCandidates } from './network.ts'
import { createRemoteServer } from './server.ts'

const currentDir = path.dirname(fileURLToPath(import.meta.url))
const defaultWebDistDir = path.resolve(currentDir, '../../web/dist')

const isProduction =
  process.env.NODE_ENV === 'production' || process.env.SERVE_WEB === 'true'
const port = Number(process.env.PORT ?? process.env.REMOTE_PORT ?? 4174)
const authConfig = loadAuthConfig()

const server = createRemoteServer({
  host: '0.0.0.0',
  port,
  webDistDir: isProduction ? defaultWebDistDir : null,
  authConfig,
})

const { port: boundPort } = await server.start()
const { recommendedIp } = getLocalNetworkCandidates()

console.log(
  `[sparky/server] Activo en http://0.0.0.0:${boundPort}` +
    (isProduction ? ' (modo producción + web estática)' : ' (modo desarrollo)') +
    (authConfig.enabled ? ' · acceso protegido por claves' : ' · acceso abierto local') +
    (!isProduction && recommendedIp ? ` · IP LAN: ${recommendedIp}` : ''),
)

async function handleShutdown() {
  await server.stop()
  process.exit(0)
}

process.on('SIGINT', () => void handleShutdown())
process.on('SIGTERM', () => void handleShutdown())
