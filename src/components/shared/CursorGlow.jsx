import { useEffect, useRef, useState } from 'react'
import '../../styles/CursorGlow.css'

export default function CursorGlow() {
  const glowRef = useRef(null)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    // Skip entirely on touch devices, both for performance and because
    // a cursor glow has no meaning without a pointer.
    const touchQuery = window.matchMedia('(pointer: coarse)')
    setIsTouch(touchQuery.matches)

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (touchQuery.matches || reducedMotion) return

    let frame
    const handlePointerMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (glowRef.current) {
          glowRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
        }
      })
    }

    window.addEventListener('pointermove', handlePointerMove)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  if (isTouch) return null

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
}
