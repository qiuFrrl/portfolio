import { Container } from '@/components/ui'
import { BRAND_NAME, FOOTER_DATA, NAV_LINKS } from '@/data'

/**
 * Minimalist dark footer with brand wordmark and quick section links.
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-obsidian py-12">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-sm font-semibold text-primary">
            {BRAND_NAME}
          </p>
          <p className="mt-1 text-xs text-secondary">{FOOTER_DATA.note}</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="text-xs text-secondary transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-secondary">
          &copy; {currentYear} {BRAND_NAME}. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}
