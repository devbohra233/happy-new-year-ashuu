import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, Sparkles, X } from 'lucide-react'

export default function PersonalizeDrawer({ open, onClose, content, onChange, onReset }) {
  const updateField = (key, value) => {
    onChange({ ...content, [key]: value })
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            aria-label="Personalize this New Year website"
          >
            <div className="drawer-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sparkles size={18} color="#f4d38c" />
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
                  Personalize Surprise
                </h2>
              </div>
              <button
                type="button"
                className="btn-ghost"
                style={{ padding: 8 }}
                onClick={onClose}
                aria-label="Close personalization panel"
              >
                <X size={16} />
              </button>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="recipientName">
                Recipient&apos;s Name
              </label>
              <input
                id="recipientName"
                className="field-input"
                value={content.recipientName}
                onChange={(e) => updateField('recipientName', e.target.value)}
                placeholder="e.g., Ananya, My Love, Bestie..."
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="heroSubtitle">
                Opening Subtitle
              </label>
              <textarea
                id="heroSubtitle"
                className="field-textarea"
                value={content.heroSubtitle}
                onChange={(e) => updateField('heroSubtitle', e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="messageParagraphs">
                Main New Year Message (one paragraph per blank line)
              </label>
              <textarea
                id="messageParagraphs"
                className="field-textarea"
                style={{ minHeight: 170 }}
                value={content.messageParagraphs.join('\n\n')}
                onChange={(e) =>
                  updateField(
                    'messageParagraphs',
                    e.target.value
                      .split(/\n{2,}/)
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="giftLetterBody">
                Gift Box Secret Letter (separate paragraphs with blank line)
              </label>
              <textarea
                id="giftLetterBody"
                className="field-textarea"
                style={{ minHeight: 130 }}
                value={content.giftLetterBody.join('\n\n')}
                onChange={(e) =>
                  updateField(
                    'giftLetterBody',
                    e.target.value
                      .split(/\n{2,}/)
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="senderSignature">
                Custom Signature
              </label>
              <input
                id="senderSignature"
                className="field-input"
                value={content.senderSignature}
                onChange={(e) => updateField('senderSignature', e.target.value)}
                placeholder="e.g., Forever Yours, Alex"
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="finalLine">
                Final Screen Headline
              </label>
              <input
                id="finalLine"
                className="field-input"
                value={content.finalLine}
                onChange={(e) => updateField('finalLine', e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 26 }}>
              <button type="button" className="btn-luxury" style={{ flex: 1 }} onClick={onClose}>
                Save &amp; View
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={onReset}
                title="Reset all text to defaults"
              >
                <RotateCcw size={15} /> Reset
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
