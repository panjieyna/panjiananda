import { cvCategories } from '../data/cv'
import Reveal from './Reveal'
import Section from './Section'

export default function CV() {
  return (
    <Section id="cv">
      <h2 className="section-title">Curriculum Vitae</h2>
      {cvCategories.map((category) => (
        <div className="cv-category" key={category.title}>
          <h3 className="cv-category-title">{category.title}</h3>
          {category.items.map((item, index) => (
            <Reveal className="cv-item" key={item.title} delay={index * 0.1}>
              <div className="cv-logo">
                <img src={item.logo} alt={item.logoAlt} className="org-logo" />
              </div>
              <div className="cv-item-content">
                <div className="cv-item-header">
                  <h4>{item.title}</h4>
                  <span className="cv-year">{item.year}</span>
                </div>
                <p className="cv-institution">{item.institution}</p>
                <p className="cv-description">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      ))}
      {/* Tombol "Download Full CV" bisa ditaruh di sini, class-nya: btn-download */}
    </Section>
  )
}
