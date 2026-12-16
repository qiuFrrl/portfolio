import { useEffect, useState } from 'react'

/**
 * Observes section elements and returns the currently visible section ID.
 * @param {string[]} sectionIds
 * @param {string} [rootMargin='-40% 0px -45% 0px']
 * @returns {string}
 */
export function useActiveSection(sectionIds, rootMargin = '-40% 0px -45% 0px') {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    if (!sectionIds.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin }
    )

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [sectionIds, rootMargin])

  return activeId
}
