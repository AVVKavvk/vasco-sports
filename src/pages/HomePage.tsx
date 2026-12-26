import {
  ArrowRight,
  Calendar,
  Construction,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Shield,
  Trophy,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { ClubCrest } from '@/components/ClubCrest'
import { CopyButton } from '@/components/CopyButton'
import { Button } from '@/components/ui/button'
import { CLUB_INFO, MARATHON_LINKS } from '@/data/club'

const HIGHLIGHTS = [
  {
    icon: Shield,
    label: 'Established',
    value: '1951',
    detail: 'Registered 1 Sept 1951',
  },
  {
    icon: MapPin,
    label: 'Home Ground',
    value: 'Tilak Maidan',
    detail: 'Vasco da Gama, Goa',
  },
  {
    icon: Trophy,
    label: 'Competition',
    value: 'Goa Pro League',
    detail: 'State top-tier heritage',
  },
  {
    icon: Calendar,
    label: 'Annual Event',
    value: 'River Marathon',
    detail: 'Hosted every December',
  },
]

export function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-club-black text-white">
        <div className="club-sash-bg pitch-grid absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.25fr_0.75fr] md:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-club-gold/40 bg-club-gold/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-club-gold">
              <Construction className="h-3.5 w-3.5" />
              New Website Under Development
            </div>

            <h1 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Alive &amp; <span className="text-club-gold">Kickin&apos;</span>
              <span className="mt-1 block text-3xl font-bold text-zinc-300 sm:text-4xl">
                Since 1951 · Vasco da Gama, Goa
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Welcome to the official digital home of{' '}
              <strong className="font-semibold text-white">{CLUB_INFO.name}</strong>. We are
              rebuilding our website with updated fixtures, squad information, and club archives.
              In the meantime, all official contact channels are active below.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/contact">
                  Contact Club
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outlineDark">
                <Link to="/about">Club Heritage</Link>
              </Button>
              <Button asChild size="lg" variant="ghostDark">
                <Link to="/team">Team &amp; Matches Archive</Link>
              </Button>
            </div>
          </div>

          {/* Right Crest Feature */}
          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-xs rounded-2xl border border-white/10 bg-club-charcoal/90 p-6 text-center shadow-2xl">
              <div className="mx-auto flex justify-center">
                <ClubCrest className="h-28 w-28" />
              </div>
              <p className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-white">
                {CLUB_INFO.name}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-club-gold">
                {CLUB_INFO.formerName}
              </p>
              <div className="mt-5 rounded-xl border border-white/10 bg-black/30 p-3.5 text-left text-xs text-zinc-300">
                <div className="font-semibold uppercase tracking-wider text-club-gold">
                  Direct Office Line
                </div>
                <a
                  href={CLUB_INFO.phones[0].href}
                  className="mt-1 block text-base font-semibold text-white hover:text-club-gold"
                >
                  {CLUB_INFO.phones[0].display}
                </a>
                <a
                  href={CLUB_INFO.emails[0].href}
                  className="mt-1 block break-all text-zinc-300 hover:text-white"
                >
                  {CLUB_INFO.emails[0].address}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts Strip */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-club-black text-club-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    {item.label}
                  </div>
                  <div className="font-display text-2xl font-bold uppercase leading-tight text-zinc-950">
                    {item.value}
                  </div>
                  <div className="text-xs text-zinc-500">{item.detail}</div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Primary Contact Details Card */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              Reach Us Directly
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-zinc-950">
              Official Contact Details
            </h2>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link to="/contact">
              Full Contact Page
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {/* Address */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                <MapPin className="h-5 w-5" />
              </div>
              <CopyButton value={CLUB_INFO.address.full} label="Copy address" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-zinc-950">
              Club Office
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {CLUB_INFO.address.line1}
              <br />
              {CLUB_INFO.address.line2}
              <br />
              {CLUB_INFO.address.line3}
            </p>
            <a
              href={CLUB_INFO.address.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 underline decoration-club-gold decoration-2 underline-offset-4 hover:text-amber-700"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Phones */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
              <Phone className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-zinc-950">
              Phone Numbers
            </h3>
            <div className="mt-3 space-y-3">
              {CLUB_INFO.phones.map((phone) => (
                <div key={phone.href} className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                      {phone.label}
                    </div>
                    <a
                      href={phone.href}
                      className="text-base font-semibold text-zinc-950 hover:text-amber-700"
                    >
                      {phone.display}
                    </a>
                  </div>
                  <CopyButton value={phone.display} label={`Copy ${phone.display}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Emails */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-zinc-950">
              Email Addresses
            </h3>
            <div className="mt-3 space-y-3">
              {CLUB_INFO.emails.map((email) => (
                <div key={email.address} className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                      {email.label}
                    </div>
                    <a
                      href={email.href}
                      className="block truncate text-sm font-semibold text-zinc-950 hover:text-amber-700"
                    >
                      {email.address}
                    </a>
                  </div>
                  <CopyButton value={email.address} label={`Copy ${email.address}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Preview Cards for Other Sections */}
      <section className="border-t border-zinc-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col rounded-2xl border border-zinc-200 bg-stone-50 p-6">
              <Shield className="h-6 w-6 text-amber-700" />
              <h3 className="mt-4 font-display text-2xl font-bold uppercase text-zinc-950">
                About &amp; Heritage
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                From its 1948–1951 origins as Clube de Desportos Vasco da Gama to decades at Tilak
                Maidan, read the early story of the Port Towners.
              </p>
              <Link
                to="/about"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-amber-700"
              >
                Explore History
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col rounded-2xl border border-zinc-200 bg-stone-50 p-6">
              <Users className="h-6 w-6 text-amber-700" />
              <h3 className="mt-4 font-display text-2xl font-bold uppercase text-zinc-950">
                Squad, Staff &amp; Results
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                Browse the archived Goa Pro League squad list, coaching staff, match results, and
                standings while current-season updates are being finalized.
              </p>
              <Link
                to="/team"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-amber-700"
              >
                View Archive
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col rounded-2xl border border-zinc-200 bg-stone-50 p-6">
              <Calendar className="h-6 w-6 text-amber-700" />
              <h3 className="mt-4 font-display text-2xl font-bold uppercase text-zinc-950">
                Goa River Marathon
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Organized annually by Vasco Sports Club every December.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {MARATHON_LINKS.slice(0, 4).map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-medium text-zinc-800 hover:border-amber-400 hover:bg-amber-50"
                  >
                    {item.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
