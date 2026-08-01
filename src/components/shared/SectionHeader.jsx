import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <motion.div
      className="section-header"
      style={{ textAlign: align }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && (
        <p
          className="section-subtitle"
          style={align === 'center' ? { marginInline: 'auto' } : undefined}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
