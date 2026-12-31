import { motion } from 'framer-motion'
import { Compass, HeartPulse, Sparkles, Star, Trophy } from 'lucide-react'

const HAPPINESS_ITEMS = [
  {
    title: 'Pure Happiness',
    icon: Sparkles,
    accent: '#fbcfe8',
    text: 'May your days be filled with genuine laughter, light mornings, and countless small reasons to smile.',
  },
  {
    title: 'Big Success',
    icon: Trophy,
    accent: '#fde68a',
    text: 'May every goal you work toward turn into proud milestones and exciting new opportunities in 2027.',
  },
  {
    title: 'Fun Adventures',
    icon: Compass,
    accent: '#c4b5fd',
    text: 'May you discover new places, try cool things, and collect stories that make you grin every time you tell them.',
  },
  {
    title: 'Good Health',
    icon: HeartPulse,
    accent: '#f9a8d4',
    text: 'Wishing you and your family steady health, restful sleep, bright energy, and peaceful days all year.',
  },
  {
    title: 'Unforgettable Moments',
    icon: Star,
    accent: '#fcd34d',
    text: 'May 2027 gift you memories with wonderful people that feel warm, joyful, and timeless.',
  },
]

export default function HappinessWishes2027() {
  return (
    <section id="happiness-2027" className="section-container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-eyebrow cheerful-eyebrow">
          <Star size={14} /> Wishes For The Year Ahead
        </div>
        <h2 className="section-title cheerful-title">Your 2027 Happiness Wishes 🌈</h2>
        <p className="section-desc">
          Five bright little pillars wished wholeheartedly for your happiest year yet, Mouryaa Ji.
        </p>
      </motion.div>

      <div className="happiness-grid">
        {HAPPINESS_ITEMS.map((item, idx) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.title}
              className="happiness-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <div
                className="happiness-icon"
                style={{ color: item.accent, borderColor: `${item.accent}44` }}
              >
                <Icon size={22} />
              </div>
              <h3 className="happiness-card-title">{item.title}</h3>
              <p className="happiness-card-text">{item.text}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
