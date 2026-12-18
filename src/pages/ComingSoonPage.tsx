import { ArrowLeft, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

type ComingSoonPageProps = {
  title: string
  description: string
  notFound?: boolean
}

export function ComingSoonPage({
  title,
  description,
  notFound = false,
}: ComingSoonPageProps) {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-line bg-white p-8 text-center shadow-card sm:p-12">
        <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-lavender-50 text-lavender-600">
          <Sparkles size={24} aria-hidden="true" />
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-lavender-600">
          {notFound ? '404' : 'Phase 1 foundation'}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-ink">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-lg leading-7 text-muted">
          {description}
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-lavender-600 hover:text-lavender-500"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to LOOMA
        </Link>
      </div>
    </section>
  )
}
