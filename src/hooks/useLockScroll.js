import { useEffect } from 'react'

// Kunci scroll halaman selama active bernilai true (menu HP atau foto terbuka)
export default function useLockScroll(active) {
  useEffect(() => {
    if (!active) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [active])
}
