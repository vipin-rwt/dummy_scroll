import { useEffect, useRef, useState } from 'react'
import type { Comment } from '../types'
import { Avatar } from './Avatar'

interface Props {
  /** Fake comments already on the post. */
  comments: Comment[]
  /** Comments the user has posted this session (newest first). */
  userComments: Comment[]
  onClose: () => void
  onAdd: (text: string) => void
}

export function CommentSheet({ comments, userComments, onClose, onAdd }: Props) {
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)

  // Lock background scroll while the sheet is open.
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  // Close on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const submit = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
    inputRef.current?.focus()
  }

  const isEmpty = userComments.length === 0 && comments.length === 0

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-[470px] flex-col rounded-t-2xl bg-white text-black dark:bg-black dark:text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative shrink-0 border-b border-[#dbdbdb] pb-3 pt-3 dark:border-[#262626]">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-black/20 dark:bg-white/20" />
          <h2 className="text-center text-sm font-semibold">Comments</h2>
          <button
            className="absolute right-4 top-3 text-[#737373] hover:text-black dark:hover:text-white"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* List */}
        <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {isEmpty && (
            <p className="py-10 text-center text-sm text-[#737373] dark:text-[#a8a8a8]">
              No comments yet.<br />Say anything — it’s all fake, nobody gets hurt. 💚
            </p>
          )}

          {userComments.map((c) => (
            <CommentRow key={c.id} comment={c} mine />
          ))}
          {comments.map((c) => (
            <CommentRow key={c.id} comment={c} />
          ))}
        </div>

        {/* Composer */}
        <div className="shrink-0 border-t border-[#dbdbdb] bg-white px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 dark:border-[#262626] dark:bg-black">
          <div className="flex items-center gap-2">
            <Avatar colors={['#ec4899', '#8b5cf6']} name="You" size={34} />
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              placeholder="Say anything… it won’t hurt anyone 💚"
              className="min-w-0 flex-1 rounded-full bg-black/5 px-4 py-2 text-sm placeholder:text-[#737373] focus:outline-none dark:bg-white/10 dark:placeholder:text-[#a8a8a8]"
              maxLength={500}
            />
            <button
              onClick={submit}
              disabled={!text.trim()}
              className="shrink-0 text-sm font-semibold text-[#0095f6] disabled:opacity-40"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function CommentRow({ comment, mine = false }: { comment: Comment; mine?: boolean }) {
  return (
    <div className="flex gap-3">
      <Avatar colors={comment.author.avatarColors} name={comment.author.name} size={34} />
      <div className="min-w-0 flex-1">
        <div className="text-[13px] leading-snug">
          <span className="font-semibold">{comment.author.handle}</span>
          {mine && (
            <span className="ml-1.5 rounded bg-[#0095f6]/15 px-1.5 py-0.5 text-[10px] font-medium text-[#0095f6]">
              you
            </span>
          )}
        </div>
        <p className="mt-0.5 whitespace-pre-wrap break-words text-sm leading-snug">
          {comment.text}
        </p>
      </div>
    </div>
  )
}
