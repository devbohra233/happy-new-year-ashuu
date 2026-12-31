import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Heart, Sparkles } from 'lucide-react'

export default function GiftBoxSection({ title, paragraphs, signature, onOpenBurst }) {
  const [opened, setOpened] = useState(false)

  const handleToggle = () => {
    const next = !opened
    setOpened(next)
    if (next && onOpenBurst) onOpenBurst()
  }

  return (
    <section id="surprise" className="section-container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-eyebrow">
          <Gift size={14} /> Special Surprise
        </div>
        <h2 className="section-title gold-gradient-text">A Gift Wrapped In Warmth</h2>
        <p className="section-desc">
          {opened
            ? 'A personal note kept just for this moment.'
            : 'Click the gift box below to untie the ribbon and read your secret letter.'}
        </p>
      </motion.div>

      <div className="gift-stage">
        <motion.button
          type="button"
          className="gift-box-btn"
          onClick={handleToggle}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          aria-label={opened ? 'Close gift box' : 'Open gift box'}
        >
          <div className="gift-glow" />

          {/* Lid */}
          <motion.div
            className="gift-lid"
            animate={
              opened
                ? { y: -62, rotate: -18, x: -16, opacity: 0.92 }
                : { y: 0, rotate: 0, x: 0, opacity: 1 }
            }
            transition={{ type: 'spring', stiffness: 180, damping: 16 }}
          >
            <div className="gift-bow">
              <span />
              <span />
            </div>
          </motion.div>

          {/* Base */}
          <div className="gift-base">
            <div className="gift-ribbon-v" />
          </div>
        </motion.button>

        <button type="button" className="btn-ghost" onClick={handleToggle}>
          <Sparkles size={15} />
          {opened ? 'Fold Letter Back Into Box' : 'Open Gift Box'}
        </button>

        <AnimatePresence>
          {opened && (
            <motion.article
              className="gift-letter"
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="section-eyebrow" style={{ marginBottom: 10 }}>
                <Heart size={13} /> Just Between Us
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  marginBottom: 20,
                  color: '#fff6ea',
                }}
              >
                {title}
              </h3>

              <div className="message-paragraphs">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="message-signoff">
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  With all my heart,
                </span>
                <span className="signature-script">{signature}</span>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
