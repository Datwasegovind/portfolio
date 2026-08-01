import { useEffect, useRef } from 'react'
import '../../styles/ParticlesBackground.css'

/**
 * Small dependency-free particle field drawn on a <canvas>.
 * Kept intentionally lightweight (no tsparticles) so the Hero section
 * stays fast on low-end mobile devices.
 */
export default function ParticlesBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const ctx = canvas.getContext('2d')
    let width, height, particles, animationId

    const PARTICLE_COUNT = window.innerWidth < 768 ? 35 : 70

    const resize = () => {
      width = canvas.width = canvas.offsetWidth * window.devicePixelRatio
      height = canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.setTransform(1, 0, 0, 1, 0, 0)
    }

    const createParticles = () => {
      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.6,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        alpha: Math.random() * 0.5 + 0.2,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * window.devicePixelRatio, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 229, 255, ${p.alpha})`
        ctx.fill()
      })
      animationId = requestAnimationFrame(draw)
    }

    resize()
    createParticles()

    if (reducedMotion) {
      // Draw a single static frame instead of animating continuously.
      draw()
      cancelAnimationFrame(animationId)
    } else {
      draw()
    }

    const handleResize = () => {
      resize()
      createParticles()
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return <canvas ref={canvasRef} className="particles-canvas" aria-hidden="true" />
}
