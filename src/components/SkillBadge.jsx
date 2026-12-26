import { useState } from 'react'
import { techIcons } from '../data/tech'

export default function SkillBadge({ name }) {
  const [rippling, setRippling] = useState(false)

  return (
    <div className="skill-badge" onMouseEnter={() => setRippling(true)}>
      <i className={techIcons[name]} />
      {name}
      {rippling && <span className="ripple" onAnimationEnd={() => setRippling(false)} />}
    </div>
  )
}
