import { Marquee } from '@/components/ui'
import { ProjectCard } from '@/components/project/ProjectCard'

function buildLoopItems(projects) {
  if (projects.length === 1) return [projects[0], projects[0], projects[0]]
  if (projects.length === 2) return [...projects, ...projects]
  return projects
}

/**
 * Horizontal infinite marquee rendering the filtered projects array.
 */
export function ProjectGrid({ projects, onSelectProject }) {
  if (!projects.length) {
    return (
      <p className="rounded-[12px] border border-white/10 bg-elevated p-8 text-center text-sm text-secondary">
        No projects found in this category.
      </p>
    )
  }

  const loopItems = buildLoopItems(projects)

  return (
    <Marquee>
      {loopItems.map((project, index) => (
        <ProjectCard
          key={`${project.id}-${index}`}
          project={project}
          onSelect={onSelectProject}
        />
      ))}
    </Marquee>
  )
}
