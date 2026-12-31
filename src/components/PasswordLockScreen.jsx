import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Lock, Sparkles } from 'lucide-react'

const FLOATERS = [
  { id: 1, icon: '✦', top: '12%', left: '10%', size: '1.1rem', delay: 0 },
  { id: 2, icon: '🦋', top: '18%', right: '12%', size: '1.35rem', delay: 0.5 },
  { id: 3, icon: '✧', bottom: '20%', left: '14%', size: '1.1rem', delay: 0.9 },
  { id: 4, icon: '🦋', bottom: '16%', right: '10%', size: '1.25rem', delay: 1.3 },
  { id: 5, icon: '✦', top: '52%', left: '7%', size: '0.95rem', delay: 0.4 },
  { id: 6, icon: '✧', top: '46%', right: '7%', size: '1rem', delay: 1.1 },
]

export default function PasswordLockScreen({ onUnlock }) {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (loading) return
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/verify-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data?.ok) {
          onUnlock()
          return
        }
      }

      setError('Not quite right, Mouryaa Ji! Try once more. 💜')
    } catch {
      setError('Unable to reach the verification server right now. Please try again in a moment.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      className="lock-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Floating stars & butterflies */}
      <div className="heartfelt-ambient" aria-hidden="true">
        {FLOATERS.map((f) => (
          <motion.span
            key={f.id}
            style={{
              position: 'absolute',
              top: f.top,
              bottom: f.bottom,
              left: f.left,
              right: f.right,
              fontSize: f.size,
              color: '#f5d0fe',
              filter: 'drop-shadow(0 0 12px rgba(249, 168, 212, 0.55))',
            }}
            animate={{ y: [0, -14, 0], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 4.5 + f.id * 0.4, repeat: Infinity, ease: 'easeInOut', delay: f.delay }}
          >
            {f.icon}
          </motion.span>
        ))}
      </div>

      <motion.div
        className="lock-card"
        initial={{ opacity: 0, y: 26, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="lock-icon-wrap"
          animate={{
            boxShadow: [
              '0 0 22px rgba(249, 168, 212, 0.35)',
              '0 0 42px rgba(196, 181, 253, 0.6)',
              '0 0 22px rgba(249, 168, 212, 0.35)',
            ],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Lock size={28} color="#fff7ff" />
        </motion.div>

        <h1 className="lock-heading">A Little Secret Awaits You ✨</h1>
        <p className="lock-subtitle">Enter the secret word to unlock your little world.</p>

        <form onSubmit={handleSubmit} className="lock-form" autoComplete="off">
          <div className="lock-input-wrap">
            <input
              type={showPassword ? 'text' : 'password'}
              className="lock-input"
              placeholder="Enter secret password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (error) setError('')
              }}
              aria-label="Secret password"
              autoFocus
            />
            <button
              type="button"
              className="lock-eye-btn"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                className="lock-error"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                role="alert"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <button type="submit" className="btn-pastel lock-submit" disabled={loading}>
            <Sparkles size={17} />
            {loading ? 'Unlocking...' : 'Unlock Your Surprise 💜'}
          </button>
        </form>
      </motion.div>
    </motion.div>
  )
}
