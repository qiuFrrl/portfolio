import { Suspense, lazy } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Button, Container } from '@/components/ui'
import { fadeUp, staggerContainer } from '@/constants'
import { HERO_DATA } from '@/data'

const HeroDrone = lazy(() => import('@/3d-component/drone/HeroDrone'))

/**
 * Fullscreen DJI-inspired hero section with obsidian atmosphere and smooth scroll cue.
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-obsidian pt-16"
    >
      {HERO_DATA.imageUrl ? (
        <img
          src={HERO_DATA.imageUrl}
          alt={HERO_DATA.imageAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,rgba(30,58,138,0.28),transparent_70%)]"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-base/40 via-transparent to-base"
      />

      <Suspense fallback={null}>
        <HeroDrone />
      </Suspense>

      <Container className="relative z-10 py-20 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : 'hidden'}
          animate="visible"
          variants={staggerContainer}
          className="mx-auto max-w-4xl"
        >
          <motion.h1
            variants={fadeUp}
            className="font-heading text-4xl font-semibold tracking-[-0.03em] text-primary sm:text-6xl lg:text-[4.75rem] lg:leading-[1.05]"
          >
            {HERO_DATA.headline}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-[58ch] text-base leading-relaxed text-secondary sm:text-lg"
          >
            {HERO_DATA.subheadline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Button href={HERO_DATA.primaryCta.href} variant="silver">
              {HERO_DATA.primaryCta.label}
              <ArrowRight size={16} />
            </Button>
            <Button href={HERO_DATA.secondaryCta.href} variant="ghost">
              {HERO_DATA.secondaryCta.label}
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      <a
        href="#profile"
        aria-label={HERO_DATA.scrollLabel}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-secondary transition-colors hover:text-primary"
      >
        <span>{HERO_DATA.scrollLabel}</span>
        <ChevronDown size={16} className="animate-bounce" />
      </a>
    </section>
  )
}
