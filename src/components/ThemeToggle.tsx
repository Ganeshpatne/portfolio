import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'

// Switches between the dark and light colour sets defined in index.css.
// The choice is remembered, and index.html applies it before the page paints.
export default function ThemeToggle() {
  const [light, setLight] = useState(() => document.documentElement.classList.contains('light'))

  function toggle() {
    const next = !light
    document.documentElement.classList.toggle('light', next)
    try {
      localStorage.setItem('theme', next ? 'light' : 'dark')
    } catch {
      // storage can be blocked (private mode); the switch still works for this visit
    }
    setLight(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
      title={light ? 'Dark mode' : 'Light mode'}
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-line/20 bg-page/80 text-ink shadow-lg backdrop-blur-md transition-colors duration-200 hover:border-line/50 md:bottom-8 md:right-8"
    >
      {light ? <Moon aria-hidden="true" className="h-5 w-5" /> : <Sun aria-hidden="true" className="h-5 w-5" />}
    </button>
  )
}
