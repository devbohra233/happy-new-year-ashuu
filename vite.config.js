import crypto from 'node:crypto'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Server-side-only password check for local `npm run dev` (never bundled into dist/).
function devPasswordVerifyPlugin() {
  const EXPECTED_PASSWORD = process.env.SURPRISE_PASSWORD || 'radhee'

  const safeCompare = (a, b) => {
    const bufA = Buffer.from(String(a), 'utf8')
    const bufB = Buffer.from(String(b), 'utf8')
    if (bufA.length !== bufB.length) return false
    return crypto.timingSafeEqual(bufA, bufB)
  }

  return {
    name: 'dev-password-verify',
    configureServer(server) {
      server.middlewares.use('/api/verify-password', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }))
          return
        }

        let raw = ''
        req.on('data', (chunk) => {
          raw += chunk
        })
        req.on('end', () => {
          try {
            const parsed = raw ? JSON.parse(raw) : {}
            const submitted = typeof parsed.password === 'string' ? parsed.password : ''
            const ok = safeCompare(submitted, EXPECTED_PASSWORD)
            res.statusCode = ok ? 200 : 401
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(ok ? { ok: true } : { ok: false, error: 'Incorrect password' }))
          } catch {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: false, error: 'Invalid request' }))
          }
        })
      })
    },
  }
}

// Using relative base './' makes the build deploy-ready for both Vercel and GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react(), devPasswordVerifyPlugin()],
})
