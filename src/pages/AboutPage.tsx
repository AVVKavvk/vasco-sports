import { ArrowRight, Construction, ExternalLink, MapPin, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { CLUB_INFO, HISTORY_MILESTONES, MARATHON_LINKS } from '@/data/club'

export function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800">
        <Construction className="h-3.5 w-3.5" />
        <span>Section Under Development · Core Club Heritage</span>
      </div>

      <h1 className="mt-3 font-display text-5xl font-extrabold uppercase tracking-tight text-zinc-950">
        About Vasco Sports Club
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 sm:text-lg">
        Founded in Vasco da Gama, Goa, and formally certified on{' '}
        <strong className="font-semibold text-zinc-900">{CLUB_INFO.certifiedDate}</strong>,{' '}
        {CLUB_INFO.name} (formerly <em>{CLUB_INFO.formerName}</em>) carries over seven decades of
        Goan football and sporting heritage.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-zinc-950">
            Club Story &amp; Milestones
          </h2>
          <p className="mt-2 text-sm text-zinc-500">
            More archival photos, trophies, and season-by-season stories will be added as the new
            website rolls out.
          </p>

          <Separator className="my-5" />

          <Accordion type="single" collapsible defaultValue="origins" className="w-full">
            {HISTORY_MILESTONES.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.title}</AccordionTrigger>
                <AccordionContent>{item.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl bg-club-black p-6 text-white">
            <div className="flex items-center gap-2 text-club-gold">
              <Shield className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Club Profile</span>
            </div>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-zinc-400">Official Name</dt>
                <dd className="mt-0.5 font-semibold text-white">{CLUB_INFO.name}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-zinc-400">Former Name</dt>
                <dd className="mt-0.5 text-zinc-200">{CLUB_INFO.formerName}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-zinc-400">Established</dt>
                <dd className="mt-0.5 font-semibold text-white">{CLUB_INFO.certifiedDate}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-zinc-400">Home Ground</dt>
                <dd className="mt-0.5 inline-flex items-center gap-1.5 text-zinc-200">
                  <MapPin className="h-3.5 w-3.5 text-club-gold" />
                  {CLUB_INFO.homeGround}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-zinc-400">League</dt>
                <dd className="mt-0.5 text-zinc-200">{CLUB_INFO.league}</dd>
              </div>
            </dl>
            <Button asChild className="mt-6 w-full">
              <Link to="/contact">
                Contact the Club
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
            <h3 className="font-display text-2xl font-bold uppercase text-zinc-950">
              Goa River Marathon
            </h3>
            <p className="mt-2 text-sm text-zinc-600">
              External race categories and store links hosted by our marathon portal:
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {MARATHON_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-zinc-800 hover:text-amber-700"
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
