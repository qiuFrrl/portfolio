import { useMemo, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Container } from '@/components/ui'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { NavLinks } from '@/components/layout/NavLinks'
import { BRAND_NAME, NAV_LINKS } from '@/data'
import { useActiveSection, useScrollPosition } from '@/hooks'
import { cn } from '@/utils'

/**
 * Fixed top navigation bar transitioning from transparent to glassmorphic on scroll.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { isScrolled } = useScrollPosition(32)
  const sectionIds = useMemo(() => NAV_LINKS.map((item) => item.id), [])
  const activeId = useActiveSection(sectionIds)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled || menuOpen
          ? 'border-b border-white/10 bg-elevated/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#hero"
          className="font-heading text-base font-semibold tracking-tight text-primary"
        >
          {BRAND_NAME}
        </a>

        <NavLinks links={NAV_LINKS} activeId={activeId} />

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-primary transition-colors hover:bg-white/5 md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={NAV_LINKS}
      />
    </header>
  )
}
