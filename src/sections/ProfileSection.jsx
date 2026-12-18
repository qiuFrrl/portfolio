import { Container, Reveal, SectionHeading } from '@/components/ui'
import { ProfileAvatar, ProfileBio } from '@/components/profile'
import { PROFILE_DATA } from '@/data'

/**
 * Profile section with top-right circular avatar and engineer bio.
 */
export function ProfileSection() {
  return (
    <section
      id="profile"
      className="border-t border-white/10 bg-obsidian py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col-reverse items-start justify-between gap-8 sm:flex-row">
            <SectionHeading
              title={PROFILE_DATA.title}
              subtitle={PROFILE_DATA.subtitle}
              className="mb-8 md:mb-12"
            />
            <ProfileAvatar
              avatarUrl={PROFILE_DATA.avatarUrl}
              avatarAlt={PROFILE_DATA.avatarAlt}
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ProfileBio
            name={PROFILE_DATA.name}
            role={PROFILE_DATA.role}
            location={PROFILE_DATA.location}
            bio={PROFILE_DATA.bio}
          />
        </Reveal>
      </Container>
    </section>
  )
}
