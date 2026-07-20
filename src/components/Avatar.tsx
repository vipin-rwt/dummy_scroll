interface Props {
  colors: [string, string]
  name: string
  size?: number
}

/** A gradient avatar with the author's initials — no external images. */
export function Avatar({ colors, name, size = 40 }: Props) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
      }}
    >
      {initials}
    </div>
  )
}
