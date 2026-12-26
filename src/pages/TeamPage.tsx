import { useState } from 'react'
import { Construction, Shield, Trophy, Users } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  ARCHIVED_RESULTS_2021_22,
  ARCHIVED_SQUAD,
  MANAGEMENT_TEAM,
  STANDINGS_2020_21,
  type Player,
} from '@/data/club'
import { cn } from '@/lib/utils'

const CATEGORIES: Array<'All' | Player['category']> = [
  'All',
  'Forward',
  'Midfielder',
  'Defender',
  'Goalkeeper',
]

export function TeamPage() {
  const [category, setCategory] = useState<'All' | Player['category']>('All')

  const filteredSquad =
    category === 'All'
      ? ARCHIVED_SQUAD
      : ARCHIVED_SQUAD.filter((player) => player.category === category)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-900">
        <Construction className="h-3.5 w-3.5" />
        Archived Data · Current Season Updates Coming Soon
      </div>

      <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-tight text-zinc-950">
        Team, Management &amp; Results
      </h1>
      <p className="mt-3 max-w-2xl text-base text-zinc-600">
        While the website is under development, the most recently published squad, coaching staff,
        and Goa Pro League results from the club archive are shown below for reference.
      </p>

      <Tabs defaultValue="squad" className="mt-8">
        <TabsList>
          <TabsTrigger value="squad">
            <Users className="h-4 w-4" />
            Squad (16)
          </TabsTrigger>
          <TabsTrigger value="management">
            <Shield className="h-4 w-4" />
            Management (4)
          </TabsTrigger>
          <TabsTrigger value="matches">
            <Trophy className="h-4 w-4" />
            Results &amp; Table
          </TabsTrigger>
        </TabsList>

        <TabsContent value="squad">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                  category === item
                    ? 'border-club-black bg-club-black text-club-gold'
                    : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50'
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredSquad.map((player) => (
              <div
                key={player.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs transition-colors hover:border-amber-300"
              >
                <div>
                  <span className="inline-block rounded-md bg-club-black px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-club-gold">
                    {player.role}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-tight text-zinc-950">
                    {player.name}
                  </h3>
                </div>
                {player.statLabel && player.statValue !== undefined && (
                  <div className="mt-4 border-t border-zinc-100 pt-3 text-xs font-medium text-zinc-600">
                    {player.statLabel}:{' '}
                    <span className="font-bold text-zinc-950">{player.statValue}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-zinc-500">
            Source: Archived 2021–2022 club roster. Updated player list and photography will be
            published after launch.
          </p>
        </TabsContent>

        <TabsContent value="management">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MANAGEMENT_TEAM.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-club-black font-display text-lg font-bold text-club-gold">
                  {member.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase text-zinc-950">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-amber-800">{member.role}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-zinc-500">
            Source: Archived club management directory. Please contact the club office for current
            staffing enquiries.
          </p>
        </TabsContent>

        <TabsContent value="matches">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Match Results */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
              <h2 className="font-display text-2xl font-bold uppercase text-zinc-950">
                Goa Pro League Results (2021–22 Archive)
              </h2>
              <p className="mt-1 text-xs text-zinc-500">All matches played at Duler Stadium, Mapusa</p>
              <div className="mt-5 divide-y divide-zinc-100">
                {ARCHIVED_RESULTS_2021_22.map((match) => (
                  <div
                    key={`${match.date}-${match.home}`}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-zinc-500">{match.date}</div>
                      <div className="truncate font-semibold text-zinc-900">
                        {match.home} vs {match.away}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="font-display text-xl font-bold tabular-nums text-zinc-950">
                        {match.homeScore}–{match.awayScore}
                      </span>
                      <span
                        className={cn(
                          'w-12 rounded-md py-0.5 text-center text-[11px] font-bold uppercase',
                          match.outcome === 'Win' && 'bg-emerald-100 text-emerald-800',
                          match.outcome === 'Draw' && 'bg-zinc-200 text-zinc-700',
                          match.outcome === 'Loss' && 'bg-red-100 text-red-800'
                        )}
                      >
                        {match.outcome}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Standings Table */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
              <h2 className="font-display text-2xl font-bold uppercase text-zinc-950">
                Points Table (2020–21 Archive)
              </h2>
              <p className="mt-1 text-xs text-zinc-500">Sorted by league position</p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-zinc-200 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      <th className="py-2.5 pr-2">Pos</th>
                      <th className="py-2.5 pr-3">Team</th>
                      <th className="px-2 py-2.5 text-center">P</th>
                      <th className="px-2 py-2.5 text-center">W</th>
                      <th className="px-2 py-2.5 text-center">D</th>
                      <th className="px-2 py-2.5 text-center">L</th>
                      <th className="py-2.5 pl-2 text-right">Pts</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {STANDINGS_2020_21.map((row) => (
                      <tr
                        key={row.team}
                        className={cn(
                          row.isVasco && 'bg-amber-50 font-semibold text-zinc-950'
                        )}
                      >
                        <td className="py-2.5 pr-2 tabular-nums">{row.pos}</td>
                        <td className="py-2.5 pr-3">{row.team}</td>
                        <td className="px-2 py-2.5 text-center tabular-nums">{row.played}</td>
                        <td className="px-2 py-2.5 text-center tabular-nums">{row.won}</td>
                        <td className="px-2 py-2.5 text-center tabular-nums">{row.drawn}</td>
                        <td className="px-2 py-2.5 text-center tabular-nums">{row.lost}</td>
                        <td className="py-2.5 pl-2 text-right font-bold tabular-nums">
                          {row.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
