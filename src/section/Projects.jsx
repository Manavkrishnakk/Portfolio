
import { motion } from 'framer-motion'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { ExternalLink, Code2 } from 'lucide-react'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'ChatBot',
    category: 'Self Project',
    description:
      'A simple AI chatbot built to learn how chat interfaces and AI APIs work, with a React front end and real-time responses..',
    technologies: ['React', 'JavaScript', 'CSS'],
    status: 'In Progress',
    github: 'https://github.com/Manavkrishnakk/ChatBot',
    live: null,
    number: '01'
  },
  {
    id: 2,
    title: 'AI YouTube Summarizer',
    category: 'AI Application',
    description:
      'An AI-powered application that helps users understand lengthy YouTube videos through automatically generated summaries.',
    technologies: ['Python', 'AI', 'API'],
    status: 'Completed',
    github: 'https://github.com/Manavkrishnakk/YT_SUMMARIZER-',
    live: null,
    number: '02'
  },
  {
    id: 3,
    title: 'Portfolio',
    category: 'React Application',
    description:
      'A responsive personal portfolio website built with React and Vite, featuring smooth scroll animations, a mobile-friendly navigation menu, and sections for skills, projects, and contact.',
    technologies: ['React', 'JavaScript', 'CSS'],
    status: 'In Progress',
    github: null,
    live: null,
    number: '03'
  }
]

function Projects() {
  return (
    <section className="projects section-padding" id="projects">

      <motion.div
        className="projects-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-subtitle">MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
        <p className="projects-intro">
          Some of the projects I've worked on and what I've learned
          along the way.
        </p>
      </motion.div>

      <div className="projects-grid">

        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >

            <div className="project-preview">
              <span className="project-number">{project.number}</span>
              <Code2 size={55} strokeWidth={1.2} />
              <span className="project-preview-title">
                {project.title}
              </span>
            </div>

            <div className="project-info">

              <div className="project-meta">
                <span>{project.category}</span>
                <span className={`project-status ${
                  project.status === 'In Progress' ? 'ongoing' : ''
                }`}>
                  {project.status}
                </span>
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <SiGithub size={17} />
                    GitHub
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={17} />
                    Live Demo
                  </a>
                )}

                {!project.github && !project.live && (
                  <span className="project-link-placeholder">
                    {project.status === 'In Progress'
                      ? 'Currently developing'
                      : 'Repository coming soon'}
                  </span>
                )}

              </div>

            </div>
          </motion.article>
        ))}

      </div>
    </section>
  )
}

export default Projects
