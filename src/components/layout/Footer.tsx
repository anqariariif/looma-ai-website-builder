import { Link } from 'react-router-dom'
import { Logo } from '../common/Logo'

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <Logo />
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
          <Link to="/templates" className="hover:text-ink">
            Templates
          </Link>
          <Link to="/projects" className="hover:text-ink">
            Projects
          </Link>
          <Link to="/settings" className="hover:text-ink">
            Settings
          </Link>
        </div>
        <p className="text-sm text-muted">
          © 2026 LOOMA. Thoughtfully built for ideas.
        </p>
      </div>
    </footer>
  )
}
