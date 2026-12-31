import { useEffect, useRef } from 'react'

export default function CosmicBackdrop({ burstTrigger = 0, fireworksActive = true }) {
  const canvasRef = useRef(null)
  const fireworksRef = useRef([])
  const launchFireworkRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const resize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)

    // Stars
    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.3,
      alpha: Math.random() * 0.7 + 0.25,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.75 ? '#f4d38c' : Math.random() > 0.65 ? '#f3a6c8' : '#fffaf2',
    }))

    // Floating hearts & glowing orbs
    const hearts = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 8 + 6,
      speedY: Math.random() * 0.35 + 0.16,
      driftX: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.22 + 0.08,
      wobble: Math.random() * Math.PI * 2,
    }))

    const palette = ['#f4d38c', '#f3a6c8', '#ffe4b5', '#e689b5', '#ffffff', '#d8b4fe']

    const spawnFirework = (customX, customY) => {
      const cx = customX ?? Math.random() * width * 0.75 + width * 0.125
      const cy = customY ?? Math.random() * height * 0.42 + height * 0.1
      const count = 42 + Math.floor(Math.random() * 24)
      const baseColor = palette[Math.floor(Math.random() * palette.length)]
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12
        const speed = Math.random() * 3.8 + 1.2
        fireworksRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.011,
          size: Math.random() * 2.4 + 1.2,
          color: Math.random() > 0.35 ? baseColor : '#fff7e0',
        })
      }
    }

    launchFireworkRef.current = () => {
      spawnFirework()
      setTimeout(() => spawnFirework(), 260)
      setTimeout(() => spawnFirework(), 540)
    }

    const drawHeart = (x, y, size, alpha) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(size / 14, size / 14)
      ctx.beginPath()
      ctx.moveTo(0, 4)
      ctx.bezierCurveTo(0, 0, -7, -2, -7, -6)
      ctx.bezierCurveTo(-7, -10, -2, -11, 0, -7)
      ctx.bezierCurveTo(2, -11, 7, -10, 7, -6)
      ctx.bezierCurveTo(7, -2, 0, 0, 0, 4)
      ctx.closePath()
      ctx.fillStyle = `rgba(243, 166, 200, ${alpha})`
      ctx.fill()
      ctx.restore()
    }

    let lastAutoBurst = 0
    const render = (time) => {
      ctx.clearRect(0, 0, width, height)

      // Twinkling stars
      for (const s of stars) {
        s.phase += s.twinkleSpeed
        const currentAlpha = Math.max(0.12, Math.min(1, s.alpha + Math.sin(s.phase) * 0.28))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = s.color
        ctx.globalAlpha = currentAlpha
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // Floating hearts
      for (const h of hearts) {
        h.y -= h.speedY
        h.wobble += 0.015
        h.x += h.driftX + Math.sin(h.wobble) * 0.15
        if (h.y < -24) {
          h.y = height + 24
          h.x = Math.random() * width
        }
        drawHeart(h.x, h.y, h.size, h.alpha)
      }

      // Periodic gentle fireworks
      if (fireworksActive && time - lastAutoBurst > 4800) {
        spawnFirework()
        lastAutoBurst = time
      }

      // Firework particles
      const alive = []
      for (const p of fireworksRef.current) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.032
        p.vx *= 0.985
        p.alpha -= p.decay
        if (p.alpha > 0.01) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.globalAlpha = p.alpha
          ctx.fill()
          alive.push(p)
        }
      }
      ctx.globalAlpha = 1
      fireworksRef.current = alive

      animationId = requestAnimationFrame(render)
    }

    animationId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [fireworksActive])

  useEffect(() => {
    if (burstTrigger > 0 && launchFireworkRef.current) {
      launchFireworkRef.current()
    }
  }, [burstTrigger])

  return <canvas ref={canvasRef} className="cosmic-canvas" aria-hidden="true" />
}
