import { cn } from '@/utils'

/**
 * Desktop navigation links with active section highlight.
 */
export function NavLinks({ links, activeId }) {
  return (
    <ul className="hidden items-center gap-8 md:flex">
      {links.map((link) => {
        const isActive = activeId === link.id
        return (
          <li key={link.id}>
            <a
              href={link.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'relative py-2 text-sm font-medium transition-colors duration-200',
                isActive
                  ? 'text-primary'
                  : 'text-secondary hover:text-primary'
              )}
            >
              {link.label}
              {isActive && (
                <span className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-navy-bright" />
              )}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
