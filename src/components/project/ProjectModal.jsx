import { useEffect } from 'react'
import { Bot, Globe, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Badge } from '@/components/ui'
import { ProjectSpecs } from '@/components/project/ProjectSpecs'
import { modalContent, modalOverlay } from '@/constants'
import { useBodyScrollLock } from '@/hooks'
import { useSceneStore } from '@/store'

/**
 * Accessible detail modal displaying project specs, tech stack, and links.
 */
export function ProjectModal({ project, onClose }) {
  useBodyScrollLock(Boolean(project))
  const openDroneModal = useSceneStore((state) => state.openDroneModal)
  const closeDroneModal = useSceneStore((state) => state.closeDroneModal)

  useEffect(() => {
    const isDrone = Boolean(project?.name?.toLowerCase().includes('drone'))
    if (isDrone) {
      openDroneModal()
    } else {
      closeDroneModal()
    }
  }, [project, openDroneModal, closeDroneModal])

  useEffect(() => {
    if (!project) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  const isRobotics = project?.category.toLowerCase().includes('robot')
  const PlaceholderIcon = isRobotics ? Bot : Globe

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          variants={modalOverlay}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            variants={modalContent}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[12px] border border-white/15 bg-elevated p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-surface text-secondary transition-colors hover:text-primary"
            >
              <X size={18} />
            </button>

            <div className="mb-6 aspect-[16/9] w-full overflow-hidden rounded-[10px] border border-white/10 bg-obsidian">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(30,58,138,0.24),transparent_72%)]">
                  <PlaceholderIcon size={44} className="text-silver/45" />
                </div>
              )}
            </div>

            <Badge variant="navy">{project.category}</Badge>
            <h3
              id="project-modal-title"
              className="mt-3 font-heading text-2xl font-semibold text-primary sm:text-3xl"
            >
              {project.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
              {project.description}
            </p>

            <ProjectSpecs
              specs={project.specs}
              techStack={project.techStack}
              demoUrl={project.demoUrl}
              githubUrl={project.githubUrl}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
