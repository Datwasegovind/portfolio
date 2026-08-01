import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import SectionHeader from './shared/SectionHeader'
import ContactForm from './shared/ContactForm'
import '../styles/Contact.css'

const contactInfo = [
  { icon: FiMail, label: 'Email', value: 'govindadat0308@gmail.com', href: 'mailto:govindadat0308@gmail.com' },
  { icon: FiPhone, label: 'Phone', value: '+91 89563 24918', href: 'tel:+918956324918' },
  { icon: FiMapPin, label: 'Location', value: 'Pune, Maharashtra – 411052', href: null },
]

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeader
          eyebrow="Let's Talk"
          title="Get in touch"
          subtitle="Have a role, project or question in mind? I usually reply within a day."
        />

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <div className="contact__info-list">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div className="contact__info-item" key={label}>
                  <span className="contact__info-icon">
                    <Icon size={18} />
                  </span>
                  <div>
                    <span className="contact__info-label">{label}</span>
                    {href ? (
                      <a href={href} className="contact__info-value">
                        {value}
                      </a>
                    ) : (
                      <span className="contact__info-value">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* TODO: swap for a real embed URL pointing at your exact location */}
            <div className="contact__map" role="img" aria-label="Map placeholder showing Pune, Maharashtra">
              <iframe
                title="Location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=73.75%2C18.45%2C73.95%2C18.65&layer=mapnik"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            className="contact__form-wrap glass-card"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
