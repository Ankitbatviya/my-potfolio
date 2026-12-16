
import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom'

import NavBar from './components/NavBar.jsx'

import HomePage from './PAGES/homePage'
import AboutPage from './PAGES/AboutPage'
import Projects from './PAGES/Projects'
import Contact from './PAGES/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }, [pathname])

  return null
}

function Portfolio() {
  const [isDark, setIsDark] = useState(() => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const themePreference = window.matchMedia('(prefers-color-scheme: dark)')
    const applyPreference = () => {
      setIsDark(themePreference.matches)
      document.documentElement.classList.toggle('dark', themePreference.matches)
    }

    applyPreference()
    themePreference.addEventListener('change', applyPreference)

    return () => themePreference.removeEventListener('change', applyPreference)
  }, [])

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-gray-950 transition-colors duration-300 dark:bg-[#101010] dark:text-white">
      <ScrollToTop />

      <NavBar isDark={isDark} />

      <main className="min-h-[calc(100vh-6rem)] pb-28 lg:pb-12">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Portfolio />
    </BrowserRouter>
  )
}

export default App
