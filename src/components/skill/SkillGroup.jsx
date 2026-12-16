import { SkillItem } from '@/components/skill/SkillItem'

/**
 * Card-less horizontal row grouping tech stack pills by domain.
 */
export function SkillGroup({ title, items }) {
  return (
    <div className="grid grid-cols-1 gap-4 border-b border-white/10 py-8 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-12 md:items-center md:gap-8">
      <h3 className="font-heading text-sm font-medium tracking-wide text-secondary md:col-span-3">
        {title}
      </h3>
      <ul className="flex flex-wrap gap-3 md:col-span-9">
        {items.map((item) => (
          <SkillItem key={item.name} name={item.name} icon={item.icon} />
        ))}
      </ul>
    </div>
  )
}
