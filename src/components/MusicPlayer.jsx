import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

const AUDIO_SRC = './audio/mouryaa-song.mp3'
const SONG_TITLE = 'Radha Krishna Flute'
const ARTIST_NAME = 'Selected For Mouryaa Ji'

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function MusicPlayer({ showPlayer = true }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0)
      if (audio.duration > 0) {
        setProgress((audio.currentTime / audio.duration) * 100)
      }
    }

    const onLoadedMetadata = () => {
      setDuration(audio.duration || 0)
      setErrorMsg('')
    }

    const onPlay = () => {
      setIsPlaying(true)
      setAutoplayBlocked(false)
      setErrorMsg('')
    }

    const onPause = () => setIsPlaying(false)

    const onError = () => {
      setIsPlaying(false)
      setErrorMsg('Audio could not be loaded.')
    }

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)

    // Attempt autoplay immediately on mount
    const tryAutoplay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          setAutoplayBlocked(false)
        })
        .catch(() => {
          setAutoplayBlocked(true)
        })
    }

    tryAutoplay()

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
    }
  }, [])

  // Retry playback on the visitor's first interaction when autoplay was blocked
  useEffect(() => {
    if (!autoplayBlocked) return

    const retryOnInteraction = () => {
      const audio = audioRef.current
      if (!audio) return
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          setAutoplayBlocked(false)
        })
        .catch(() => {
          // Keep waiting for a valid gesture if still blocked
        })
    }

    window.addEventListener('pointerdown', retryOnInteraction, { once: true })
    window.addEventListener('keydown', retryOnInteraction, { once: true })

    return () => {
      window.removeEventListener('pointerdown', retryOnInteraction)
      window.removeEventListener('keydown', retryOnInteraction)
    }
  }, [autoplayBlocked])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return
    setErrorMsg('')

    try {
      if (audio.paused) {
        await audio.play()
      } else {
        audio.pause()
      }
    } catch {
      setIsPlaying(false)
      setErrorMsg('Tap Play again to start audio.')
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    const nextMuted = !isMuted
    audio.muted = nextMuted
    setIsMuted(nextMuted)
  }

  const handleSeek = (e) => {
    const audio = audioRef.current
    if (!audio || !audio.duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    audio.currentTime = ratio * audio.duration
    setProgress(ratio * 100)
  }

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" loop autoPlay />

      {autoplayBlocked && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: showPlayer ? 92 : 24,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 120,
            padding: '10px 20px',
            borderRadius: 999,
            border: '1px solid rgba(244, 211, 140, 0.55)',
            background: 'rgba(18, 10, 34, 0.9)',
            backdropFilter: 'blur(14px)',
            color: '#f4d38c',
            fontSize: '0.86rem',
            letterSpacing: '0.03em',
            whiteSpace: 'nowrap',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
            pointerEvents: 'none',
          }}
        >
          Tap anywhere to start the music 🎵
        </div>
      )}

      {showPlayer && (
        <div
          className={`floating-music-player ${isPlaying ? 'playing' : ''}`}
          role="region"
          aria-label="Background music player"
        >
          <button
            type="button"
            className="mp-play-btn"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            title={isPlaying ? 'Pause music' : 'Play music'}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: 2 }} />}
          </button>

          <div className="mp-center">
            <div className="mp-meta">
              <span className="mp-title">{SONG_TITLE}</span>
              <span className="mp-artist">{errorMsg || ARTIST_NAME}</span>
            </div>

            <div
              className="mp-progress-track"
              onClick={handleSeek}
              role="slider"
              aria-label="Audio progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              tabIndex={0}
            >
              <div className="mp-progress-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="mp-times">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className={`mp-visualizer ${isPlaying ? 'active' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>

          <button
            type="button"
            className="mp-mute-btn"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute music' : 'Mute music'}
            title={isMuted ? 'Unmute music' : 'Mute music'}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      )}
    </>
  )
}
