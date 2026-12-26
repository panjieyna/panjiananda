import { useEffect } from 'react'

// Jalankan handler setiap kali tombol keyboard ditekan
export default function useKeyDown(handler) {
  useEffect(() => {
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [handler])
}
