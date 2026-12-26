import { skills } from '../data/tech'
import Section from './Section'
import SectionLink from './SectionLink'
import SkillBadge from './SkillBadge'

export default function Home() {
  return (
    <Section id="home">
      <p className="hero-tagline">Hi, I'm Panji — I build web apps &amp; design intuitive UI.</p>
      <div className="hero-actions">
        <SectionLink to="projects" className="btn-primary">View Projects</SectionLink>
        <SectionLink to="contact" className="btn-secondary">Get in Touch</SectionLink>
      </div>

      <h2 className="section-title">Bio</h2>
      <div className="bio-content">
        <p>
          I am an Informatics student at{' '}
          <a href="https://www.del.ac.id/" target="_blank" rel="noopener noreferrer">Institut Teknologi Del</a>, Indonesia.
          My interests include <strong>Web Development</strong> and <strong>UI/UX Design</strong>.
          I am passionate about creating innovative solutions and learning new technologies.
        </p>
        <p>
          Currently, I'm focusing on web development with modern frameworks like{' '}
          <strong>Spring Boot</strong> and <strong>Thymeleaf</strong>.
          I enjoy participating in and contributing to open-source projects.
        </p>
      </div>

      <div className="skills-section">
        <h3 className="subsection-title">Tech Stack</h3>
        <div className="skills-grid">
          {skills.map((name) => (
            <SkillBadge key={name} name={name} />
          ))}
        </div>
      </div>
    </Section>
  )
}
