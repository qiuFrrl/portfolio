import { ArrowUpRight, AtSign, Briefcase, GitBranch, Mail } from 'lucide-react'

const LINK_ICONS = {
  at: AtSign,
  briefcase: Briefcase,
  git: GitBranch,
  mail: Mail,
}

/**
 * Card-less list of compact text links (email + social profiles).
 */
export function ContactLinks({ email, socials }) {
  const items = [
    { id: 'email', label: 'Email', handle: email, href: `mailto:${email}`, icon: 'mail' },
    ...socials,
  ]

  return (
    <ul className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item) => {
        const IconComponent = LINK_ICONS[item.icon] ?? ArrowUpRight
        const isExternal = item.href.startsWith('http')

        return (
          <li key={item.id}>
            <a
              href={item.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="group flex items-center justify-between gap-4 py-4 text-sm transition-colors duration-200 hover:text-primary"
            >
              <span className="inline-flex items-center gap-3 text-secondary transition-colors group-hover:text-primary">
                <IconComponent size={16} className="text-silver" aria-hidden="true" />
                <span className="font-medium text-primary">{item.label}</span>
              </span>

              <span className="inline-flex items-center gap-2 text-secondary transition-colors group-hover:text-primary">
                <span>{item.handle}</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
