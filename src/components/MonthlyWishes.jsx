import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles, Eye, EyeOff } from 'lucide-react'

export default function MonthlyWishes({ wishes, onRevealBurst }) {
  const [revealed, setRevealed] = useState({})

  const toggleCard = (index) => {
    setRevealed((prev) => {
      const nextVal = !prev[index]
      if (nextVal && onRevealBurst) onRevealBurst()
      return { ...prev, [index]: nextVal }
    })
  }

  const allRevealed = wishes.length > 0 && wishes.every((_, i) => revealed[i])

  const toggleAll = () => {
    if (allRevealed) {
      setRevealed({})
    } else {
      const next = {}
      wishes.forEach((_, i) => {
        next[i] = true
      })
      setRevealed(next)
      if (onRevealBurst) onRevealBurst()
    }
  }

  return (
    <section id="wishes" className="section-container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-eyebrow">
          <Sparkles size={14} /> 12 Months • 12 Wishes
        </div>
        <h2 className="section-title gold-gradient-text">A Wish For Every Chapter of 2027</h2>
        <p className="section-desc">
          Tap each month to unwrap a little wish I whispered into the stars just for you.
        </p>
        <div style={{ marginTop: 22 }}>
          <button type="button" className="btn-ghost" onClick={toggleAll}>
            {allRevealed ? <EyeOff size={15} /> : <Eye size={15} />}
            {allRevealed ? 'Close All Wishes' : 'Reveal All 12 Wishes'}
          </button>
        </div>
      </motion.div>

      <div className="months-grid">
        {wishes.map((item, idx) => {
          const isOpen = Boolean(revealed[idx])
          return (
            <motion.button
              type="button"
              key={item.month}
              className={`month-card ${isOpen ? 'revealed' : ''}`}
              onClick={() => toggleCard(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
              aria-expanded={isOpen}
            >
              <div>
                <span className="month-index">{String(idx + 1).padStart(2, '0')} / 12</span>
                <h3 className="month-name">{item.month}</h3>
                <p className="month-theme">{item.theme}</p>

                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.p
                      key="wish"
                      className="month-wish-text"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.wish}
                    </motion.p>
                  ) : (
                    <motion.span
                      key="hint"
                      className="month-hint"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <Heart size={13} color="#f3a6c8" /> Tap to reveal wish
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
