import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card glass-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6 }}
    >
      <div className="project-card__image-wrap">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="project-card__image"
          loading="lazy"
        />
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        {project.features?.length > 0 && (
          <ul className="project-card__features">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        <div className="project-card__tech">
          {project.tech.map((tech) => (
            <span className="project-card__chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__actions">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline project-card__btn"
          >
            <FiExternalLink size={15} /> Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline project-card__btn"
          >
            <FiGithub size={15} /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  )
}
