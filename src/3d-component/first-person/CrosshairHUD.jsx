import { ArrowLeft, X } from 'lucide-react'
import { LABS_DATA } from '@/data'
import { useSceneStore } from '@/store'

/**
 * First-person HUD: top bar, center crosshair dot, interact prompt, and station panel.
 */
export function CrosshairHUD({ isTouch, onExit }) {
  const isPointerLocked = useSceneStore((s) => s.isPointerLocked)
  const headBobEnabled = useSceneStore((s) => s.headBobEnabled)
  const focusedStation = useSceneStore((s) => s.focusedStation)
  const activeStation = useSceneStore((s) => s.activeStation)
  const toggleHeadBob = useSceneStore((s) => s.toggleHeadBob)
  const closeStation = useSceneStore((s) => s.closeStation)

  return (
    <>
      {/* Top minimal HUD bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div>
          <h3 className="font-heading text-base font-semibold text-[#0f172a] sm:text-xl">
            {LABS_DATA.roomTitle}
          </h3>
          {!isTouch && (
            <p className="mt-0.5 hidden text-xs text-[#64748b] sm:block">
              {LABS_DATA.desktopHint}
            </p>
          )}
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={toggleHeadBob}
            className="cursor-pointer rounded-full border border-slate-200 bg-white/90 px-3.5 py-2 text-xs font-medium text-[#0f172a] shadow-sm backdrop-blur-md transition-colors hover:bg-slate-100"
          >
            {headBobEnabled ? LABS_DATA.headBobOn : LABS_DATA.headBobOff}
          </button>

          <button
            type="button"
            onClick={onExit}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs font-medium text-[#0f172a] shadow-sm backdrop-blur-md transition-colors hover:bg-slate-100 sm:text-sm"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span className="hidden sm:inline">{LABS_DATA.returnLabel}</span>
          </button>
        </div>
      </div>

      {/* Tiny center crosshair dot */}
      {!activeStation && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className={`rounded-full transition-all duration-150 ${
              focusedStation
                ? 'h-3 w-3 border-2 border-[#1e3a8a] bg-white/80'
                : 'h-1.5 w-1.5 bg-[#0f172a]/70'
            }`}
          />
        </div>
      )}

      {/* Desktop interact prompt */}
      {!isTouch && !activeStation && focusedStation && (
        <div className="pointer-events-none fixed top-[55%] left-1/2 z-20 -translate-x-1/2 rounded-full bg-[#0f172a]/85 px-4 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur-sm">
          {LABS_DATA.interactPrompt} — {focusedStation.title}
        </div>
      )}

      {/* Subtle unlocked cursor cue on desktop */}
      {!isTouch && !isPointerLocked && !activeStation && (
        <div className="pointer-events-none fixed bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs text-[#475569] shadow-sm backdrop-blur-md">
          {LABS_DATA.lockHint}
        </div>
      )}

      {/* Station detail panel (releases cursor & pauses movement) */}
      {activeStation && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/25 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="station-panel-title"
            className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-[#0f172a] shadow-xl sm:p-8"
          >
            <button
              type="button"
              onClick={closeStation}
              aria-label="Close station panel"
              className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-[#475569] transition-colors hover:bg-slate-100 hover:text-[#0f172a]"
            >
              <X size={16} aria-hidden="true" />
            </button>

            <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-[#1e3a8a]">
              {activeStation.category}
            </span>
            <h4
              id="station-panel-title"
              className="mt-3 font-heading text-2xl font-semibold"
            >
              {activeStation.title}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              {activeStation.description}
            </p>
            <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-[#64748b]">
              {activeStation.status}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
