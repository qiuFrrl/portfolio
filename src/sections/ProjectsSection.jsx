import { useState } from 'react'
import { Container, Reveal, SectionHeading } from '@/components/ui'
import { ProjectGrid, ProjectModal } from '@/components/project'
import { PROJECTS, PROJECTS_SECTION_DATA } from '@/data'

/**
 * Projects section assembling project marquee and detail modal.
 */
export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null)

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
          <ProjectGrid
            projects={PROJECTS}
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
