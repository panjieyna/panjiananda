import { useState } from 'react'
import photo from '../assets/images/image.webp'
import { campusMap, campusWebsite, linkTarget, socialLinks } from '../data/contacts'
import Lightbox from './Lightbox'

export default function Sidebar() {
  const [photoOpen, setPhotoOpen] = useState(false)

  return (
    <aside className="sidebar">
      <div className="profile-section">
        <button type="button" className="profile-image-wrapper" onClick={() => setPhotoOpen(true)}>
          <img src={photo} alt="Profile Photo" className="profile-image" />
        </button>
        <h1 className="profile-name">Panji Ananda</h1>
        <p className="profile-title">Informatics Student</p>
        <a href={campusWebsite} target="_blank" rel="noopener noreferrer" className="profile-institution">
          Institut Teknologi Del
        </a>
        <a
          href={campusMap}
          target="_blank"
          rel="noopener noreferrer"
          className="profile-location"
          title="View campus on Google Maps"
        >
          North Sumatera, Indonesia
        </a>

        <div className="social-links">
          {socialLinks.map(({ label, href, Icon }) => (
            <a key={label} href={href} target={linkTarget(href)} rel="noopener noreferrer" className="social-link" title={label}>
              <Icon className="icon" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>

      {photoOpen && <Lightbox src={photo} alt="Profile Photo" onClose={() => setPhotoOpen(false)} />}
    </aside>
  )
}
