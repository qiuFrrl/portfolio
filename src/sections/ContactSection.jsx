import { MapPin } from 'lucide-react'
import { Container, Reveal, SectionHeading } from '@/components/ui'
import { ContactLinks } from '@/components/contact'
import { CONTACT_DATA } from '@/data'

/**
 * Contact section assembling heading, availability note, and plain text links.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-elevated/40 py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            title={CONTACT_DATA.title}
            subtitle={CONTACT_DATA.subtitle}
          />
        </Reveal>

        <Reveal delay={0.08} className="max-w-2xl space-y-6">
          <div className="flex flex-wrap items-center gap-4 text-xs text-secondary">
            <span className="inline-flex items-center gap-2 text-silver">
              <span className="h-2 w-2 rounded-full bg-navy-bright" />
              {CONTACT_DATA.availability}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} aria-hidden="true" />
              {CONTACT_DATA.location}
            </span>
          </div>

          <ContactLinks
            email={CONTACT_DATA.email}
            socials={CONTACT_DATA.socials}
          />
        </Reveal>
      </Container>
    </section>
  )
}
