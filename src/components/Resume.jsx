import { motion } from 'framer-motion'
import { FiDownload, FiFileText } from 'react-icons/fi'
import '../styles/Resume.css'

export default function Resume() {
  return (
    <section id="resume" className="section resume">
      <div className="container">
        <motion.div
          className="resume__panel glass-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="resume__icon">
            <FiFileText size={26} />
          </div>
          <h2 className="resume__title">Want the full picture?</h2>
          <p className="resume__subtitle">
            Get a full overview of my experience, training and skills in a
            single PDF — ready to share with your team.
          </p>
          <a href="/resume.pdf" download className="btn btn-primary resume__btn">
            <FiDownload size={17} /> Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}
