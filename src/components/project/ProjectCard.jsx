import { ArrowUpRight, Bot, Globe } from 'lucide-react'
import { Badge } from '@/components/ui'

/**
 * Hardware-minimalist project card opening detail modal on click.
 */
export function ProjectCard({ project, onSelect }) {
  const isRobotics = project.category.toLowerCase().includes('robot')
  const PlaceholderIcon = isRobotics ? Bot : Globe
  const visibleStack = project.techStack.slice(0, 3)
  const extraCount = project.techStack.length - visibleStack.length

  return (
    <article className="group flex w-[300px] shrink-0 flex-col overflow-hidden rounded-[12px] border border-white/10 bg-elevated transition-colors duration-200 hover:border-silver/30 hover:bg-surface sm:w-[360px] lg:w-[390px]">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="flex h-full w-full cursor-pointer flex-col text-left"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-obsidian">
          {project.image ? (
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(30,58,138,0.22),transparent_72%)]">
              <PlaceholderIcon
                size={36}
                className="text-silver/45 transition-colors duration-300 group-hover:text-silver/75"
                aria-hidden="true"
              />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <Badge variant="navy">{project.category}</Badge>
              <ArrowUpRight
                size={16}
                className="text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-4 font-heading text-xl font-medium text-primary">
              {project.name}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-secondary">
              {project.summary}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/5 pt-4">
            {visibleStack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            {extraCount > 0 && <Badge variant="muted">+{extraCount}</Badge>}
          </div>
        </div>
      </button>
    </article>
  )
}
