import { useState } from 'react'
import useActiveSection from '../hooks/useActiveSection'
import useLockScroll from '../hooks/useLockScroll'
import SectionLink from './SectionLink'
import { MoonIcon, SunIcon } from './icons'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'cv', label: 'CV' },
  { id: 'contact', label: 'Contact' },
]
const sectionIds = links.map((link) => link.id)

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)
  useLockScroll(menuOpen)

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className={menuOpen ? 'nav-links active' : 'nav-links'}>
            {links.map((link) => (
              <SectionLink
                key={link.id}
                to={link.id}
                className={activeId === link.id ? 'nav-link active' : 'nav-link'}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </SectionLink>
            ))}
          </div>

          <button
            type="button"
            className={menuOpen ? 'hamburger open' : 'hamburger'}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>

          <button type="button" className="theme-toggle" aria-label="Toggle theme" onClick={onToggleTheme}>
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </nav>

      <div className={menuOpen ? 'nav-overlay active' : 'nav-overlay'} onClick={() => setMenuOpen(false)} />
    </>
  )
}
