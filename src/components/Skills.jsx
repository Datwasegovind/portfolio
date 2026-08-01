import { motion } from 'framer-motion'
import SectionHeader from './shared/SectionHeader'
import SkillBar from './shared/SkillBar'
import { skillCategories } from '../data/skills'
import '../styles/Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeader
          eyebrow="What I Work With"
          title="Skills & Technologies"
          subtitle="A working toolkit built through structured training, capstone projects and personal practice."
        />

        <div className="skills__grid">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              className="skills__category glass-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: catIndex * 0.08 }}
            >
              <h3 className="skills__category-title">{category.title}</h3>
              <div className="skills__list">
                {category.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    icon={skill.icon}
                    delay={i * 0.06}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
