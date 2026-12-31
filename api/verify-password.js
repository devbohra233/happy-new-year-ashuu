import crypto from 'node:crypto'

// Single configurable password (server-side only — never shipped to the browser bundle).
// Set SURPRISE_PASSWORD in Vercel Environment Variables to override without editing code.
const EXPECTED_PASSWORD = process.env.SURPRISE_PASSWORD || 'radhee'

function safeCompare(a, b) {
  const bufA = Buffer.from(String(a), 'utf8')
  const bufB = Buffer.from(String(b), 'utf8')
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}
    const submitted = typeof body.password === 'string' ? body.password : ''

    if (safeCompare(submitted, EXPECTED_PASSWORD)) {
      return res.status(200).json({ ok: true })
    }
    return res.status(401).json({ ok: false, error: 'Incorrect password' })
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid request' })
  }
}
