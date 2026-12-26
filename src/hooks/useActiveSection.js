import { useEffect, useState } from 'react'

// Cari section yang sedang dilihat, untuk menandai menu di navbar.
// ids harus array tetap (dibuat di luar komponen).
export default function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    function handleScroll() {
      const current = ids.findLast((id) => {
        const section = document.getElementById(id)
        const top = section.offsetTop - 100
        return window.scrollY > top && window.scrollY <= top + section.offsetHeight
      })
      if (current) setActiveId(current)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [ids])

  return activeId
}
