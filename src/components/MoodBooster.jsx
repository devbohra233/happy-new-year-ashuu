import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Laugh, Sparkles } from 'lucide-react'

const MOOD_ITEMS = [
  {
    emoji: '😂',
    setup: 'Why did the calendar go to therapy in 2027?',
    punchline: 'Because it had too many dates to handle! 📅',
    note: 'Hope your 2027 is full of fun plans and zero stress!',
  },
  {
    emoji: '🥔',
    setup: 'What do you call a smiling potato?',
    punchline: 'A sweet-potato! 😄',
    note: 'Sending you crispy-good vibes today, Mouryaa Ji!',
  },
  {
    emoji: '☁️',
    setup: 'Why do clouds never get lost?',
    punchline: 'Because they always go with the wind! 🌬️',
    note: 'Take a deep breath—everything is falling into place nicely.',
  },
  {
    emoji: '🦋',
    setup: 'What did the butterfly say to the tired phone?',
    punchline: 'Even I needed a cocoon before I could fly—go recharge! 🔋',
    note: 'Rest well, hydrate, and keep shining.',
  },
  {
    emoji: '☕',
    setup: 'Why did the coffee file a police report?',
    punchline: 'It got mugged! 😆',
    note: 'May your favorite drink always be the exact right temperature!',
  },
  {
    emoji: '🌟',
    setup: 'Knock knock—who’s there?',
    punchline: 'Happy New Year, coming to bring Mouryaa Ji extra smiles! 🎉',
    note: 'Never forget how awesome your presence is.',
  },
]

export default function MoodBooster() {
  const [idx, setIdx] = useState(0)
  const item = MOOD_ITEMS[idx]

  const nextJoke = () => {
    setIdx((prev) => (prev + 1) % MOOD_ITEMS.length)
  }

  return (
    <section id="mood-booster" className="section-container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-eyebrow cheerful-eyebrow">
          <Laugh size={14} /> Laugh Break
        </div>
        <h2 className="section-title cheerful-title">Mood Booster 😄</h2>
        <p className="section-desc">
          A tiny corner of silly jokes and cheerful reminders to keep your spirits sky-high.
        </p>
      </motion.div>

      <div className="cheerful-card mood-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mood-content"
          >
            <motion.span
              className="mood-emoji"
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.4 }}
            >
              {item.emoji}
            </motion.span>
            <p className="mood-setup">{item.setup}</p>
            <p className="mood-punchline">{item.punchline}</p>
            <span className="mood-note">{item.note}</span>
          </motion.div>
        </AnimatePresence>

        <button type="button" className="btn-pastel" onClick={nextJoke} style={{ marginTop: 26 }}>
          <Sparkles size={16} /> Next Laugh Please
        </button>
      </div>
    </section>
  )
}
