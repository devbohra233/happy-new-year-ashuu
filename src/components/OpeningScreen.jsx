import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Sparkles } from 'lucide-react'

function getTimeLeft() {
  const target = new Date('2027-01-01T00:00:00').getTime()
  const now = Date.now()
  const diff = Math.max(0, target - now)
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    arrived: diff === 0,
  }
}

export default function OpeningScreen({ onOpen }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.div
      className="opening-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="opening-card"
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="section-eyebrow"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Sparkles size={14} /> New Year Eve Edition
        </motion.div>

        <motion.h1
          className="opening-year gold-gradient-text"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.32, duration: 0.8 }}
        >
          2027
        </motion.h1>

        <motion.p
          className="opening-title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48 }}
        >
          A Little Surprise For Someone Special ✨
        </motion.p>

        <motion.div
          className="countdown-chip-row"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62 }}
        >
          <div className="countdown-chip">
            <strong>{timeLeft.hours}</strong>
            <span>Hours</span>
          </div>
          <div className="countdown-chip">
            <strong>{timeLeft.minutes}</strong>
            <span>Minutes</span>
          </div>
          <div className="countdown-chip">
            <strong>{timeLeft.seconds}</strong>
            <span>Seconds</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.78 }}
        >
          <button type="button" className="btn-luxury" onClick={onOpen}>
            <Mail size={18} />
            Open Your Surprise 💌
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
