import { projects } from '../data/projects'
import { techIcons } from '../data/tech'
import Reveal from './Reveal'
import Section from './Section'
import { FigmaIcon, GitHubIcon } from './icons'

const platforms = {
  github: { label: 'View on GitHub', Icon: GitHubIcon },
  figma: { label: 'View on Figma', Icon: FigmaIcon },
}

function ProjectItem({ project, delay }) {
  const { label, Icon } = platforms[project.platform]

  return (
    <Reveal className="project-item" delay={delay}>
      <div className="project-image">
        <img src={project.image} alt={project.imageAlt} />
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-image-overlay">
          <span className="project-overlay-text">View Project</span>
        </a>
      </div>
      <div className="project-content">
        <div className="project-header">
          <h3 className="project-title">{project.title}</h3>
          <span className="project-year">{project.year}</span>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              <i className={techIcons[tag]} />
              {tag}
            </span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
            <Icon className="icon" />
            {label}
          </a>
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <Section id="projects">
      <h2 className="section-title">Projects</h2>
      {projects.map((project, index) => (
        <ProjectItem key={project.title} project={project} delay={index * 0.1} />
      ))}
    </Section>
  )
}
