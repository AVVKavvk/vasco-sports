import { Construction } from 'lucide-react'
import { Link } from 'react-router-dom'

export function DevBanner() {
  return (
    <div className="bg-club-gold text-club-black">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-xs font-semibold sm:text-[13px]">
        <span className="inline-flex items-center gap-1.5 uppercase tracking-wider">
          <Construction className="h-3.5 w-3.5 shrink-0" />
          Site Under Development
        </span>
        <span className="hidden text-club-black/40 sm:inline">|</span>
        <span className="font-medium text-club-black/90">
          Our new website is being built. Official{' '}
          <Link to="/contact" className="underline underline-offset-2 hover:text-black">
            contact details
          </Link>{' '}
          are live and active.
        </span>
      </div>
    </div>
  )
}
