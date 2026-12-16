import { cn } from '@/utils'

/**
 * Responsive page container with consistent max-width and horizontal gutters.
 */
export function Container({ children, className }) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16',
        className
      )}
    >
      {children}
    </div>
  )
}
