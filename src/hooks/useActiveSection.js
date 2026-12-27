import { useEffect, useState } from 'react'

// Cari section yang sedang dilihat, untuk menandai menu di navbar.
// ids harus array tetap (dibuat di luar komponen).
export default function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    function handleScroll() {
      // Section terakhir yang sudah dilewati, jadi section tanpa menu ikut menu sebelumnya
      // Di paling bawah, pilih menu terakhir walau section-nya terlalu pendek untuk sampai ke atas layar
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = atBottom
        ? ids.at(-1)
        : ids.findLast((id) => window.scrollY > document.getElementById(id).offsetTop - 100)
      if (current) setActiveId(current)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [ids])

  return activeId
}
