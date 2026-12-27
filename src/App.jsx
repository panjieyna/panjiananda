import { useState } from 'react'
import Contact from './components/Contact'
import CV from './components/CV'
import EasterEgg from './components/EasterEgg'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Sidebar from './components/Sidebar'
import TechStack from './components/TechStack'
import useKeyDown from './hooks/useKeyDown'
import useTheme from './hooks/useTheme'

export default function App() {
  const [theme, changeTheme] = useTheme()
  const [toast, setToast] = useState(null)

  // id baru membuat animasi toast diputar ulang setiap ada pesan baru
  function showToast(message) {
    setToast({ id: Date.now(), message })
  }

  function toggleTheme() {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    changeTheme(newTheme)
    showToast(`Switched to ${newTheme === 'dark' ? '🌙 Dark' : '☀️ Light'} mode`)
  }

  // Pintasan ganti tema: Ctrl/Cmd + Shift + L
  useKeyDown((e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'L') {
      e.preventDefault()
      toggleTheme()
    }
  })

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <div className="main-container">
        <Sidebar />
        <main className="content">
          <Home />
          <Experience />
          <Projects />
          <TechStack />
          <CV />
          <Contact />
        </main>
        <Footer />
      </div>

      <EasterEgg onFound={() => showToast('🎉 You found the secret! 🎉')} />
      {toast && (
        <div
          key={toast.id}
          className="toast"
          role="status"
          onAnimationEnd={(e) => {
            if (e.animationName === 'slideOutRight') setToast(null)
          }}
        >
          {toast.message}
        </div>
      )}
    </>
  )
}
