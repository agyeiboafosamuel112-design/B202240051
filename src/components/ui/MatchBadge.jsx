export default function MatchBadge({ score, size = 'md' }) {
  const getColor = (s) => {
    if (s >= 95) return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    if (s >= 85) return 'bg-green-50 text-green-700 border-green-200'
    if (s >= 75) return 'bg-yellow-50 text-yellow-700 border-yellow-200'
    return 'bg-gray-50 text-gray-600 border-gray-200'
  }

  const sizeClass = size === 'sm'
    ? 'text-xs px-2 py-0.5'
    : 'text-xs px-2.5 py-1'

  return (
    <span className={`chip border font-semibold ${getColor(score)} ${sizeClass}`}>
      MATCH {score}%
    </span>
  )
}
