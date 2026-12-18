import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

type ButtonLinkProps = {
  to: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className,
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        'inline-flex min-h-12 items-center justify-center rounded-2xl px-5 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 focus-visible:ring-offset-2',
        variant === 'primary'
          ? 'bg-lavender-500 text-white shadow-[0_8px_24px_rgba(139,120,219,0.25)] hover:-translate-y-0.5 hover:bg-lavender-600'
          : 'border border-line bg-white text-ink shadow-sm hover:-translate-y-0.5 hover:border-lavender-500/40 hover:text-lavender-600',
        className,
      )}
    >
      {children}
    </Link>
  )
}
