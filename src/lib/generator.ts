import type { Author, Comment, Post, PostKind } from '../types'

/* ------------------------------------------------------------------ *
 * Procedural content generator.
 *
 * Everything here is fake and generated on the client — no network,
 * no real people, no ads. This is the "decoy feed": endlessly novel,
 * fully harmless content that scratches the scrolling itch.
 * ------------------------------------------------------------------ */

const pick = <T>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)]

const chance = (p: number): boolean => Math.random() < p

const int = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min

let idCounter = 0
const uid = (): string => `${Date.now().toString(36)}-${(idCounter++).toString(36)}`

/* ----------------------------- Vocab ----------------------------- */

const ADJECTIVES = [
  'cosmic', 'silent', 'velvet', 'neon', 'lonely', 'golden', 'wild', 'soft',
  'electric', 'midnight', 'sunny', 'lucky', 'quiet', 'wandering', 'gentle',
  'brave', 'dreamy', 'salty', 'rustic', 'polar', 'crimson', 'hazy',
]

const NOUNS = [
  'otter', 'comet', 'fern', 'pixel', 'harbor', 'maple', 'sparrow', 'echo',
  'ember', 'willow', 'raven', 'delta', 'moss', 'lark', 'onyx', 'birch',
  'cove', 'flint', 'juniper', 'meadow', 'nimbus', 'quartz',
]

const GRADIENTS: readonly [string, string][] = [
  ['#f97316', '#db2777'],
  ['#8b5cf6', '#3b82f6'],
  ['#06b6d4', '#22c55e'],
  ['#ef4444', '#f59e0b'],
  ['#ec4899', '#8b5cf6'],
  ['#14b8a6', '#6366f1'],
  ['#f43f5e', '#f97316'],
  ['#0ea5e9', '#a855f7'],
  ['#84cc16', '#0ea5e9'],
  ['#fb7185', '#fbbf24'],
]

const PHOTO_EMOJI = [
  '🌅', '🏔️', '🌊', '🌸', '🍜', '☕', '🐕', '🐈', '🌮', '🏖️', '🌵', '🍩',
  '🎸', '📸', '🚲', '🏕️', '🌻', '🍕', '🐠', '🦊', '🛶', '🌈', '🪴', '🧁',
  '🎨', '🏙️', '🌙', '🦩', '🍦', '🛼',
]

const PHOTO_CAPTIONS = [
  'no thoughts, just this 🌿',
  'saved this one for later',
  'ok but the light though',
  'weekend reset ✨',
  'little moment, big feeling',
  'found this on my walk',
  'romanticizing the small stuff',
  'proof i touched grass today',
  'the algorithm doesn’t deserve this one',
  'quietly obsessed',
  'this or nothing',
  'bookmark this energy',
  'happy little accident',
  'sunday scaries who?',
  'zero notes, perfect',
]

const TEXT_POSTS = [
  'shower thought: the “i’ll just check for a sec” is always a lie',
  'me: i’ll sleep early tonight. also me at 2am: but what if i scroll a bit more',
  'nobody:\nabsolutely nobody:\nmy thumb: keep going',
  'plot twist: the feed was inside us all along',
  'daily reminder that none of this is real and that’s kind of nice',
  'i have opened this app 14 times today and learned nothing. love that for me',
  'unpopular opinion: doing nothing is a valid hobby',
  'if scrolling burned calories i’d be an olympian',
  'brain: you have things to do. me: yes but consider — one more post',
  'we don’t heal, we refresh',
  'my personality is just recycled captions at this point',
  'started the day with a plan. the plan was this.',
  'genuinely who is posting at this hour (it’s me)',
  'the five stages of grief but every stage is another scroll',
]

const COMMENT_TEXTS = [
  'this is so real',
  'stop i felt that 😭',
  'saving immediately',
  'why is this me',
  'need this on a poster',
  'ok but fr',
  'the accuracy is unmatched',
  'sending to my group chat rn',
  'no because HOW',
  'unwell over this',
  'okay say it louder',
  'i did not need to be attacked today',
]

/* --------------------------- Builders ---------------------------- */

function makeAuthor(): Author {
  const adj = pick(ADJECTIVES)
  const noun = pick(NOUNS)
  const name = `${cap(adj)} ${cap(noun)}`
  const handle = `${adj}${noun}${chance(0.6) ? int(1, 99) : ''}`
  return {
    id: uid(),
    name,
    handle,
    avatarColors: pick(GRADIENTS),
    verified: chance(0.12),
  }
}

function makeComment(): Comment {
  return { id: uid(), author: makeAuthor(), text: pick(COMMENT_TEXTS) }
}

function makePost(): Post {
  const kind: PostKind = chance(0.72) ? 'photo' : 'text'
  const likes = int(3, 48000)
  return {
    id: uid(),
    author: makeAuthor(),
    kind,
    photoColors: pick(GRADIENTS),
    photoEmoji: pick(PHOTO_EMOJI),
    caption: kind === 'photo' ? pick(PHOTO_CAPTIONS) : pick(TEXT_POSTS),
    likes,
    comments: int(0, Math.max(2, Math.floor(likes / 40))),
    shares: int(0, Math.max(1, Math.floor(likes / 200))),
    age: int(1, 1440),
    topComment: chance(0.7) ? makeComment() : null,
  }
}

/** Generate a fresh batch of posts for the infinite feed. */
export function generatePosts(count = 8): Post[] {
  return Array.from({ length: count }, makePost)
}

/** A batch of fake comments to populate a post's comment sheet. */
export function generateComments(count: number): Comment[] {
  return Array.from({ length: count }, makeComment)
}

/** A batch of fake accounts — used for the stories bar. */
export function generateAuthors(count: number): Author[] {
  return Array.from({ length: count }, makeAuthor)
}

/** The one and only "real" account: you. */
export const YOU: Author = {
  id: 'you',
  name: 'You',
  handle: 'you',
  avatarColors: ['#ec4899', '#8b5cf6'],
  verified: false,
}

/** Wrap whatever the user types into a comment from "you". */
export function makeUserComment(text: string): Comment {
  return { id: uid(), author: YOU, text }
}

/* --------------------------- Helpers ----------------------------- */

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1)

export function formatCount(n: number): string {
  if (n < 1000) return String(n)
  if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10000 ? 1 : 0)}k`
  return `${(n / 1_000_000).toFixed(1)}m`
}

export function formatAge(minutes: number): string {
  if (minutes < 60) return `${minutes}m`
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h`
  return `${Math.floor(minutes / 1440)}d`
}
