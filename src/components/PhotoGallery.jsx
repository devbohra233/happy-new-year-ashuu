import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Camera, ImagePlus, Trash2 } from 'lucide-react'

export default function PhotoGallery({ photos, onAddPhotos, onRemovePhoto }) {
  const inputRef = useRef(null)

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return

    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          onAddPhotos({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            src: reader.result,
            caption: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
          })
        }
      }
      reader.readAsDataURL(file)
    })
    e.target.value = ''
  }

  return (
    <section id="gallery" className="section-container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-eyebrow">
          <Camera size={14} /> Our Memories
        </div>
        <h2 className="section-title gold-gradient-text">Little Moments Worth Keeping</h2>
        <p className="section-desc">
          Add your favorite photographs here to turn this page into a personal keepsake gallery.
        </p>
      </motion.div>

      <div className="gallery-toolbar">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleFileChange}
        />
        <button
          type="button"
          className="btn-luxury"
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus size={18} />
          Upload Personal Photos
        </button>
      </div>

      {photos.length === 0 ? (
        <div className="gallery-empty">
          <Camera size={34} color="#f4d38c" style={{ marginBottom: 12, opacity: 0.85 }} />
          <p
            style={{
              fontFamily: 'var(--font-editorial)',
              fontSize: '1.3rem',
              color: 'var(--text-main)',
              marginBottom: 8,
            }}
          >
            Your gallery is waiting for its first memory
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Upload photos from your device — they stay privately inside your browser.
          </p>
        </div>
      ) : (
        <div className="gallery-grid">
          {photos.map((photo) => (
            <motion.div
              key={photo.id}
              className="gallery-card"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
            >
              <img src={photo.src} alt={photo.caption || 'Cherished memory'} />
              <button
                type="button"
                className="gallery-remove"
                onClick={() => onRemovePhoto(photo.id)}
                aria-label="Remove photo"
                title="Remove photo"
              >
                <Trash2 size={14} />
              </button>
              {photo.caption && <div className="gallery-caption">{photo.caption}</div>}
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}
