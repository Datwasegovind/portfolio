import { motion } from 'framer-motion'

export default function SkillBar({ name, level, icon: Icon, delay = 0 }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__label">
        <span className="skill-bar__name">
          {Icon && <Icon size={16} className="skill-bar__icon" />}
          {name}
        </span>
        <span className="skill-bar__level">{level}%</span>
      </div>
      <div className="skill-bar__track">
        <motion.div
          className="skill-bar__fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
        />
      </div>
    </div>
  )
}
