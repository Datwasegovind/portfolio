import { motion } from 'framer-motion'
import { FiBriefcase, FiCheckCircle } from 'react-icons/fi'
import SectionHeader from './shared/SectionHeader'
import { experience } from '../data/experience'
import '../styles/Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeader
          eyebrow="How I Got Here"
          title="Experience & Training"
          subtitle="Freshly graduated, deliberately trained, and ready for a first full-time role."
        />

        <div className="timeline">
          {experience.map((item, index) => (
            <motion.div
              className="timeline__item"
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={`timeline__dot ${item.status === 'current' ? 'is-current' : ''}`}>
                {item.status === 'current' ? (
                  <FiBriefcase size={14} />
                ) : (
                  <FiCheckCircle size={14} />
                )}
              </div>
              <div className="timeline__content glass-card">
                <div className="timeline__meta">
                  <h3 className="timeline__title">{item.title}</h3>
                  <span className="timeline__duration">{item.duration}</span>
                </div>
                <p className="timeline__description">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
