import { motion } from 'framer-motion'
import { FiDownload, FiArrowRight } from 'react-icons/fi'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { socials } from '../data/socials'
import ParticlesBackground from './shared/ParticlesBackground'
import profilePhoto from '../assets/profile.jpg'
import '../styles/Hero.css'

const ROLES = ['Java Full Stack Developer', 'Software Tester', 'React Developer']

export default function Hero() {
  const typedRole = useTypingEffect(ROLES)

  return (
    <section id="hero" className="hero">
      <ParticlesBackground />
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <motion.div
          className="hero__photo-wrap"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* TODO: replace src with a higher-resolution professional photo if available */}
          <img
            src={profilePhoto}
            alt="Portrait of Govind Datwase"
            className="hero__photo"
            width={220}
            height={220}
          />
        </motion.div>

        <motion.p
          className="section-eyebrow hero__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          Welcome to my portfolio
        </motion.p>

        <motion.h1
          className="hero__heading"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55 }}
        >
          Hi, I&apos;m <span className="hero__accent">Govind Datwase</span>
        </motion.h1>

        <motion.div
          className="hero__role"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.55 }}
        >
          <span className="hero__role-prompt">$</span>
          <span className="hero__role-text">{typedRole}</span>
          <span className="hero__cursor" aria-hidden="true" />
        </motion.div>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.55 }}
        >
          I build scalable, end-to-end web applications with Java, Spring
          Boot and React — turning real business problems into clean,
          maintainable code. Currently seeking an entry-level Software
          Developer role where I can keep learning fast.
        </motion.p>

        <motion.div
          className="hero__cta-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.55 }}
        >
          <a href="/resume.pdf" download className="btn btn-primary">
            <FiDownload size={16} /> Download Resume
          </a>
          <a href="#contact" className="btn btn-outline">
            Hire Me <FiArrowRight size={16} />
          </a>
        </motion.div>

        <motion.div
          className="hero__socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          {socials.map(({ name, url, icon: Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="hero__social-link"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
