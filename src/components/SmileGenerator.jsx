import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Smile, Sparkles, RefreshCw } from 'lucide-react'

const COMPLIMENTS = [
  'Mouryaa Ji, you have the rare superpower of making ordinary conversations way brighter just by showing up! ✨',
  'Scientific fact: 10 out of 10 clouds look fluffier whenever Mouryaa Ji smiles. ☁️😊',
  'If good vibes were Wi-Fi, you would have full bars everywhere you go, Mouryaa Ji! 📶💛',
  'You are basically human sunshine—warm, cheerful, and definitely good for everyone’s mood! 🌻',
  'Reminder: your laugh is officially certified as an instant stress-reliever. 🦋',
  'Even on sleepy Mondays, your energy deserves a gold medal, Mouryaa Ji! 🏅😄',
  'If kindness were confetti, you would be walking around in a permanent parade! 🎊',
  'You make being thoughtful and funny look completely effortless—save some talent for the rest of us! 😎✨',
  'Fun fact: stars twinkle extra hard just trying to match your cheerful spirit. 🌟',
  'You deserve extra snacks, zero traffic, and really good hair days all year long, Mouryaa Ji! 🍟💇‍♀️',
]

export default function SmileGenerator() {
  const [index, setIndex] = useState(0)
  const [count, setCount] = useState(1)

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % COMPLIMENTS.length)
    setCount((c) => c + 1)
  }

  return (
    <section id="smile-generator" className="section-container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-eyebrow cheerful-eyebrow">
          <Smile size={14} /> Instant Happiness Button
        </div>
        <h2 className="section-title cheerful-title">Smile Generator 😊</h2>
        <p className="section-desc">
          Tap the button anytime you need a cute, funny, and wholesome reminder of how awesome you are, Mouryaa Ji.
        </p>
      </motion.div>

      <div className="cheerful-card">
        <div className="cheerful-floating-icons" aria-hidden="true">
          <span>🦋</span>
          <span>☁️</span>
          <span>✨</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            className="smile-quote"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.35 }}
          >
            {COMPLIMENTS[index]}
          </motion.p>
        </AnimatePresence>

        <div className="smile-actions">
          <button type="button" className="btn-pastel" onClick={handleNext}>
            <Sparkles size={17} />
            Make Me Smile Again
            <RefreshCw size={15} />
          </button>
          <span className="smile-counter">
            Smile #{count} unlocked 💛
          </span>
        </div>
      </div>
    </section>
  )
}
