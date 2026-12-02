import {
  Check,
  Copy,
  Power,
  RefreshCw,
  Smartphone,
  Unplug,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react'
import QRCode from 'qrcode'
import { useEffect, useState } from 'react'
import { SparkyLoader, SparkyMascot } from '@/shared/ui'
import {
  isDisallowedQrHost,
  type NetworkInterfaceOption,
  type ViewerServerStatus,
} from '../model/types'

interface RemotePairingModalProps {
  serverStatus: ViewerServerStatus
  errorMessage: string | null
  hasActiveSession: boolean
  controllerConnected: boolean
  isPublicOrigin: boolean
  interfaces: NetworkInterfaceOption[]
  selectedIp: string
  remoteUrl: string | null
  onSelectIp: (ip: string) => void
  onRefreshNetwork: () => void
  onDisconnectController: () => void
  onEndSession: () => void
  onClose: () => void
}

async function copyTextFallback(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fallback para HTTP en red local
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

export function RemotePairingModal({
  serverStatus,
  errorMessage,
  hasActiveSession,
  controllerConnected,
  isPublicOrigin,
  interfaces,
  selectedIp,
  remoteUrl,
  onSelectIp,
  onRefreshNetwork,
  onDisconnectController,
  onEndSession,
  onClose,
}: RemotePairingModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let cancelled = false
    if (!remoteUrl) {
      return
    }

    QRCode.toDataURL(remoteUrl, {
      width: 248,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#171916',
        light: '#FCFCF8',
      },
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrDataUrl(null)
        }
      })

    return () => {
      cancelled = true
    }
  }, [remoteUrl])

  const hostIsInvalid = selectedIp.trim().length > 0 && isDisallowedQrHost(selectedIp)
  const displayedQr = remoteUrl ? qrDataUrl : null

  const handleCopy = async () => {
    if (!remoteUrl) return
    const ok = await copyTextFallback(remoteUrl)
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Vincular control remoto móvil"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-carbon/92 p-4 sm:p-6 print:hidden"
    >
      <div className="relative max-h-[92vh] w-[min(700px,94vw)] overflow-x-hidden overflow-y-auto rounded-xs border border-outline bg-carbon p-5 text-paper sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-outline pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xs border border-outline bg-graphite text-lime">
              <Smartphone className="h-4 w-4" />
            </div>
            <div>
              <h3 className="studio-heading m-0 text-lg font-semibold text-paper">
                Control remoto por QR
              </h3>
              <p className="m-0 text-xs text-stone">
                {isPublicOrigin
                  ? 'Escanea el código desde cualquier red Wi-Fi o datos móviles.'
                  : 'Vincula tu celular en la misma red local Wi-Fi o punto de acceso.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de control remoto"
            className="inline-flex cursor-pointer items-center justify-center rounded-xs border border-outline bg-graphite p-2 text-paper transition-colors hover:border-stone hover:bg-graphite-hover"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Estado de la sesión */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xs border border-outline bg-graphite px-3.5 py-2.5">
          <div className="flex items-center gap-2.5 text-xs">
            {controllerConnected ? (
              <>
                <span className="h-2.5 w-2.5 rounded-full bg-lime" />
                <span className="font-medium text-paper">
                  Celular vinculado y sincronizado
                </span>
              </>
            ) : serverStatus === 'error' ? (
              <>
                <WifiOff className="h-4 w-4 text-stone" />
                <span className="text-stone">Servidor local no disponible</span>
              </>
            ) : (
              <>
                <Wifi className="h-4 w-4 text-lime" />
                <span className="text-paper">
                  {serverStatus === 'connecting'
                    ? 'Iniciando sesión local…'
                    : 'Esperando conexión desde el celular'}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {controllerConnected && (
              <button
                type="button"
                onClick={onDisconnectController}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-outline bg-carbon px-2.5 py-1.5 text-xs font-medium text-paper transition-colors hover:border-stone hover:bg-graphite-hover"
              >
                <Unplug className="h-3.5 w-3.5" />
                <span>Desconectar móvil</span>
              </button>
            )}
            {hasActiveSession && (
              <button
                type="button"
                onClick={onEndSession}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-outline bg-carbon px-2.5 py-1.5 text-xs font-medium text-stone transition-colors hover:border-stone hover:text-paper"
              >
                <Power className="h-3.5 w-3.5" />
                <span>Finalizar sesión</span>
              </button>
            )}
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 rounded-xs border border-outline bg-graphite px-3.5 py-2.5 text-xs text-paper">
            {errorMessage}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-[232px_minmax(0,1fr)]">
          {/* Bloque QR */}
          <div className="flex flex-col items-center justify-center rounded-xs border border-outline bg-graphite p-4">
            {displayedQr ? (
              <div className="rounded-xs border border-paper-line bg-pure-paper p-2">
                <img
                  src={displayedQr}
                  alt="Código QR para abrir el control remoto de Sparky"
                  className="block h-[196px] w-[196px]"
                />
              </div>
            ) : serverStatus === 'connecting' ? (
              <SparkyLoader
                variant="panel"
                mood="connecting"
                label="Generando código QR…"
                className="h-[212px] w-[212px] p-3"
              />
            ) : (
              <div className="flex h-[212px] w-[212px] flex-col items-center justify-center gap-2 rounded-xs border border-outline bg-carbon p-4 text-center text-xs text-stone">
                <SparkyMascot mood="offline" size="sm" />
                <span>
                  {hostIsInvalid
                    ? 'Ingresa una dirección IPv4 de red local (no localhost).'
                    : 'Configura una IP local válida para generar el QR.'}
                </span>
              </div>
            )}
            <span className="mt-2.5 text-center text-[11px] text-stone">
              Escanea con la cámara de tu celular
            </span>
          </div>

          {/* Configuración de IP (solo en red local) y URL manual */}
          <div className="flex min-w-0 flex-col justify-between gap-4">
            <div className="min-w-0 space-y-3">
              {!isPublicOrigin && (
                <div className="min-w-0">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label
                      htmlFor="remote-ip-input"
                      className="text-xs font-medium text-paper"
                    >
                      Dirección IPv4 local
                    </label>
                    <button
                      type="button"
                      onClick={onRefreshNetwork}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xs px-1.5 py-0.5 text-[11px] text-stone transition-colors hover:bg-graphite hover:text-paper"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>Detectar</span>
                    </button>
                  </div>

                  {interfaces.length > 1 && (
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      {interfaces.map((iface) => {
                        const active = selectedIp.trim() === iface.address
                        return (
                          <button
                            key={iface.address}
                            type="button"
                            onClick={() => onSelectIp(iface.address)}
                            className={`inline-flex max-w-full cursor-pointer items-center gap-1.5 rounded-xs border px-2 py-1 text-[11px] transition-colors ${
                              active
                                ? 'border-lime bg-lime font-medium text-carbon'
                                : 'border-outline bg-graphite text-paper hover:border-stone hover:bg-graphite-hover'
                            }`}
                            title={`${iface.address} · ${iface.interfaceName}`}
                          >
                            <span className="shrink-0 font-mono">
                              {iface.address}
                            </span>
                            <span
                              className={`truncate font-sans ${
                                active ? 'text-carbon/75' : 'text-stone'
                              }`}
                            >
                              {iface.interfaceName}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  )}

                  <input
                    id="remote-ip-input"
                    type="text"
                    value={selectedIp}
                    onChange={(e) => onSelectIp(e.target.value)}
                    placeholder="Ej. 192.168.1.25"
                    spellCheck={false}
                    autoComplete="off"
                    className="w-full rounded-xs border border-outline bg-graphite px-3 py-2 font-mono text-xs text-paper placeholder:text-stone focus:border-lime focus:outline-none"
                  />

                  {hostIsInvalid && (
                    <p className="mt-1.5 text-[11px] text-lime">
                      No uses localhost ni 127.0.0.1: el celular necesita la IPv4 de tu PC en la red local.
                    </p>
                  )}
                </div>
              )}

              {isPublicOrigin && (
                <div className="rounded-xs border border-outline bg-graphite px-3 py-2.5 text-xs text-paper">
                  Conexión segura activa en producción. El celular no requiere
                  clave adicional al escanear este QR temporal.
                </div>
              )}

              <div className="min-w-0">
                <span className="mb-1.5 block text-xs font-medium text-paper">
                  URL manual alternativa
                </span>
                <div className="flex min-w-0 items-stretch gap-1.5">
                  <input
                    type="text"
                    readOnly
                    value={remoteUrl ?? '—'}
                    aria-label="URL manual del control remoto"
                    onFocus={(e) => e.currentTarget.select()}
                    className="min-w-0 flex-1 rounded-xs border border-outline bg-graphite px-2.5 py-2 font-mono text-[11px] text-paper focus:border-lime focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    disabled={!remoteUrl}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xs border border-outline bg-graphite px-3 py-2 text-xs font-medium text-paper transition-colors hover:border-stone hover:bg-graphite-hover disabled:cursor-default disabled:opacity-40"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-lime" />
                        <span>Copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <p className="m-0 border-t border-outline pt-3 text-[11px] leading-relaxed text-stone">
              Puedes cerrar esta ventana en cualquier momento: la sesión remota permanece activa mientras presentas y puedes seguir usando teclado y ratón normalmente.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
