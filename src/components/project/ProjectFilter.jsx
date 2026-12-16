import { cn } from '@/utils'

/**
 * Category filter pills derived dynamically from the projects list.
 */
export function ProjectFilter({ categories, activeCategory, onSelect }) {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="mb-10 flex flex-wrap items-center gap-2.5"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(category)}
            className={cn(
              'cursor-pointer rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200 sm:text-sm',
              isActive
                ? 'border-navy-bright/50 bg-navy text-primary'
                : 'border-white/10 bg-elevated text-secondary hover:border-silver/30 hover:text-primary'
            )}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
