import { cn } from '@/utils'

const VARIANT_CLASSES = {
  primary:
    'bg-navy text-primary hover:bg-navy-bright border border-white/10',
  silver:
    'bg-silver text-obsidian hover:bg-white border border-transparent',
  ghost:
    'bg-transparent text-primary border border-white/15 hover:border-silver/40 hover:bg-white/5',
}

/**
 * Reusable action button or anchor link with precision industrial styling.
 */
export function Button({
  children,
  variant = 'primary',
  href,
  className,
  ...props
}) {
  const classes = cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200',
    VARIANT_CLASSES[variant],
    className
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
