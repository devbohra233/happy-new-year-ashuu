import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Heart, SlidersHorizontal, Sparkles } from 'lucide-react'
import CosmicBackdrop from './components/CosmicBackdrop'
import OpeningScreen from './components/OpeningScreen'
import PasswordLockScreen from './components/PasswordLockScreen'
import LuxuryNav from './components/LuxuryNav'
import MusicPlayer from './components/MusicPlayer'
import MonthlyWishes from './components/MonthlyWishes'
import HeartfeltWishesSection from './components/HeartfeltWishesSection'
import PersonalPhotoShowcase from './components/PersonalPhotoShowcase'
import SmileGenerator from './components/SmileGenerator'
import PickYourSurprise from './components/PickYourSurprise'
import MoodBooster from './components/MoodBooster'
import HappinessWishes2027 from './components/HappinessWishes2027'
import FinalWowSurprise from './components/FinalWowSurprise'
import GiftBoxSection from './components/GiftBoxSection'
import PersonalizeDrawer from './components/PersonalizeDrawer'
import { DEFAULT_CONTENT } from './data/defaultContent'

const STORAGE_KEY = 'ny2027_personalized_content_v1'

export default function App() {
  const [stage, setStage] = useState('opening') // 'opening' -> 'locked' -> 'unlocked'
  const entered = stage === 'unlocked'
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [burstTrigger, setBurstTrigger] = useState(0)
  const [content, setContent] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        return { ...DEFAULT_CONTENT, ...JSON.parse(saved) }
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_CONTENT
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content))
    } catch {
      // Ignore storage quota errors (e.g., very large photos)
    }
  }, [content])

  const triggerFireworks = () => setBurstTrigger((n) => n + 1)

  const handleOpenSurprise = () => {
    setStage('locked')
  }

  const handleUnlockSuccess = () => {
    setStage('unlocked')
    triggerFireworks()
  }

  const handleAddPhoto = (photo) => {
    setContent((prev) => ({
      ...prev,
      photos: [photo, ...(prev.photos || [])],
    }))
  }

  const handleRemovePhoto = (id) => {
    setContent((prev) => ({
      ...prev,
      photos: (prev.photos || []).filter((p) => p.id !== id),
    }))
  }

  const handleReset = () => {
    setContent(DEFAULT_CONTENT)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  return (
    <>
      <CosmicBackdrop burstTrigger={burstTrigger} fireworksActive />

      {/* Opening Screen */}
      <AnimatePresence mode="wait">
        {stage === 'opening' && <OpeningScreen key="opening" onOpen={handleOpenSurprise} />}
        {stage === 'locked' && <PasswordLockScreen key="locked" onUnlock={handleUnlockSuccess} />}
      </AnimatePresence>

      {/* Single persistent music instance across countdown, lock screen & main site */}
      <MusicPlayer showPlayer={entered} />

      {/* Top Floating Controls */}
      {entered && (
        <>
          <LuxuryNav />
          <div className="top-controls">
            <button
              type="button"
              className="icon-pill"
              onClick={triggerFireworks}
              title="Launch fireworks"
            >
              <Sparkles size={15} color="#f4d38c" />
              <span>Fireworks</span>
            </button>
            <button
              type="button"
              className="icon-pill"
              onClick={() => setDrawerOpen(true)}
              title="Personalize names, messages, and signature"
            >
              <SlidersHorizontal size={15} />
              <span>Personalize</span>
            </button>
          </div>
        </>
      )}

      {/* Main Experience */}
      <main style={{ opacity: entered ? 1 : 0, transition: 'opacity 0.8s ease' }}>
        {/* Hero */}
        <section id="home" className="hero-section">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 12 }}
            animate={entered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <Sparkles size={13} /> Welcome To 2027
          </motion.div>

          <motion.h1
            className="hero-title gold-gradient-text"
            initial={{ opacity: 0, y: 20 }}
            animate={entered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.22 }}
          >
            Happy New Year 2027
          </motion.h1>

          <motion.div
            className="hero-recipient"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={entered ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.36 }}
          >
            {content.recipientName}
          </motion.div>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 16 }}
            animate={entered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.48 }}
          >
            {content.heroSubtitle}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={entered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <a href="#message" className="btn-luxury">
              Read My Message <ArrowDown size={17} />
            </a>
            <button type="button" className="btn-ghost" onClick={triggerFireworks}>
              <Sparkles size={15} color="#f4d38c" /> Celebrate With Fireworks
            </button>
          </motion.div>
        </section>

        {/* Personal New Year Message */}
        <section id="message" className="section-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-eyebrow">
              <Heart size={14} /> From My Heart
            </div>
            <h2 className="section-title gold-gradient-text">{content.messageTitle}</h2>
          </motion.div>

          <div className="glass-panel message-card">
            <div className="message-paragraphs">
              {content.messageParagraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: index * 0.14 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              className="message-signoff"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.45 }}
            >
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Forever grateful for you,
              </span>
              <span className="signature-script">{content.senderSignature}</span>
            </motion.div>
          </div>
        </section>

        {/* Dedicated Heartfelt Wishes Section */}
        <HeartfeltWishesSection />

        {/* Premium Personal Photograph Showcase */}
        <PersonalPhotoShowcase />

        {/* Cheerful, Fun & Wholesome Additions */}
        <SmileGenerator />
        <PickYourSurprise onBurst={triggerFireworks} />
        <MoodBooster />
        <HappinessWishes2027 />

        {/* 12 Months - 12 Wishes */}
        <MonthlyWishes wishes={content.monthlyWishes} onRevealBurst={triggerFireworks} />

        {/* Special Surprise Gift Box */}
        <GiftBoxSection
          title={content.giftLetterTitle}
          paragraphs={content.giftLetterBody}
          signature={content.senderSignature}
          onOpenBurst={triggerFireworks}
        />

        {/* Final WOW Surprise with Confetti & Fireworks */}
        <FinalWowSurprise onFireworks={triggerFireworks} />

        {/* Special Final Screen */}
        <section className="final-section">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <div className="section-eyebrow" style={{ marginBottom: 18 }}>
              <Sparkles size={14} /> One Last Wish
            </div>
            <h2 className="final-headline gold-gradient-text">{content.finalLine}</h2>
            <p className="section-desc" style={{ marginBottom: 32 }}>
              {content.finalSubline}
            </p>
            <button type="button" className="btn-luxury" onClick={triggerFireworks}>
              <Sparkles size={18} /> Launch Final Fireworks
            </button>
            <div style={{ marginTop: 48 }}>
              <span className="signature-script">{content.senderSignature}</span>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Personalization Drawer */}
      <PersonalizeDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        content={content}
        onChange={setContent}
        onReset={handleReset}
      />
    </>
  )
}
