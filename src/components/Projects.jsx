import { useState } from 'react'
import { projects } from '../data/projects'
import { techIcons } from '../data/tech'
import Reveal from './Reveal'
import Section from './Section'
import { ChevronDownIcon, ExternalLinkIcon, FigmaIcon, GitHubIcon } from './icons'

const linkTypes = {
  live: { label: 'View Live Site', Icon: ExternalLinkIcon },
  github: { label: 'View on GitHub', Icon: GitHubIcon },
  figma: { label: 'View on Figma', Icon: FigmaIcon },
}

function ProjectLink({ link }) {
  const { label, Icon } = linkTypes[link.type]

  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className="project-link">
      <Icon className="icon" />
      {label}
      {link.note && ` (${link.note})`}
    </a>
  )
}

// Daftar kontribusi yang baru tampil setelah tombolnya diklik
function Contributions({ items }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="project-contributions">
      <button type="button" className="project-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Hide my contributions' : 'See my contributions'}
        <ChevronDownIcon className="icon" />
      </button>
      {open && (
        <ul className="project-highlights">
          {items.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

function ProjectItem({ project }) {
  return (
    <Reveal className="project-item">
      <div className="project-image">
        <img src={project.image} alt={project.imageAlt} />
        <a href={project.links[0].href} target="_blank" rel="noopener noreferrer" className="project-image-overlay">
          <span className="project-overlay-text">View Project</span>
        </a>
      </div>
      <div className="project-content">
        <div className="project-header">
          <h3 className="project-title">{project.title}</h3>
          <span className="project-year">{project.year}</span>
        </div>
        <p className="project-description">{project.description}</p>
        {project.contributions && <Contributions items={project.contributions} />}
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {techIcons[tag] && <i className={techIcons[tag]} />}
              {tag}
            </span>
          ))}
        </div>
        <div className="project-links">
          {project.links.map((link) => (
            <ProjectLink key={link.href} link={link} />
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <Section id="projects">
      <h2 className="section-title">Projects</h2>
      {projects.map((project) => (
        <ProjectItem key={project.title} project={project} />
      ))}
    </Section>
  )
}
