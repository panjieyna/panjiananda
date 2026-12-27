import { skills } from '../data/tech'
import Section from './Section'
import SkillBadge from './SkillBadge'

export default function TechStack() {
  return (
    <Section id="tech-stack">
      <h2 className="section-title">Tech Stack</h2>
      <div className="skills-grid">
        {skills.map((name) => (
          <SkillBadge key={name} name={name} />
        ))}
      </div>
    </Section>
  )
}
