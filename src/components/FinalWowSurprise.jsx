import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PartyPopper, Sparkles } from 'lucide-react'

const CONFETTI_PIECES = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 3) % 100}%`,
  delay: (i % 8) * 0.08,
  duration: 2.1 + (i % 5) * 0.35,
  color: ['#c4b5fd', '#fbcfe8', '#fde68a', '#f9a8d4', '#a78bfa', '#ffffff'][i % 6],
  drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 14),
}))

export default function FinalWowSurprise({ onFireworks }) {
  const [confettiKey, setConfettiKey] = useState(0)
  const [celebrated, setCelebrated] = useState(false)

  const triggerWow = () => {
    setCelebrated(true)
    setConfettiKey((k) => k + 1)
    if (onFireworks) onFireworks()
  }

  return (
    <section id="wow-surprise" className="section-container wow-section">
      <AnimatePresence>
        {confettiKey > 0 && (
          <div key={confettiKey} className="confetti-layer" aria-hidden="true">
            {CONFETTI_PIECES.map((piece) => (
              <motion.span
                key={piece.id}
                className="confetti-piece"
                style={{ left: piece.left, backgroundColor: piece.color }}
                initial={{ y: -20, x: 0, opacity: 1, rotate: 0 }}
                animate={{
                  y: 420,
                  x: piece.drift,
                  opacity: [1, 1, 0],
                  rotate: 360 + piece.id * 12,
                }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.div
        className="cheerful-card wow-card"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75 }}
      >
        <div className="section-eyebrow cheerful-eyebrow" style={{ marginBottom: 14 }}>
          <PartyPopper size={15} /> Final WOW Surprise
        </div>
        <h2 className="section-title cheerful-title" style={{ marginBottom: 16 }}>
          Cheers To An Amazing 2027, Mouryaa Ji! 🎉
        </h2>
        <p className="wow-text">
          Thank you for being such a cheerful, kind, and wonderful person. May 2027 be packed with
          big smiles, cool adventures, cozy peace, and unforgettable good times! 🦋☁️✨
        </p>

        <button type="button" className="btn-pastel wow-btn" onClick={triggerWow}>
          <Sparkles size={18} />
          Launch Fireworks &amp; Confetti!
        </button>

        {celebrated && (
          <motion.p
            className="wow-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            Woohoo! Wishing you the happiest New Year 2027 ever! 🎊🌟
          </motion.p>
        )}
      </motion.div>
    </section>
  )
}
