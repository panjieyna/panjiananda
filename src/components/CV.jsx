import { cvCategories } from '../data/cv'
import CVItem from './CVItem'
import Section from './Section'

export default function CV() {
  return (
    <Section id="cv">
      <h2 className="section-title">Curriculum Vitae</h2>
      {cvCategories.map(({ title, Icon, items }) => (
        <div className="cv-category" key={title}>
          <h3 className="cv-category-title">
            <span className="cv-category-icon">
              <Icon />
            </span>
            {title}
          </h3>
          {items.map((item, index) => (
            <CVItem key={item.title} item={item} delay={index * 0.1} />
          ))}
        </div>
      ))}
      {/* Tombol "Download Full CV" bisa ditaruh di sini, class-nya: btn-download */}
    </Section>
  )
}
