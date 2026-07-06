// A small set of muted tones drawn from the app's own palette family,
// so avatars always feel like part of the same ledger, never random neon.
const PALETTE = ['#3F6D53', '#C9A227', '#B5533C', '#5B7A9D', '#8A6BAE', '#4C8577']

function colorForName(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return PALETTE[Math.abs(hash) % PALETTE.length]
}

function initialsFor(name) {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export default function Avatar({ name, size = 32 }) {
  const bg = colorForName(name || '?')
  return (
    <span
      className="inline-flex items-center justify-center rounded-full text-white font-medium shrink-0"
      style={{
        backgroundColor: bg,
        width: size,
        height: size,
        fontSize: size * 0.38,
      }}
      title={name}
    >
      {initialsFor(name || '?')}
    </span>
  )
}
