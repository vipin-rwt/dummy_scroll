import { Avatar } from './Avatar'

const size = 24
const s = { width: size, height: size }

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" {...s} fill="currentColor">
    <path d="M12 3l9 8h-2.5v9h-5v-6h-3v6h-5v-9H3l9-8z" />
  </svg>
)

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" {...s} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.5" y2="16.5" />
  </svg>
)

const CreateIcon = () => (
  <svg viewBox="0 0 24 24" {...s} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
)

const ReelsIcon = () => (
  <svg viewBox="0 0 24 24" {...s} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <line x1="3" y1="8.5" x2="21" y2="8.5" />
    <line x1="8" y1="3" x2="10.5" y2="8.5" />
    <line x1="14" y1="3" x2="16.5" y2="8.5" />
    <path d="M10.5 12v4l3.5-2z" fill="currentColor" />
  </svg>
)

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-[#dbdbdb] bg-white/95 backdrop-blur-md dark:border-[#262626] dark:bg-black/95">
      <div className="mx-auto flex max-w-[470px] items-center justify-around px-4 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2.5">
        <button aria-label="Home"><HomeIcon /></button>
        <button aria-label="Search"><SearchIcon /></button>
        <button aria-label="Create"><CreateIcon /></button>
        <a href="/drift" aria-label="Reels — The Drift"><ReelsIcon /></a>
        <button aria-label="Profile" className="rounded-full ring-1 ring-black/30 dark:ring-white/40">
          <Avatar colors={['#ec4899', '#8b5cf6']} name="You" size={24} />
        </button>
      </div>
    </nav>
  )
}
