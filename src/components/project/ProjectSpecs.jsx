import { ExternalLink, GitBranch } from 'lucide-react'
import { Badge, Button } from '@/components/ui'

/**
 * Technical specifications, tech stack, and external links inside ProjectModal.
 */
export function ProjectSpecs({ specs, techStack, demoUrl, githubUrl }) {
  return (
    <div className="mt-6 space-y-6">
      {specs?.length > 0 && (
        <dl className="grid grid-cols-1 gap-3 rounded-[10px] border border-white/10 bg-obsidian/60 p-4 sm:grid-cols-3">
          {specs.map((spec) => (
            <div key={spec.label}>
              <dt className="text-xs text-secondary">{spec.label}</dt>
              <dd className="mt-1 text-sm font-medium text-primary">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div>
        <h4 className="text-xs font-medium text-secondary">Tech Stack</h4>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
        {demoUrl && (
          <Button
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="silver"
          >
            Live Demo
            <ExternalLink size={15} />
          </Button>
        )}
        {githubUrl && (
          <Button
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
          >
            <GitBranch size={15} />
            GitHub Repository
          </Button>
        )}
      </div>
    </div>
  )
}
