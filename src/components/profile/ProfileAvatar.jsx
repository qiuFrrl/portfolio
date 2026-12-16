import { User } from 'lucide-react'

/**
 * Small circular profile photo frame with clean fallback when avatarUrl is empty.
 */
export function ProfileAvatar({ avatarUrl, avatarAlt }) {
  return (
    <div className="flex justify-start lg:justify-end">
      <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-elevated sm:h-40 sm:w-40">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={avatarAlt}
            className="h-full w-full object-cover"
          />
        ) : (
          <User size={40} className="text-secondary/60" aria-hidden="true" />
        )}
      </div>
    </div>
  )
}
