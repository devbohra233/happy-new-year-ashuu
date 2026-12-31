import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const WISH_PARAGRAPHS = [
  `I hope the coming year holds\nbeautiful surprises for you,\nand brings you closer to everything\nyou've been wishing for.`,
  `I hope every door that once felt closed\nopens at just the right time,\nand every little prayer finds its way to heaven.`,
  `I hope your home is filled with laughter,\nyour parents are blessed with good health,\nand your heart finds reasons to feel happy again.`,
  `May the people you love stay,\nmay the dreams you've been chasing come true,\nand may life give you moments\nyou wish could last forever.`,
  `And if you've been silently struggling,\nI hope the coming year gives you\nmore reasons to smile than to cry.`,
  `Because you deserve a life\nthat feels as beautiful as the one\nyou've always imagined.`,
  `May the universe be extra kind to you,\nand may all the good you've given\nfind its way back to you.`,
]

const AMBIENT_ITEMS = [
  { id: 1, symbol: '✦', top: '8%', left: '6%', delay: 0, duration: 6.5, size: '0.95rem', color: '#f4d38c' },
  { id: 2, symbol: '🦋', top: '16%', right: '7%', delay: 0.6, duration: 8.2, size: '1.1rem', color: '#f3a6c8' },
  { id: 3, symbol: '✧', top: '34%', left: '4%', delay: 1.2, duration: 7.4, size: '1rem', color: '#d8b4fe' },
  { id: 4, symbol: '✦', top: '52%', right: '5%', delay: 0.9, duration: 6.8, size: '0.9rem', color: '#f4d38c' },
  { id: 5, symbol: '🦋', top: '70%', left: '7%', delay: 1.8, duration: 9, size: '1rem', color: '#f3a6c8' },
  { id: 6, symbol: '✧', top: '84%', right: '8%', delay: 0.4, duration: 7.6, size: '1.05rem', color: '#d8b4fe' },
]

export default function HeartfeltWishesSection() {
  return (
    <section id="heartfelt-wishes" className="section-container heartfelt-section">
      <div className="heartfelt-ambient" aria-hidden="true">
        {AMBIENT_ITEMS.map((item) => (
          <motion.span
            key={item.id}
            className="heartfelt-float-item"
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
              fontSize: item.size,
              color: item.color,
            }}
            animate={{
              y: [0, -14, 0],
              x: [0, 6, 0],
              opacity: [0.28, 0.72, 0.28],
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
          >
            {item.symbol}
          </motion.span>
        ))}
      </div>

      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75 }}
      >
        <div className="section-eyebrow heartfelt-eyebrow">
          <Sparkles size={14} /> Peaceful New Year Wishes
        </div>
        <h2 className="section-title heartfelt-title">
          A Few Wishes From My Heart, Mouryaa Ji 🌷
        </h2>
        <p className="section-desc heartfelt-subtitle">
          Some wishes are too beautiful to keep unspoken...
        </p>
      </motion.div>

      <div className="heartfelt-card">
        <div className="heartfelt-glow-orb orb-lavender" aria-hidden="true" />
        <div className="heartfelt-glow-orb orb-blush" aria-hidden="true" />
        <div className="heartfelt-glow-orb orb-gold" aria-hidden="true" />

        <div className="heartfelt-paragraphs">
          {WISH_PARAGRAPHS.map((paragraph, index) => (
            <motion.p
              key={index}
              className="heartfelt-paragraph"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.div
          className="heartfelt-divider"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, delay: 0.1 }}
        />

        <motion.p
          className="heartfelt-final-line"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          You deserve all the happiness in the world, Mouryaa Ji. 🦋
        </motion.p>
      </div>
    </section>
  )
}
