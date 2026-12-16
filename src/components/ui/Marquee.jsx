import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMarquee } from '@/hooks'
import { cn } from '@/utils'

const EDGE_FADE_STYLE = {
  maskImage:
    'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
}

const NAV_BTN_CLASS =
  'absolute top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-elevated/90 text-silver backdrop-blur-md transition-colors hover:border-silver/40 hover:bg-surface hover:text-primary'

/**
 * Generic, reusable horizontal marquee with edge fade, drag, and < / > controls.
 */
export function Marquee({ children, speed, className }) {
  const { trackRef, isDragging, stepPrev, stepNext, handlers } =
    useMarquee(speed)

  return (
    <div
      className={cn('relative w-full', className)}
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
    >
      <button
        type="button"
        aria-label="Previous item"
        onClick={stepPrev}
        onPointerDown={(event) => event.stopPropagation()}
        className={cn(NAV_BTN_CLASS, 'left-2 sm:left-3')}
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </button>

      <div
        style={EDGE_FADE_STYLE}
        className={cn(
          'w-full overflow-hidden select-none touch-pan-y',
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        )}
        onPointerDown={handlers.onPointerDown}
        onPointerMove={handlers.onPointerMove}
        onPointerUp={handlers.onPointerUp}
        onPointerCancel={handlers.onPointerCancel}
        onClickCapture={handlers.onClickCapture}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          <div className="flex shrink-0 gap-6 pr-6 lg:gap-8 lg:pr-8">
            {children}
          </div>
          <div
            aria-hidden="true"
            className="flex shrink-0 gap-6 pr-6 lg:gap-8 lg:pr-8"
          >
            {children}
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Next item"
        onClick={stepNext}
        onPointerDown={(event) => event.stopPropagation()}
        className={cn(NAV_BTN_CLASS, 'right-2 sm:right-3')}
      >
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </div>
  )
}
