import { motion } from 'framer-motion'
import { FiCode, FiCheckCircle, FiUsers } from 'react-icons/fi'
import SectionHeader from './shared/SectionHeader'
import '../styles/About.css'

const stats = [
  { icon: FiCode, label: 'Full-stack training', value: '500+ hrs' },
  { icon: FiCheckCircle, label: 'Projects delivered', value: '3' },
  { icon: FiUsers, label: 'Graduated', value: '2024' },
]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="A builder who likes finishing what he starts"
          subtitle="The short version: I turn requirements into working software, end to end."
        />

        <div className="about__grid">
          <motion.div
            className="about__text"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p>
              I graduated in 2024 and went straight into a nine-month,
              full-time Java Full Stack Development programme rather than
              waiting for a role to teach me the basics. That decision set
              the tone for how I work: I&apos;d rather build something real
              and break it than read about it.
            </p>
            <p>
              My core strength is Java — Spring Boot, Hibernate and MySQL —
              but I&apos;m equally comfortable on the frontend with React,
              which lets me reason about a feature from the database up to
              the screen a user actually touches. Alongside development,
              I&apos;ve trained in manual testing and picked up the basics
              of automation with Selenium and JUnit, so I write code with
              an eye for how it will be tested and where it might break.
            </p>
            <p>
              I learn fast, ask direct questions when I&apos;m stuck, and
              work well as part of a team — traits that showed up clearly
              while building a six-module ERP system from a blank
              repository to a working demo. My goal now is a Software
              Developer role where I can keep compounding that experience
              on production systems that matter.
            </p>
          </motion.div>

          <motion.div
            className="about__stats"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            {stats.map(({ icon: Icon, label, value }) => (
              <div className="about__stat-card glass-card" key={label}>
                <Icon size={22} className="about__stat-icon" />
                <span className="about__stat-value">{value}</span>
                <span className="about__stat-label">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
