import { useEffect, useState } from 'react'
import { BottomNav } from './components/BottomNav'
import { Feed } from './components/Feed'
import { StoriesBar } from './components/StoriesBar'
import { TopBar } from './components/TopBar'

type Theme = 'light' | 'dark'

export default function App() {
  const [theme, setTheme] = useState<Theme>('dark')

  // Restore the saved theme (falling back to the OS preference) on first load.
  useEffect(() => {
    const saved = localStorage.getItem('ds-theme') as Theme | null
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved)
    } else if (window.matchMedia?.('(prefers-color-scheme: light)').matches) {
      setTheme('light')
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('ds-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <div
      className={`${theme === 'dark' ? 'dark' : ''} min-h-screen bg-white pb-20 text-black dark:bg-black dark:text-white`}
    >
      <TopBar theme={theme} onToggleTheme={toggleTheme} />
      <StoriesBar />
      <Feed />
      <BottomNav />
    </div>
  )
}
