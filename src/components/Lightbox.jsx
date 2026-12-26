import { useState } from 'react'
import { createPortal } from 'react-dom'
import useKeyDown from '../hooks/useKeyDown'
import useLockScroll from '../hooks/useLockScroll'

// Foto layar penuh. Tutup dengan klik di mana saja atau tombol Esc.
export default function Lightbox({ src, alt, onClose }) {
  const [closing, setClosing] = useState(false)
  useLockScroll(true)
  useKeyDown((e) => {
    if (e.key === 'Escape') setClosing(true)
  })

  // Portal ke body, supaya tampil di atas navbar walau dipanggil dari sidebar
  return createPortal(
    <div
      className={closing ? 'lightbox closing' : 'lightbox'}
      role="dialog"
      aria-label={alt}
      onClick={() => setClosing(true)}
      onAnimationEnd={(e) => {
        if (e.animationName === 'fadeOut') onClose()
      }}
    >
      <img src={src} alt={alt} />
    </div>,
    document.body,
  )
}
