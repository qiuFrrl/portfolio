import { Suspense, lazy, useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Button, Container, Reveal, SectionHeading } from '@/components/ui'
import { PORTAL_MOTION } from '@/constants'
import { LABS_DATA } from '@/data'
import { useBodyScrollLock } from '@/hooks'
import { useSceneStore } from '@/store'

const LabsWorld = lazy(() => import('@/3d-component/3d-world/LabsWorld'))

/**
 * My Labs section with cream arched 3D door transitioning fullscreen into Under Development.
 */
export function LabsSection() {
  const reducedMotion = Boolean(useReducedMotion())
  const phase = useSceneStore((state) => state.labsPhase)
  const setLabsPhase = useSceneStore((state) => state.setLabsPhase)
  const enterLabs = useSceneStore((state) => state.enterLabs)
  const exitLabs = useSceneStore((state) => state.exitLabs)
  useBodyScrollLock(phase !== 'idle')

  useEffect(() => {
    if (phase !== 'entering') return undefined
    const delay = reducedMotion ? 0 : PORTAL_MOTION.enterDelayMs
    const timer = window.setTimeout(() => setLabsPhase('inside'), delay)
    return () => clearTimeout(timer)
  }, [phase, reducedMotion, setLabsPhase])

  useEffect(() => {
    if (phase === 'idle') return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') exitLabs()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [phase, exitLabs])

  const handleEnter = enterLabs

  return (
    <section
      id="labs"
      className="border-t border-white/10 bg-obsidian py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            title={LABS_DATA.title}
            subtitle={LABS_DATA.subtitle}
          />
        </Reveal>

        <Reveal delay={0.08} className="relative">
          {phase === 'entering' && (
            <div className="h-[420px] w-full rounded-[12px] border border-white/10 bg-[#03050c] sm:h-[520px] lg:h-[580px]" />
          )}

          <Suspense
            fallback={
              <div className="h-[420px] w-full rounded-[12px] border border-white/10 bg-[#03050c] sm:h-[520px] lg:h-[580px]" />
            }
          >
            <LabsWorld />
          </Suspense>

          {phase === 'idle' && (
            <div className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-3">
              <p className="text-xs tracking-wide text-silver/75">
                {LABS_DATA.hint}
              </p>
              <Button
                onClick={handleEnter}
                variant="silver"
                className="pointer-events-auto"
              >
                {LABS_DATA.enterLabel}
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            </div>
          )}
        </Reveal>
      </Container>

      {/* Fullscreen white light transition */}
      <AnimatePresence>
        {phase === 'entering' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 0.3 }}
            className="pointer-events-none fixed inset-0 z-[80] bg-white"
          />
        )}
      </AnimatePresence>

      {/* Fullscreen Under Development view */}
      <AnimatePresence>
        {phase === 'inside' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.4 }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-white px-6 text-center text-[#0a0c10]"
          >
            <h3 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              {LABS_DATA.underDevTitle}
            </h3>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#475569] sm:text-base">
              {LABS_DATA.underDevMessage}
            </p>
            <button
              type="button"
              onClick={exitLabs}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0a0c10] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-85"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              {LABS_DATA.returnLabel}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
