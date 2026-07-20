import { useMemo } from 'react'
import { generateAuthors } from '../lib/generator'
import { Avatar } from './Avatar'

const IG_RING =
  'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)'

export function StoriesBar() {
  const stories = useMemo(() => generateAuthors(14), [])

  return (
    <div className="border-b border-[#dbdbdb] dark:border-[#262626]">
      <div className="no-scrollbar mx-auto flex max-w-[470px] gap-4 overflow-x-auto px-4 py-3">
        {/* Your story */}
        <button className="flex w-[66px] shrink-0 flex-col items-center gap-1">
          <div className="relative">
            <Avatar colors={['#ec4899', '#8b5cf6']} name="You" size={62} />
            <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#0095f6] text-sm leading-none text-white dark:border-black">
              +
            </span>
          </div>
          <span className="w-full truncate text-center text-[11px]">Your story</span>
        </button>

        {/* Everyone else */}
        {stories.map((a) => (
          <button key={a.id} className="flex w-[66px] shrink-0 flex-col items-center gap-1">
            <div className="rounded-full p-[2.5px]" style={{ background: IG_RING }}>
              <div className="rounded-full border-2 border-white dark:border-black">
                <Avatar colors={a.avatarColors} name={a.name} size={58} />
              </div>
            </div>
            <span className="w-full truncate text-center text-[11px]">{a.handle}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
