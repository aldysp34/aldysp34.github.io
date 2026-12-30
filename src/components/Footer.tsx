import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap justify-between gap-x-6 gap-y-2 py-8 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#main" className="transition-colors hover:text-ink">
          Back to top
        </a>
      </div>
    </footer>
  )
}
