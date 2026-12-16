import { Container, Reveal, SectionHeading } from '@/components/ui'
import { ProfileAvatar, ProfileBio } from '@/components/profile'
import { PROFILE_DATA } from '@/data'

/**
 * Profile section assembling heading, engineer bio, and circular avatar slot.
 */
export function ProfileSection() {
  return (
    <section
      id="profile"
      className="border-t border-white/10 bg-base py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            title={PROFILE_DATA.title}
            subtitle={PROFILE_DATA.subtitle}
          />
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.08} className="lg:col-span-8">
            <ProfileBio
              name={PROFILE_DATA.name}
              role={PROFILE_DATA.role}
              location={PROFILE_DATA.location}
              bio={PROFILE_DATA.bio}
            />
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-4">
            <ProfileAvatar
              avatarUrl={PROFILE_DATA.avatarUrl}
              avatarAlt={PROFILE_DATA.avatarAlt}
            />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
