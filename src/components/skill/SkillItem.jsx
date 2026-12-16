import {
  Braces,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Terminal,
  Wrench,
} from 'lucide-react'

const TECH_ICONS = {
  braces: Braces,
  code: Code2,
  cpu: Cpu,
  database: Database,
  git: GitBranch,
  layers: Layers,
  terminal: Terminal,
  wrench: Wrench,
}

/**
 * Compact pill displaying a technology icon and label without heavy card chrome.
 */
export function SkillItem({ name, icon }) {
  const IconComponent = TECH_ICONS[icon] ?? Code2

  return (
    <li className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-elevated px-4 py-2 text-sm font-medium text-primary transition-colors duration-200 hover:border-silver/30 hover:bg-surface">
      <IconComponent size={15} className="text-silver" aria-hidden="true" />
      <span>{name}</span>
    </li>
  )
}
