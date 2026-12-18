import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDisclosure } from '../../hooks/useDisclosure'
import type { NavigationItem } from '../../types/navigation'
import { Logo } from '../common/Logo'
import { ButtonLink } from '../ui/ButtonLink'

const navigationItems: NavigationItem[] = [
  { label: 'Templates', href: '/templates' },
  { label: 'Projects', href: '/projects' },
  { label: 'Dashboard', href: '/dashboard' },
]

export function Navbar() {
  const menu = useDisclosure()

  return (
    <header className="relative z-50 border-b border-line/70 bg-ivory/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-sm font-medium text-muted transition hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink to="/builder" className="min-h-11 px-5">
            Start Building
          </ButtonLink>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-xl border border-line bg-white text-ink md:hidden"
          onClick={menu.toggle}
          aria-label={menu.isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menu.isOpen}
        >
          {menu.isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menu.isOpen && (
        <div className="border-t border-line bg-white px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={menu.close}
                className="rounded-xl px-4 py-3 text-sm font-medium text-muted hover:bg-ivory hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink to="/builder" className="mt-3">
              Start Building
            </ButtonLink>
          </nav>
        </div>
      )}
    </header>
  )
}
