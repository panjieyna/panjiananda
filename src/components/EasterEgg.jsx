import { useEffect, useRef, useState } from 'react'
import useKeyDown from '../hooks/useKeyDown'

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
].join()
const KONAMI_LENGTH = 10
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']

function createConfetti() {
  return Array.from({ length: 50 }, (_, id) => ({
    id,
    style: {
      left: `${Math.random() * 100}%`,
      background: COLORS[Math.floor(Math.random() * COLORS.length)],
      animationDuration: `${2 + Math.random() * 2}s`,
    },
  }))
}

// Konami Code: atas atas bawah bawah kiri kanan kiri kanan B A
export default function EasterEgg({ onFound }) {
  const lastKeys = useRef([])
  const [confetti, setConfetti] = useState([])

  useKeyDown((e) => {
    lastKeys.current = [...lastKeys.current, e.key].slice(-KONAMI_LENGTH)
    if (lastKeys.current.join() === KONAMI_CODE) {
      setConfetti(createConfetti())
      onFound()
    }
  })

  useEffect(() => {
    if (confetti.length === 0) return
    document.body.classList.add('party')
    const stopParty = setTimeout(() => document.body.classList.remove('party'), 3000)
    const clearConfetti = setTimeout(() => setConfetti([]), 4000)
    return () => {
      clearTimeout(stopParty)
      clearTimeout(clearConfetti)
      document.body.classList.remove('party')
    }
  }, [confetti])

  return confetti.map(({ id, style }) => <div key={id} className="confetti" style={style} />)
}
