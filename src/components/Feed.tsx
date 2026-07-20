import { useCallback, useEffect, useRef, useState } from 'react'
import type { Post } from '../types'
import { generatePosts } from '../lib/generator'
import { PostCard } from './PostCard'

export function Feed() {
  const [posts, setPosts] = useState<Post[]>(() => generatePosts(8))
  const sentinelRef = useRef<HTMLDivElement | null>(null)
  const loadingRef = useRef(false)

  const loadMore = useCallback(() => {
    if (loadingRef.current) return
    loadingRef.current = true
    // Tiny delay so the loader is perceptible — feels like a real feed fetching.
    setTimeout(() => {
      setPosts((prev) => [...prev, ...generatePosts(6)])
      loadingRef.current = false
    }, 350)
  }, [])

  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore()
      },
      { rootMargin: '600px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [loadMore])

  return (
    <main className="mx-auto max-w-[470px]">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      <div ref={sentinelRef} className="flex items-center justify-center py-8">
        <div className="flex gap-1.5">
          <Dot delay="0ms" />
          <Dot delay="150ms" />
          <Dot delay="300ms" />
        </div>
      </div>
    </main>
  )
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="h-2 w-2 animate-bounce rounded-full bg-black/30 dark:bg-white/40"
      style={{ animationDelay: delay }}
    />
  )
}
