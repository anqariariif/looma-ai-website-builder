import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

type LogoProps = {
  compact?: boolean
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 focus-visible:ring-offset-2"
      aria-label="LOOMA home"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-lavender-500 text-white shadow-sm">
        <Sparkles size={18} strokeWidth={2.2} aria-hidden="true" />
      </span>
      {!compact && (
        <span className="text-xl font-semibold tracking-[-0.03em] text-ink">
          LOOMA
        </span>
      )}
    </Link>
  )
}
