import { contacts } from '../data/contacts'
import Section from './Section'

export default function Contact() {
  return (
    <Section id="contact">
      <h2 className="section-title">Contact</h2>
      <p className="section-description">
        Feel free to reach out if you have any questions or just want to connect!
      </p>
      <div className="contact-grid">
        {contacts.map(({ id, label, value, href, Icon }) => (
          <a
            key={id}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className={`contact-card ${id}`}
          >
            <div className="contact-icon">
              <Icon />
            </div>
            <div className="contact-info">
              <h3>{label}</h3>
              <p>{value}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  )
}
