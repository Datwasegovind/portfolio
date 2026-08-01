import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from './shared/SectionHeader'
import ProjectCard from './shared/ProjectCard'
import { projects, projectFilters } from '../data/projects'
import '../styles/Projects.css'

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.category.includes(activeFilter))
  }, [activeFilter])

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeader
          eyebrow="Selected Work"
          title="Projects"
          subtitle="A mix of full-stack builds, a personal Java project and the site you're looking at right now."
        />

        <div className="projects__filters" role="tablist" aria-label="Filter projects by technology">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              role="tab"
              aria-selected={activeFilter === filter}
              className={`projects__filter-btn ${
                activeFilter === filter ? 'is-active' : ''
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="projects__grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
