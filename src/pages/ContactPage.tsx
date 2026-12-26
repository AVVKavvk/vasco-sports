import { useState, type FormEvent } from 'react'
import {
  Construction,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react'
import { CopyButton } from '@/components/CopyButton'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { CLUB_INFO, MARATHON_LINKS } from '@/data/club'

export function ContactPage() {
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('General Club Enquiry')
  const [recipient, setRecipient] = useState<string>(CLUB_INFO.emails[0].address)
  const [message, setMessage] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleComposeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const bodyLines = [
      message.trim(),
      '',
      name.trim() ? `— ${name.trim()}` : '',
    ].filter(Boolean)
    const mailtoUrl = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
      subject.trim() || 'Club Enquiry'
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`
    window.location.href = mailtoUrl
    setDialogOpen(false)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-900">
            <Construction className="h-3.5 w-3.5" />
            Site Under Development · Contacts Active
          </div>
          <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-tight text-zinc-950">
            Contact Vasco Sports Club
          </h1>
          <p className="mt-3 max-w-2xl text-base text-zinc-600">
            Reach our office directly for club enquiries, football operations, partnerships, or
            Goa River Marathon queries.
          </p>
        </div>

        {/* Radix Dialog email composer */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg">
              <MessageSquare className="h-4 w-4" />
              Draft Email Enquiry
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Draft Email Enquiry</DialogTitle>
              <DialogDescription>
                Opens your default email app pre-filled with your message while our online contact
                form backend is under development.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleComposeSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                  Send To
                </label>
                <select
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                >
                  {CLUB_INFO.emails.map((email) => (
                    <option key={email.address} value={email.address}>
                      {email.label} ({email.address})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Optional"
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                />
              </div>
              <Button type="submit" className="w-full">
                Open in Email App
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Main Contact Grid */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-club-black text-club-gold">
              <MapPin className="h-5 w-5" />
            </div>
            <CopyButton value={CLUB_INFO.address.full} label="Copy address" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold uppercase text-zinc-950">
            Office Address
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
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
            className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:bg-amber-100 hover:text-amber-950"
          >
            View on Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-club-black text-club-gold">
            <Phone className="h-5 w-5" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold uppercase text-zinc-950">
            Telephone
          </h2>
          <div className="mt-4 space-y-4">
            {CLUB_INFO.phones.map((phone) => (
              <div
                key={phone.href}
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-100 bg-stone-50 p-3.5"
              >
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    {phone.label}
                  </div>
                  <a
                    href={phone.href}
                    className="mt-0.5 block text-base font-bold text-zinc-950 hover:text-amber-700"
                  >
                    {phone.display}
                  </a>
                </div>
                <CopyButton value={phone.display} label={`Copy ${phone.display}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-club-black text-club-gold">
            <Mail className="h-5 w-5" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold uppercase text-zinc-950">
            Email
          </h2>
          <div className="mt-4 space-y-4">
            {CLUB_INFO.emails.map((email) => (
              <div
                key={email.address}
                className="flex items-center justify-between gap-2 rounded-xl border border-zinc-100 bg-stone-50 p-3.5"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    {email.label}
                  </div>
                  <a
                    href={email.href}
                    className="mt-0.5 block truncate text-sm font-bold text-zinc-950 hover:text-amber-700"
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

      {/* Marathon & External Resources */}
      <div className="mt-10 rounded-2xl bg-club-black p-7 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-club-gold">
              Annual Sporting Event
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide">
              Goa River Marathon &amp; Store
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-300">
              For marathon registrations, distance info, and merchandise, visit the official Goa
              River Marathon portals below.
            </p>
          </div>
        </div>
        <Separator className="my-6 bg-white/10" />
        <div className="flex flex-wrap gap-3">
          {MARATHON_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-club-gold hover:bg-club-gold hover:text-club-black"
            >
              {item.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
