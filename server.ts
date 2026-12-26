import path from 'node:path'

const PORT = Number(process.env.PORT ?? 8040)
const HOST = process.env.HOST ?? '127.0.0.1'
const DIST_DIR = path.resolve(import.meta.dir, 'dist')
const INDEX_FILE = path.join(DIST_DIR, 'index.html')

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
}

function getCacheHeader(pathname: string): string {
  if (pathname.startsWith('/assets/')) {
    return 'public, max-age=31536000, immutable'
  }
  if (pathname.endsWith('.html')) {
    return 'no-cache'
  }
  return 'public, max-age=3600'
}

function safeResolveAsset(pathname: string): string | null {
  let decoded: string
  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    return null
  }
  if (decoded.includes('\0')) return null
  const normalized = path.resolve(DIST_DIR, `.${decoded}`)
  if (normalized === DIST_DIR || normalized.startsWith(`${DIST_DIR}${path.sep}`)) {
    return normalized
  }
  return null
}

const server = Bun.serve({
  hostname: HOST,
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url)
    const { pathname } = url

    if (pathname === '/health') {
      return Response.json(
        { status: 'ok', service: 'vasco-sports-club', port: PORT },
        { headers: SECURITY_HEADERS }
      )
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405, headers: SECURITY_HEADERS })
    }

    // Serve exact static file if it exists inside dist/
    if (pathname !== '/') {
      const candidatePath = safeResolveAsset(pathname)
      if (!candidatePath) {
        return new Response('Bad Request', { status: 400, headers: SECURITY_HEADERS })
      }
      const file = Bun.file(candidatePath)
      if (await file.exists()) {
        const headers = new Headers(SECURITY_HEADERS)
        headers.set('Cache-Control', getCacheHeader(pathname))
        if (file.type) {
          headers.set('Content-Type', file.type)
        }
        return new Response(req.method === 'HEAD' ? null : file, { headers })
      }
      // Return 404 for missing static asset paths with extensions (except .html)
      const ext = path.extname(pathname)
      if (ext && ext !== '.html') {
        return new Response('Not Found', { status: 404, headers: SECURITY_HEADERS })
      }
    }

    // SPA fallback for React Router routes (/, /about, /team, /contact, etc.)
    const indexFile = Bun.file(INDEX_FILE)
    if (!(await indexFile.exists())) {
      return new Response('Build output missing. Run `bun run build` first.', {
        status: 500,
        headers: SECURITY_HEADERS,
      })
    }

    const headers = new Headers(SECURITY_HEADERS)
    headers.set('Content-Type', 'text/html; charset=utf-8')
    headers.set('Cache-Control', 'no-cache')
    return new Response(req.method === 'HEAD' ? null : indexFile, { headers })
  },
})

console.log(`Vasco Sports Club server running at http://${server.hostname}:${server.port}`)
