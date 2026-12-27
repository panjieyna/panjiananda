import { experiences } from '../data/experience'
import CVItem from './CVItem'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience">
      <h2 className="section-title">Experience</h2>
      {experiences.map((item, index) => (
        <CVItem key={item.title} item={item} delay={index * 0.1} />
      ))}
    </Section>
  )
}
