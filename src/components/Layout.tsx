import { useState } from 'react'
import { ExternalLink, Mail, MapPin, Menu, Phone } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { ClubCrest } from '@/components/ClubCrest'
import { DevBanner } from '@/components/DevBanner'
import { Button } from '@/components/ui/button'
import { CLUB_INFO, MARATHON_LINKS } from '@/data/club'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/team', label: 'Team & Matches' },
  { to: '/contact', label: 'Contact' },
]

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-zinc-900">
      <DevBanner />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-club-black/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-3 focus-visible:outline-none">
            <ClubCrest className="h-11 w-11" />
            <div className="leading-none">
              <div className="font-display text-2xl font-extrabold uppercase tracking-wide text-white">
                Vasco Sports Club
              </div>
              <div className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-club-gold">
                Est. {CLUB_INFO.established} · Goa
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-white/10 text-club-gold'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button asChild size="sm" className="ml-3">
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </nav>

          {/* Mobile Drawer via Radix Dialog */}
          <DialogPrimitive.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogPrimitive.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10 md:hidden cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
              <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs md:hidden" />
              <DialogPrimitive.Content className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col bg-club-black p-6 text-white shadow-2xl md:hidden focus:outline-none">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <ClubCrest className="h-9 w-9" />
                    <span className="font-display text-xl font-bold uppercase tracking-wide">
                      Vasco SC
                    </span>
                  </div>
                  <DialogPrimitive.Close
                    aria-label="Close menu"
                    className="rounded-md px-2 py-1 text-sm text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    Close
                  </DialogPrimitive.Close>
                </div>
                <nav className="mt-6 flex flex-col gap-1.5" aria-label="Mobile navigation">
                  {NAV_ITEMS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors',
                          isActive
                            ? 'bg-club-gold/15 text-club-gold'
                            : 'text-zinc-200 hover:bg-white/10 hover:text-white'
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
                <div className="mt-auto border-t border-white/10 pt-5 text-xs text-zinc-400">
                  <p className="font-semibold uppercase tracking-wider text-club-gold">
                    Site Under Development
                  </p>
                  <p className="mt-2 leading-relaxed">{CLUB_INFO.address.full}</p>
                  <a
                    href={CLUB_INFO.phones[0].href}
                    className="mt-2 block text-white hover:text-club-gold"
                  >
                    {CLUB_INFO.phones[0].display}
                  </a>
                </div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-zinc-800 bg-club-black text-zinc-300">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <ClubCrest className="h-11 w-11" />
              <div>
                <div className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                  {CLUB_INFO.name}
                </div>
                <div className="text-xs text-club-gold">
                  {CLUB_INFO.shortCode} · Est. {CLUB_INFO.established}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              One of India&apos;s oldest registered sporting clubs, based in Vasco da Gama, Goa.
              This website is currently under active development while we prepare our full launch.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              Official Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-club-gold" />
                <a
                  href={CLUB_INFO.address.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="leading-relaxed hover:text-white"
                >
                  {CLUB_INFO.address.full}
                </a>
              </li>
              {CLUB_INFO.phones.map((phone) => (
                <li key={phone.href} className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-club-gold" />
                  <a href={phone.href} className="hover:text-white">
                    {phone.display}
                  </a>
                </li>
              ))}
              {CLUB_INFO.emails.map((email) => (
                <li key={email.address} className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-club-gold" />
                  <a href={email.href} className="break-all hover:text-white">
                    {email.address}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              Explore &amp; Marathon
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              <div className="space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block text-zinc-400 transition-colors hover:text-club-gold"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="space-y-2.5">
                {MARATHON_LINKS.slice(0, 4).map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-club-gold"
                  >
                    {item.label}
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:px-6">
            <span>© {new Date().getFullYear()} Vasco Sports Club. All rights reserved.</span>
            <span>Website currently under development</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
