import { MapPin, Terminal } from 'lucide-react'

/**
 * Renders engineer name, role/location metadata, and bio paragraphs.
 */
export function ProfileBio({ name, role, location, bio }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
          {name}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-secondary">
          <span className="inline-flex items-center gap-2 text-silver">
            <Terminal
              size={15}
              className="text-navy-bright"
              aria-hidden="true"
            />
            {role}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} aria-hidden="true" />
            {location}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {bio.map((paragraph, index) => (
          <p
            key={index}
            className="max-w-[65ch] text-base leading-relaxed text-secondary"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  )
}
