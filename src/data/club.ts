export interface Player {
  id: number
  name: string
  role: string
  category: 'Forward' | 'Midfielder' | 'Defender' | 'Goalkeeper'
  statLabel?: string
  statValue?: number
}

export interface StaffMember {
  id: number
  name: string
  role: string
}

export interface MatchResult {
  date: string
  home: string
  homeScore: number
  away: string
  awayScore: number
  venue: string
  outcome: 'Win' | 'Draw' | 'Loss'
}

export interface LeagueStanding {
  pos: number
  team: string
  played: number
  won: number
  drawn: number
  lost: number
  points: number
  isVasco?: boolean
}

export const CLUB_INFO = {
  name: 'Vasco Sports Club',
  formerName: 'Clube de Desportos Vasco da Gama',
  shortCode: 'C.D. V.G.',
  established: 1951,
  certifiedDate: '1 September 1951',
  homeGround: 'Tilak Maidan, Vasco da Gama',
  league: 'Goa Professional League',
  domain: 'https://www.vascosportsclub.com',
  address: {
    line1: 'Vasco Sports Club, Ground Floor',
    line2: 'Rukmini Towers, Opp. Tilak Maidan',
    line3: 'Vasco da Gama, 403 802, GOA, India',
    full: 'Vasco Sports Club, Ground Floor, Rukmini Towers, Opp. Tilak Maidan, Vasco da Gama, 403 802 GOA.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rukmini+Towers+Tilak+Maidan+Vasco+da+Gama+Goa+403802',
  },
  phones: [
    { label: 'Mobile / Marathon & Office', display: '+91 9022 174 688', href: 'tel:+919022174688' },
    { label: 'Landline', display: '+91 (832) 251 1333', href: 'tel:+918322511333' },
  ],
  emails: [
    {
      label: 'Club Enquiries',
      address: 'enquiries@vascosportsclub.com',
      href: 'mailto:enquiries@vascosportsclub.com',
    },
    {
      label: 'Goa River Marathon',
      address: 'runnersingoa@gmail.com',
      href: 'mailto:runnersingoa@gmail.com',
    },
  ],
} as const

export const MARATHON_LINKS = [
  { label: '5 KM Fun Walk', href: 'https://skfgoarivermarathon.com/5k-fun-run.php' },
  { label: '10 KM Run', href: 'https://skfgoarivermarathon.com/10k-run.php' },
  { label: 'Half-Marathon', href: 'https://skfgoarivermarathon.com/half-marathon.php' },
  { label: '32 KM (20 Miler)', href: 'https://skfgoarivermarathon.com/20-Miler.php' },
  { label: 'Full Marathon', href: 'https://skfgoarivermarathon.com/full-marathon.php' },
  { label: 'Marathon Shop', href: 'https://goarivermarathon.com/Shop/' },
] as const

export const HISTORY_MILESTONES = [
  {
    id: 'origins',
    title: 'Origins & Registration (1948–1951)',
    content:
      'Formerly known as Clube de Desportos Vasco da Gama, Vasco Sports Club was conceived by officers from the military garrison of Mormugoa and initiated by Tenente Avila, who served as its first President. Club registration began in 1948 and was formally certified on 1 September 1951.',
  },
  {
    id: 'goa-football',
    title: 'Legacy in Goan Football',
    content:
      'Recognized among the oldest registered sporting clubs in India, Vasco Sports Club has proudly represented the port town of Vasco da Gama at Tilak Maidan and in the Goa Professional League. Detailed historical timelines, trophy archives, and photographs are being compiled for the relaunch.',
  },
  {
    id: 'river-marathon',
    title: 'Goa River Marathon',
    content:
      'Beyond football, Vasco Sports Club organizes the annual Goa River Marathon every December, bringing together runners across the 5 KM Fun Walk, 10 KM Run, Half-Marathon, 32 KM (20 Miler), and Full Marathon distances.',
  },
  {
    id: 'relaunch',
    title: 'About This Website Relaunch',
    content:
      'We are rebuilding vascosportsclub.com from the ground up with updated fixtures, squad profiles, club news, and historical archives. While development is underway, all official contact channels remain active and reachable directly from this site.',
  },
] as const

export const ARCHIVED_SQUAD: Player[] = [
  { id: 1, name: 'Francisco Fernandes', role: 'Captain / Midfielder', category: 'Midfielder', statLabel: 'Goals', statValue: 3 },
  { id: 2, name: "Beevan D'Mello", role: 'Forward', category: 'Forward' },
  { id: 3, name: "Jorryn D'Costa", role: 'Forward', category: 'Forward' },
  { id: 4, name: "Joshua D'Silva", role: 'Forward', category: 'Forward' },
  { id: 5, name: 'Alson Fernandes', role: 'Defender', category: 'Defender', statLabel: 'Goals', statValue: 1 },
  { id: 6, name: 'Bersal Viegas', role: 'Defender', category: 'Defender' },
  { id: 7, name: 'Amit Das', role: 'Defender', category: 'Defender' },
  { id: 8, name: 'Pidroy Carvalho', role: 'Defender', category: 'Defender' },
  { id: 9, name: 'Warren Pereira', role: 'Defender', category: 'Defender', statLabel: 'Goals', statValue: 2 },
  { id: 10, name: 'Alvito Dias', role: 'Midfielder', category: 'Midfielder' },
  { id: 11, name: "Snwil D'Costa", role: 'Midfielder / Defender', category: 'Midfielder' },
  { id: 12, name: 'Cavin Lobo', role: 'Midfielder', category: 'Midfielder' },
  { id: 13, name: 'Chirag Mardolkar', role: 'Midfielder', category: 'Midfielder', statLabel: 'Goals', statValue: 1 },
  { id: 14, name: 'Joston Cardoz', role: 'Midfielder', category: 'Midfielder', statLabel: 'Goals', statValue: 1 },
  { id: 15, name: 'Savlon Fernandes', role: 'Midfielder', category: 'Midfielder', statLabel: 'Goals', statValue: 2 },
  { id: 16, name: 'Luis Barreto', role: 'Goalkeeper', category: 'Goalkeeper', statLabel: 'Saves', statValue: 48 },
]

export const MANAGEMENT_TEAM: StaffMember[] = [
  { id: 1, name: 'Jagdish Raikar', role: 'Team Manager' },
  { id: 2, name: 'Ravish Narvekar', role: 'Club Director' },
  { id: 3, name: 'Micky Fernandes', role: 'Head Coach' },
  { id: 4, name: 'Veeresh Mallabadi', role: 'Assistant Coach' },
]

export const ARCHIVED_RESULTS_2021_22: MatchResult[] = [
  { date: 'Mar 28, 2022', home: 'Youth Club of Manora', homeScore: 3, away: 'Vasco SC', awayScore: 4, venue: 'Duler Stadium, Mapusa', outcome: 'Win' },
  { date: 'Mar 18, 2022', home: 'Dempo SC', homeScore: 2, away: 'Vasco SC', awayScore: 1, venue: 'Duler Stadium, Mapusa', outcome: 'Loss' },
  { date: 'Jan 02, 2022', home: 'Sesa Football Academy', homeScore: 3, away: 'Vasco SC', awayScore: 0, venue: 'Duler Stadium, Mapusa', outcome: 'Loss' },
  { date: 'Dec 28, 2021', home: 'Salgaocar FC', homeScore: 0, away: 'Vasco SC', awayScore: 1, venue: 'Duler Stadium, Mapusa', outcome: 'Win' },
  { date: 'Dec 20, 2021', home: 'Panjim Footballers', homeScore: 0, away: 'Vasco SC', awayScore: 0, venue: 'Duler Stadium, Mapusa', outcome: 'Draw' },
  { date: 'Dec 08, 2021', home: 'Churchill Brothers SC', homeScore: 1, away: 'Vasco SC', awayScore: 1, venue: 'Duler Stadium, Mapusa', outcome: 'Draw' },
  { date: 'Dec 04, 2021', home: 'Calangute Association', homeScore: 0, away: 'Vasco SC', awayScore: 2, venue: 'Duler Stadium, Mapusa', outcome: 'Win' },
  { date: 'Nov 06, 2021', home: 'FC Goa', homeScore: 0, away: 'Vasco SC', awayScore: 0, venue: 'Duler Stadium, Mapusa', outcome: 'Draw' },
  { date: 'Oct 28, 2021', home: 'Velsao SCC', homeScore: 2, away: 'Vasco SC', awayScore: 4, venue: 'Duler Stadium, Mapusa', outcome: 'Win' },
  { date: 'Oct 23, 2021', home: 'Sporting Clube de Goa', homeScore: 1, away: 'Vasco SC', awayScore: 1, venue: 'Duler Stadium, Mapusa', outcome: 'Draw' },
  { date: 'Oct 20, 2021', home: 'Guardian Angel SC', homeScore: 1, away: 'Vasco SC', awayScore: 2, venue: 'Duler Stadium, Mapusa', outcome: 'Win' },
]

export const STANDINGS_2020_21: LeagueStanding[] = [
  { pos: 1, team: 'Dempo SC', played: 11, won: 8, drawn: 1, lost: 2, points: 25 },
  { pos: 2, team: 'Sporting Clube de Goa', played: 11, won: 6, drawn: 4, lost: 1, points: 22 },
  { pos: 3, team: 'SESA Football Academy', played: 11, won: 6, drawn: 2, lost: 3, points: 20 },
  { pos: 4, team: 'Salgaocar FC', played: 11, won: 5, drawn: 4, lost: 2, points: 19 },
  { pos: 5, team: 'FC Goa', played: 11, won: 5, drawn: 4, lost: 2, points: 19 },
  { pos: 6, team: 'Vasco Sports Club', played: 11, won: 5, drawn: 4, lost: 2, points: 19, isVasco: true },
  { pos: 7, team: 'Churchill Brothers SC', played: 11, won: 4, drawn: 5, lost: 2, points: 17 },
  { pos: 8, team: 'Velsao SCC', played: 11, won: 3, drawn: 3, lost: 5, points: 12 },
  { pos: 9, team: 'Calangute Association', played: 11, won: 3, drawn: 1, lost: 7, points: 10 },
  { pos: 10, team: 'Panjim Footballers', played: 11, won: 1, drawn: 4, lost: 6, points: 7 },
  { pos: 11, team: 'Youth Club of Manora', played: 11, won: 1, drawn: 3, lost: 7, points: 6 },
  { pos: 12, team: 'Guardian Angel SC', played: 11, won: 0, drawn: 2, lost: 9, points: 2 },
]
