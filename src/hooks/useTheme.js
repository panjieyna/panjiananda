import { useEffect, useState } from 'react'

export default function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Ikuti perubahan tema sistem, selama pengunjung belum pernah memilih sendiri
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e) => {
      if (!localStorage.getItem('theme')) setTheme(e.matches ? 'dark' : 'light')
    }
    system.addEventListener('change', handleChange)
    return () => system.removeEventListener('change', handleChange)
  }, [])

  function changeTheme(newTheme) {
    localStorage.setItem('theme', newTheme)
    setTheme(newTheme)
  }

  return [theme, changeTheme]
}
