import { useEffect, useRef, useState } from 'react'

// Elemen yang muncul perlahan saat pertama kali terlihat di layar
export default function Reveal({ as: Tag = 'div', duration = 0.5, delay = 0, ...props }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const style = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity ${duration}s ease ${delay}s, transform ${duration}s ease ${delay}s`,
  }

  return <Tag ref={ref} style={style} {...props} />
}
