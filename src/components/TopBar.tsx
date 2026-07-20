interface Props {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
)

const MessengerIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.7 1.3 5.1 3.4 6.7V22l3.1-1.7c1.1.3 2.3.5 3.5.5 5.5 0 10-4.1 10-9.2S17.5 2 12 2z" />
    <path d="M6.8 13.7l3-3.1 2.3 1.7 2.9-1.9-3 3.1-2.3-1.7-2.9 1.9z" fill="currentColor" stroke="none" />
  </svg>
)

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
)

export function TopBar({ theme, onToggleTheme }: Props) {
  return (
    <header className="sticky top-0 z-10 border-b border-[#dbdbdb] bg-white/90 backdrop-blur-md dark:border-[#262626] dark:bg-black/90">
      <div className="mx-auto flex h-[52px] max-w-[470px] items-center justify-between px-4">
        {/* Logo doubles as the way back to the landing page */}
        <a
          href="/"
          className="bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-2xl font-bold tracking-tight text-transparent"
          style={{ fontFamily: 'Georgia, serif' }}
          aria-label="Back to home"
        >
          dummysocial
        </a>
        <div className="flex items-center gap-4">
          <button onClick={onToggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button aria-label="Activity"><HeartIcon /></button>
          <button aria-label="Messages"><MessengerIcon /></button>
        </div>
      </div>
    </header>
  )
}
