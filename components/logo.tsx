import { cn } from '@/lib/utils'

/** Original NexaFlow mark: two nested arches forming an implied "N" aperture. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      role="img"
      aria-label="NexaFlow mark"
      className={cn('text-primary', className)}
    >
      <rect
        x="1.25"
        y="1.25"
        width="37.5"
        height="37.5"
        rx="9"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
      <path
        d="M12 28.5V15.5a5 5 0 0 1 10 0v13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M18 28.5V19a5 5 0 0 1 10 0v9.5"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}
