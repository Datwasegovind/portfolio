import { motion, useScroll, useSpring } from 'framer-motion'
import '../../styles/ScrollProgress.css'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  // Spring-smooth the raw scroll fraction so the bar glides instead of jumps.
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}
