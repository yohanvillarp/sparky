import type http from 'node:http'

export interface SeoMetadata {
  title: string
  description: string
  imagePath: string
  path: string
}

const DEFAULT_SEO: Omit<SeoMetadata, 'path'> = {
  title: 'Sparky — Estudio de presentaciones interactivas',
  description:
    'Presentaciones interactivas 16:9 con control remoto móvil por QR, zoom táctil y exportación vectorial a PDF.',
  imagePath: '/og-sparky.png',
}

const PRESENTATION_SEO: Record<string, Omit<SeoMetadata, 'path'>> = {
  'auditoria-siga-ha': {
    title: 'Auditoría SIGA-HA · IESTHA — Sparky',
    description:
      'Auditoría de los controles de acceso, respaldo y continuidad operativa del Sistema Integrado de Gestión Académica (16 diapositivas interactivas).',
    imagePath: '/og-sparky.png',
  },
  '02-emapat-paper': {
    title: 'De la tesis al artículo científico · EMAPAT — Sparky',
    description:
      'Cómo elaboramos y justificamos la Introducción y Materiales y métodos del artículo sobre medición inteligente del agua con LoRaWAN en Puerto Maldonado (14 diapositivas).',
    imagePath: '/og-sparky.png',
  },
  '03-cauce-typo3': {
    title: 'Corporaciones y portales gubernamentales · TYPO3 CMS en Cauce — Sparky',
    description:
      'Implementación multisitio de TYPO3 14.3 en Cauce (7 portales), despliegue en Microsoft Azure e integración de APIs de IA con control humano (7 diapositivas + demo).',
    imagePath: '/og-sparky.png',
  },
}

const SOCIAL_PREVIEW_BOT_PATTERN =
  /whatsapp|telegrambot|facebookexternalhit|facebot|twitterbot|discordbot|slackbot|linkedinbot|skypeuripreview|embedly|vkshare|pinterest/i

export function isSocialPreviewBot(req: http.IncomingMessage): boolean {
  const ua = req.headers['user-agent']
  return typeof ua === 'string' && SOCIAL_PREVIEW_BOT_PATTERN.test(ua)
}

export function getRequestOrigin(req: http.IncomingMessage): string {
  const forwardedProto = req.headers['x-forwarded-proto']
  const proto =
    typeof forwardedProto === 'string' && forwardedProto.trim()
      ? forwardedProto.split(',')[0].trim()
      : (req.socket as { encrypted?: boolean }).encrypted
        ? 'https'
        : 'http'
  const host = req.headers['x-forwarded-host'] ?? req.headers.host ?? 'localhost'
  const cleanHost = Array.isArray(host) ? host[0] : host.split(',')[0].trim()
  return `${proto}://${cleanHost}`
}

export function resolveSeoMetadata(
  pathname: string,
  presentationId?: string | null,
): SeoMetadata {
  const meta =
    presentationId && PRESENTATION_SEO[presentationId]
      ? PRESENTATION_SEO[presentationId]
      : DEFAULT_SEO
  return {
    ...meta,
    path: pathname,
  }
}

function escapeAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export function buildSeoMetaTags(origin: string, meta: SeoMetadata): string {
  const canonicalUrl = `${origin}${meta.path}`
  const imageUrl = `${origin}${meta.imagePath}`
  const title = escapeAttr(meta.title)
  const description = escapeAttr(meta.description)

  return `
    <meta name="description" content="${description}" />
    <meta name="robots" content="noindex, nofollow" />
    <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es_PE" />
    <meta property="og:site_name" content="Sparky" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
    <meta property="og:image" content="${escapeAttr(imageUrl)}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1600" />
    <meta property="og:image:height" content="840" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${escapeAttr(imageUrl)}" />`
}

export function renderSocialPreviewHtml(
  origin: string,
  meta: SeoMetadata,
): string {
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#171916" />
    <title>${escapeAttr(meta.title)}</title>${buildSeoMetaTags(origin, meta)}
  </head>
  <body style="background:#171916;color:#f3f2ec;font-family:system-ui,sans-serif;padding:24px;">
    <h1>${escapeAttr(meta.title)}</h1>
    <p>${escapeAttr(meta.description)}</p>
  </body>
</html>`
}
