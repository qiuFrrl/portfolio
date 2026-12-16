import { AnimatePresence, motion } from 'motion/react'
import { Button } from '@/components/ui'
import { useBodyScrollLock } from '@/hooks'
import { DURATION, EASING } from '@/constants'

/**
 * Responsive mobile navigation drawer.
 */
export function MobileMenu({ isOpen, onClose, links, cta }) {
  useBodyScrollLock(isOpen)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: DURATION.fast, ease: EASING.standard }}
          className="fixed inset-x-0 top-16 z-40 border-b border-white/10 bg-elevated/95 px-6 py-8 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-2">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-secondary transition-colors hover:bg-white/5 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-white/10 pt-6">
              <Button href={cta.href} onClick={onClose} className="w-full">
                {cta.label}
              </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
