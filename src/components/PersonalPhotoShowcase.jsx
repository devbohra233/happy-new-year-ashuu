import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, ImagePlus, Sparkles, Trash2 } from 'lucide-react'

const PHOTO_STORAGE_KEY = 'mouryaa_single_featured_photo_v1'
const DEFAULT_PHOTO_PATH = './images/mouryaa-photo.jpg'

const PHOTO_PARTICLES = [
  { id: 1, top: '-14px', left: '14%', size: 6, delay: 0 },
  { id: 2, top: '18%', right: '-16px', size: 5, delay: 0.7 },
  { id: 3, bottom: '22%', left: '-16px', size: 5, delay: 1.2 },
  { id: 4, bottom: '-14px', right: '18%', size: 6, delay: 0.4 },
  { id: 5, top: '48%', right: '-22px', size: 4, delay: 1.5 },
  { id: 6, top: '60%', left: '-22px', size: 4, delay: 0.9 },
]

export default function PersonalPhotoShowcase() {
  const inputRef = useRef(null)
  const [uploadedPhoto, setUploadedPhoto] = useState(() => {
    try {
      return localStorage.getItem(PHOTO_STORAGE_KEY) || ''
    } catch {
      return ''
    }
  })
  const [defaultImgError, setDefaultImgError] = useState(false)

  const activeSrc = uploadedPhoto || (!defaultImgError ? DEFAULT_PHOTO_PATH : '')

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPhoto(reader.result)
        setDefaultImgError(false)
        try {
          localStorage.setItem(PHOTO_STORAGE_KEY, reader.result)
        } catch {
          // Photo still renders in-memory even if localStorage quota is full
        }
      }
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleRemove = () => {
    setUploadedPhoto('')
    try {
      localStorage.removeItem(PHOTO_STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  return (
    <section id="featured-photo" className="section-container photo-showcase-section">
      <motion.div
        className="photo-showcase-inner"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="section-eyebrow" style={{ marginBottom: 22 }}>
          <Sparkles size={14} /> A Cherished Portrait
        </div>

        <div className="photo-frame-stage" style={{ maxWidth: 520 }}>
          <div className="photo-ambient-glow" aria-hidden="true" />

          {PHOTO_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              className="photo-particle"
              aria-hidden="true"
              style={{
                top: p.top,
                bottom: p.bottom,
                left: p.left,
                right: p.right,
                width: p.size,
                height: p.size,
              }}
              animate={{ y: [0, -10, 0], opacity: [0.3, 0.95, 0.3] }}
              transition={{ duration: 3.4 + p.id * 0.35, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
            />
          ))}

          <div className="photo-gold-frame">
            {activeSrc ? (
              <motion.img
                key={activeSrc.slice(0, 48)}
                src={activeSrc}
                alt="Mouryaa Ji"
                className="photo-showcase-img"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55 }}
                onError={() => {
                  if (!uploadedPhoto) setDefaultImgError(true)
                }}
              />
            ) : (
              <div className="photo-placeholder">
                <Camera size={40} color="#f4d38c" />
                <p className="photo-placeholder-title">Upload Your Favorite Photo</p>
                <p className="photo-placeholder-hint">
                  Tap the button below to display one special photograph in this golden frame.
                </p>
              </div>
            )}
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleFileChange}
        />

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 28 }}>
          <button
            type="button"
            className="btn-luxury"
            onClick={() => inputRef.current?.click()}
          >
            <ImagePlus size={18} />
            {uploadedPhoto ? 'Change Photo' : 'Upload Photo'}
          </button>
          {uploadedPhoto && (
            <button
              type="button"
              className="btn-ghost"
              onClick={handleRemove}
              title="Remove uploaded photo"
            >
              <Trash2 size={15} /> Remove
            </button>
          )}
        </div>

        <motion.h2
          className="photo-showcase-heading gold-gradient-text"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          A Little Beautiful Moment 🌷
        </motion.h2>

        <motion.p
          className="photo-showcase-caption"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          Some people make the world a little brighter just by being themselves. Keep shining, Mouryaa Ji! ✨
        </motion.p>
      </motion.div>
    </section>
  )
}
