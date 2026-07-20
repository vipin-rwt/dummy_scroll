export interface Author {
  id: string
  name: string
  handle: string
  avatarColors: [string, string]
  verified: boolean
}

export interface Comment {
  id: string
  author: Author
  text: string
}

export type PostKind = 'photo' | 'text'

export interface Post {
  id: string
  author: Author
  kind: PostKind
  /** Gradient stops for the fake "photo". */
  photoColors: [string, string]
  /** Big emoji "subject" of the photo. */
  photoEmoji: string
  caption: string
  likes: number
  comments: number
  shares: number
  /** Minutes ago. */
  age: number
  topComment: Comment | null
}
