import Reveal from './Reveal'
import { ExternalLinkIcon } from './icons'

// Satu baris berlogo, dipakai di bagian Experience dan CV
export default function CVItem({ item, delay }) {
  return (
    <Reveal className="cv-item" delay={delay}>
      <div className="cv-logo">
        <img src={item.logo} alt={item.logoAlt} className="org-logo" />
      </div>
      <div className="cv-item-content">
        <div className="cv-item-header">
          <h4>{item.title}</h4>
          <span className="cv-year">{item.year}</span>
        </div>
        <p className="cv-institution">{item.institution}</p>
        {item.description && <p className="cv-description">{item.description}</p>}
        {item.certificate && (
          <a
            href={item.certificate}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link cv-certificate"
            aria-label={`View certificate: ${item.title}`}
          >
            <ExternalLinkIcon className="icon" />
            View Certificate
          </a>
        )}
      </div>
    </Reveal>
  )
}
