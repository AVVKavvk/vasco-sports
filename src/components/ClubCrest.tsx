import { cn } from '@/lib/utils'

interface ClubCrestProps {
  className?: string
}

export function ClubCrest({ className }: ClubCrestProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-11 w-11 shrink-0', className)}
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="37" fill="#111113" stroke="#F5C400" strokeWidth="3.5" />
      <circle cx="40" cy="40" r="31.5" stroke="#F5C400" strokeWidth="0.75" strokeOpacity="0.45" />
      <path
        d="M24 21h32v21c0 12-8.5 19.5-16 24-7.5-4.5-16-12-16-24V21z"
        fill="#FFFFFF"
        stroke="#111113"
        strokeWidth="2"
      />
      <path d="M24 49.5L56 21H44L24 38.8v10.7z" fill="#111113" />
      <path
        d="M40 27v24M29 37h22"
        stroke="#C81E1E"
        strokeWidth="5.2"
        strokeLinecap="square"
      />
      <path
        d="M40 27v24M29 37h22"
        stroke="#FFFFFF"
        strokeWidth="0.8"
        strokeOpacity="0.2"
      />
    </svg>
  )
}
