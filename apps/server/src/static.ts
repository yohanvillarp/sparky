import fs from 'node:fs'
import type http from 'node:http'
import path from 'node:path'

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

export function resolveSafeDistFile(
  distDir: string,
  pathname: string,
): string | null {
  const cleanPath = decodeURIComponent(pathname).replace(/^\/+/, '')
  const candidate = path.resolve(distDir, cleanPath)
  const normalizedRoot = path.resolve(distDir)

  if (
    candidate !== normalizedRoot &&
    !candidate.startsWith(`${normalizedRoot}${path.sep}`)
  ) {
    return null
  }

  try {
    const stat = fs.statSync(candidate)
    if (stat.isFile()) return candidate
  } catch {
    return null
  }
  return null
}

export function serveFile(
  res: http.ServerResponse,
  filePath: string,
  options?: { cacheControl?: string },
): void {
  const ext = path.extname(filePath).toLowerCase()
  const contentType = MIME_TYPES[ext] ?? 'application/octet-stream'
  const cacheControl =
    options?.cacheControl ??
    (filePath.includes(`${path.sep}assets${path.sep}`)
      ? 'private, max-age=31536000, immutable'
      : 'no-store')

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
  })
  fs.createReadStream(filePath).pipe(res)
}
