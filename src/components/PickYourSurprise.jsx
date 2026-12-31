import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Sparkles, CheckCircle2 } from 'lucide-react'

const MYSTERY_BOXES = [
  {
    id: 1,
    label: 'Gift 1',
    title: 'A Sweet Compliment 🌷',
    color: 'linear-gradient(145deg, #fbcfe8, #f472b6)',
    glow: 'rgba(249, 168, 212, 0.45)',
    emoji: '🌷',
    message:
      'Do you know something, Mouryaa Ji? You have this beautiful way of making things feel a little brighter. Never stop being the lovely person you are. Your smile is genuinely precious! 💗',
    idleAnim: { y: [0, -8, 0] },
    idleTransition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
  },
  {
    id: 2,
    label: 'Gift 2',
    title: 'An Unexpected Happiness Wish 🦋',
    color: 'linear-gradient(145deg, #ddd6fe, #a78bfa)',
    glow: 'rgba(196, 181, 253, 0.48)',
    emoji: '🦋',
    message:
      "I hope 2027 surprises you in the most beautiful ways. May something you've secretly wished for suddenly become real, may unexpected good news find you, and may you smile on days when you least expect it. You deserve so much happiness! ✨",
    idleAnim: { rotate: [0, -6, 6, 0] },
    idleTransition: { duration: 3.1, repeat: Infinity, ease: 'easeInOut' },
  },
  {
    id: 3,
    label: 'Gift 3',
    title: 'A Little Secret Surprise 💜',
    color: 'linear-gradient(145deg, #fde68a, #c4b5fd)',
    glow: 'rgba(253, 230, 138, 0.45)',
    emoji: '💜',
    message:
      "Just a little reminder: Somewhere in this world, there's someone wishing that your days stay beautiful, your worries stay small and your smile never fades. Keep shining, Mouryaa Ji! 🌸",
    idleAnim: { scale: [1, 1.08, 1] },
    idleTransition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
  },
]

const SPARK_CONFETTI = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  angle: (i * 360) / 12,
  color: ['#fbcfe8', '#ddd6fe', '#fde68a', '#f9a8d4', '#a78bfa', '#ffffff'][i % 6],
}))

export default function PickYourSurprise({ onBurst }) {
  const [openedIds, setOpenedIds] = useState({})
  const [sparkCounts, setSparkCounts] = useState({})

  const toggleBox = (id) => {
    setOpenedIds((prev) => {
      const next = !prev[id]
      if (next) {
        setSparkCounts((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))
        if (onBurst) onBurst()
      }
      return { ...prev, [id]: next }
    })
  }

  return (
    <section id="pick-surprise" className="section-container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-eyebrow cheerful-eyebrow">
          <Gift size={14} /> Tap To Unwrap
        </div>
        <h2 className="section-title cheerful-title">Pick Your Surprise 🎁</h2>
        <p className="section-desc">
          Three glowing pastel gift boxes, each hiding a special little note for Mouryaa Ji.
        </p>
      </motion.div>

      <div className="mystery-grid">
        {MYSTERY_BOXES.map((box, idx) => {
          const isOpen = Boolean(openedIds[box.id])
          const sparkKey = sparkCounts[box.id] || 0
          return (
            <motion.button
              type="button"
              key={box.id}
              className={`mystery-box-card ${isOpen ? 'open' : ''}`}
              onClick={() => toggleBox(box.id)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.97 }}
              style={{
                position: 'relative',
                overflow: 'hidden',
                boxShadow: isOpen ? `0 18px 44px ${box.glow}` : undefined,
              }}
            >
              {/* Per-box confetti & sparkle burst */}
              <AnimatePresence>
                {sparkKey > 0 && isOpen && (
                  <div
                    key={sparkKey}
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 58,
                      left: '50%',
                      width: 0,
                      height: 0,
                      pointerEvents: 'none',
                    }}
                  >
                    {SPARK_CONFETTI.map((p) => {
                      const rad = (p.angle * Math.PI) / 180
                      const dist = 62 + (p.id % 3) * 14
                      return (
                        <motion.span
                          key={p.id}
                          style={{
                            position: 'absolute',
                            width: 7,
                            height: 7,
                            borderRadius: p.id % 2 === 0 ? '50%' : '2px',
                            backgroundColor: p.color,
                          }}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                          animate={{
                            x: Math.cos(rad) * dist,
                            y: Math.sin(rad) * dist,
                            opacity: 0,
                            scale: 0.3,
                          }}
                          transition={{ duration: 0.85, ease: 'easeOut' }}
                        />
                      )
                    })}
                  </div>
                )}
              </AnimatePresence>

              <motion.div
                className="mystery-icon-bubble"
                style={{
                  background: box.color,
                  boxShadow: `0 0 28px ${box.glow}`,
                }}
                animate={isOpen ? { rotate: [0, -10, 10, 0], scale: 1.08 } : box.idleAnim}
                transition={isOpen ? { duration: 0.5 } : box.idleTransition}
              >
                <span>{box.emoji}</span>
              </motion.div>

              <span className="mystery-label">{box.label}</span>

              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="revealed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        padding: '4px 12px',
                        borderRadius: 999,
                        fontSize: '0.72rem',
                        letterSpacing: '0.06em',
                        color: '#fde68a',
                        background: 'rgba(253, 230, 138, 0.14)',
                        border: '1px solid rgba(253, 230, 138, 0.35)',
                        marginBottom: 10,
                      }}
                    >
                      <CheckCircle2 size={12} /> Surprise Unlocked!
                    </div>
                    <h3 className="mystery-title">{box.title}</h3>
                    <p className="mystery-msg">{box.message}</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="closed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 className="mystery-title" style={{ color: '#f3e8ff', fontSize: '1.08rem' }}>
                      {box.title}
                    </h3>
                    <p className="mystery-hint">
                      <Sparkles size={14} /> Tap to reveal surprise
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
