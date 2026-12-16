import { cn } from '@/utils'

/**
 * Consistent section title and optional description header.
 */
export function SectionHeading({
  title,
  subtitle,
  align = 'left',
  className,
}) {
  return (
    <header
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 max-w-[60ch] text-base leading-relaxed text-secondary sm:text-lg',
            align === 'center' && 'mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}
    </header>
  )
}
