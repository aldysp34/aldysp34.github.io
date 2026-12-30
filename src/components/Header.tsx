import { useState } from 'react'
import { profile } from '../data/profile'
import { useActiveSection } from '../useActiveSection'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

const sectionIds = links.map(({ href }) => href.slice(1))

export function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  return (
    <header
      className="sticky top-0 z-10 border-b border-line bg-ground/90 backdrop-blur"
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <div className="shell flex flex-wrap items-center justify-between py-2.5">
        <a href="#main" className="flex min-h-11 max-w-[calc(100%-5.5rem)] items-center gap-3 leading-tight font-semibold md:max-w-none">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={28} height={28} />
          {profile.name}
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
          className="js-only min-h-11 rounded-lg border border-line px-4 text-sm font-medium md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? 'block' : 'hidden'} w-full pt-2 md:block md:w-auto md:pt-0`}
        >
          <ul className="md:flex md:gap-6">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={href === `#${active}` ? 'true' : undefined}
                  className="flex min-h-11 items-center text-muted transition-colors hover:text-ink aria-[current]:text-accent md:text-sm"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div aria-hidden="true" className="scroll-progress" />
    </header>
  )
}
