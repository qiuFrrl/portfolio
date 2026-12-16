import { useMemo, useState } from 'react'
import { Container, Reveal, SectionHeading } from '@/components/ui'
import { ProjectFilter, ProjectGrid, ProjectModal } from '@/components/project'
import { PROJECTS, PROJECTS_SECTION_DATA } from '@/data'
import { filterProjectsByCategory, getProjectCategories } from '@/utils'

/**
 * Projects section assembling category filter, project grid, and detail modal.
 */
export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const categories = useMemo(() => getProjectCategories(PROJECTS), [])
  const filteredProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS, activeCategory),
    [activeCategory]
  )

  return (
    <section
      id="projects"
      className="border-t border-white/10 bg-elevated/40 py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            title={PROJECTS_SECTION_DATA.title}
            subtitle={PROJECTS_SECTION_DATA.subtitle}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <ProjectFilter
            categories={categories}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />
          <ProjectGrid
            projects={filteredProjects}
            onSelectProject={setSelectedProject}
          />
        </Reveal>
      </Container>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
