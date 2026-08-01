import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import SectionHeader from './shared/SectionHeader'
import { certificates } from '../data/certificates'
import '../styles/Certificates.css'

export default function Certificates() {
  const [activeCert, setActiveCert] = useState(null)

  return (
    <section id="certificates" className="section certificates">
      <div className="container">
        <SectionHeader
          eyebrow="Proof of Work"
          title="Certificates & Education"
          subtitle="Formal training and qualifications backing up the skills above."
        />

        <div className="certificates__grid">
          {certificates.map((cert, index) => (
            <motion.button
              key={cert.id}
              className="certificate-card glass-card"
              onClick={() => setActiveCert(cert)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              aria-label={`View ${cert.title} certificate`}
            >
              <img
                src={cert.image}
                alt={`${cert.title} certificate`}
                className="certificate-card__image"
                loading="lazy"
              />
              <div className="certificate-card__body">
                <h3 className="certificate-card__title">{cert.title}</h3>
                <p className="certificate-card__issuer">{cert.issuer}</p>
                <span className="certificate-card__date">{cert.date}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            className="certificate-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              className="certificate-lightbox__panel"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="certificate-lightbox__close"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
              >
                <FiX size={20} />
              </button>
              <img src={activeCert.image} alt={`${activeCert.title} certificate`} />
              <div className="certificate-lightbox__caption">
                <h3>{activeCert.title}</h3>
                <p>
                  {activeCert.issuer} · {activeCert.date}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
