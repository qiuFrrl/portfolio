import { cn } from '@/utils'

const BADGE_VARIANTS = {
  default: 'border-white/10 bg-white/[0.04] text-silver',
  navy: 'border-navy-bright/30 bg-navy/35 text-primary',
  muted: 'border-white/10 bg-transparent text-secondary',
}

/**
 * Compact technical label for categories and stack items.
 */
export function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[6px] border px-2.5 py-1 text-xs font-medium tracking-wide',
        BADGE_VARIANTS[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
