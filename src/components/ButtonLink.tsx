import type { ReactNode } from 'react'

interface ButtonLinkProps {
  href: string
  variant?: 'primary' | 'secondary'
  children: ReactNode
}

const variants = {
  primary: 'bg-accent text-ground hover:bg-ink',
  secondary: 'border border-line hover:border-muted hover:bg-surface',
}

export function ButtonLink({ href, variant = 'primary', children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center rounded-lg px-5 font-medium transition-colors ${variants[variant]}`}
    >
      {children}
    </a>
  )
}
