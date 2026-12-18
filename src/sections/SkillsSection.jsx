import { Container, Reveal, SectionHeading } from '@/components/ui'
import { SkillGroup } from '@/components/skill'
import { SKILL_GROUPS, SKILLS_SECTION_DATA } from '@/data'

/**
 * Tech Stack section assembling card-less domain rows.
 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-white/10 bg-obsidian py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            title={SKILLS_SECTION_DATA.title}
            subtitle={SKILLS_SECTION_DATA.subtitle}
          />
        </Reveal>

        <Reveal delay={0.08}>
          {SKILL_GROUPS.map((group) => (
            <SkillGroup
              key={group.id}
              title={group.title}
              items={group.items}
            />
          ))}
        </Reveal>
      </Container>
    </section>
  )
}
