import { memo, useMemo, useState } from 'react'
import type { Comment, Post } from '../types'
import {
  formatAge,
  formatCount,
  generateComments,
  makeUserComment,
} from '../lib/generator'
import { Avatar } from './Avatar'
import { CommentSheet } from './CommentSheet'

const IG_RING =
  'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)'

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={filled ? '#ed4956' : 'none'} stroke={filled ? '#ed4956' : 'currentColor'} strokeWidth="2">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
)

const CommentIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 0 1-.9-3.8 8.38 8.38 0 0 1 8.5-8.5 8.5 8.5 0 0 1 8.5 8.5z" />
  </svg>
)

const ShareIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
)

function PostCardBase({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [myComments, setMyComments] = useState<Comment[]>([])
  const likeCount = post.likes + (liked ? 1 : 0)

  // Fake comments are generated once per post (a realistic sample of the total).
  const fakeComments = useMemo(
    () => generateComments(Math.min(post.comments, 14)),
    [post.comments],
  )
  const totalComments = post.comments + myComments.length

  const addComment = (text: string) =>
    setMyComments((prev) => [makeUserComment(text), ...prev])

  const secondary = 'text-[#737373] dark:text-[#a8a8a8]'

  return (
    <article className="border-b border-[#efefef] pb-3 dark:border-[#262626]">
      {/* Header */}
      <header className="flex items-center gap-2.5 px-4 py-2.5">
        <div className="rounded-full p-[2px]" style={{ background: IG_RING }}>
          <div className="rounded-full border-2 border-white dark:border-black">
            <Avatar colors={post.author.avatarColors} name={post.author.name} size={32} />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1">
          <span className="truncate text-sm font-semibold">{post.author.handle}</span>
          {post.author.verified && (
            <svg viewBox="0 0 24 24" width="13" height="13" fill="#3b82f6" className="shrink-0">
              <path d="M12 2l2.4 1.8 3-.2 1 2.8 2.6 1.5-.9 2.9.9 2.9-2.6 1.5-1 2.8-3-.2L12 22l-2.4-1.9-3 .2-1-2.8L3 16.2l.9-2.9L3 10.4l2.6-1.5 1-2.8 3 .2L12 2z" />
              <path d="M10.5 14.6l-2-2 1.1-1.1.9.9 3-3 1.1 1.1-4.1 4.1z" fill="#fff" />
            </svg>
          )}
          <span className={`text-sm ${secondary}`}>· {formatAge(post.age)}</span>
        </div>
        <button className="text-lg" aria-label="More">···</button>
      </header>

      {/* Media */}
      {post.kind === 'photo' ? (
        <div
          className="flex aspect-square w-full select-none items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${post.photoColors[0]}, ${post.photoColors[1]})` }}
          onDoubleClick={() => setLiked(true)}
        >
          <span style={{ fontSize: '5.5rem' }}>{post.photoEmoji}</span>
        </div>
      ) : (
        <div className="px-4 pb-1">
          <p className="whitespace-pre-line text-[15px] leading-relaxed">{post.caption}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-4 px-4 pt-2.5">
        <button className="transition-transform active:scale-90" onClick={() => setLiked((v) => !v)} aria-label="Like">
          <HeartIcon filled={liked} />
        </button>
        <button className="transition-transform active:scale-90" onClick={() => setShowComments(true)} aria-label="Comment">
          <CommentIcon />
        </button>
        <button className="transition-transform active:scale-90" aria-label="Share">
          <ShareIcon />
        </button>
        <button
          className="ml-auto transition-transform active:scale-90"
          onClick={() => setSaved((v) => !v)}
          aria-label="Save"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>

      {/* Meta */}
      <div className="px-4 pt-2">
        <div className="text-sm font-semibold">{formatCount(likeCount)} likes</div>
        {post.kind === 'photo' && (
          <p className="mt-1 text-sm leading-snug">
            <span className="font-semibold">{post.author.handle}</span>{' '}
            <span>{post.caption}</span>
          </p>
        )}
        <button className={`mt-1 block text-sm ${secondary}`} onClick={() => setShowComments(true)}>
          {totalComments > 0
            ? `View all ${formatCount(totalComments)} comments`
            : 'Add a comment…'}
        </button>
        {post.topComment && (
          <p className="mt-1 text-sm leading-snug">
            <span className="font-semibold">{post.topComment.author.handle}</span>{' '}
            <span>{post.topComment.text}</span>
          </p>
        )}
      </div>

      {showComments && (
        <CommentSheet
          comments={fakeComments}
          userComments={myComments}
          onClose={() => setShowComments(false)}
          onAdd={addComment}
        />
      )}
    </article>
  )
}

export const PostCard = memo(PostCardBase)
