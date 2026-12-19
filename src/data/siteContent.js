export const socialUrls = {
  youtube: 'https://youtube.com/@menkigaming',
  instagram: 'https://www.instagram.com/menki._.namikaze',
}

export const navigationLinks = [
  ['Home', 'home'],
  ['Scrims', 'tournaments'],
  ['Academy', 'academy'],
  ['Breakdowns', 'clips'],
  ['Socials', 'socials'],
  ['Contact', 'contact'],
]

export const heroStats = [
  ['T3-T1', 'Scrim Tiers', 'amber'],
  ['24+', 'Squads / Lobby', 'cyan'],
  ['WEEKLY', 'Tournaments', 'crimson'],
  ['LIVE', 'Match Reviews', 'white'],
]

export const tournaments = [
  {
    label: 'Daily Practice',
    schedule: '8:00 PM IST',
    title: 'Academy T3 Custom Scrims',
    description:
      '3-match classic rotation (Erangel, Miramar, Sanhok). Built for developing squads to practice zone shifts and late-game comms.',
    details: [
      ['Slots', '20 Squads', 'white'],
      ['Entry', 'Free (Registered)', 'cyan'],
      ['Feedback', 'VOD Review', 'amber'],
    ],
    action: 'Register Squad »',
    color: 'amber',
  },
  {
    label: 'Weekend Cup',
    schedule: 'Sat & Sun',
    title: 'Menki Rising Stars Cup',
    description:
      'Competitive knockout series featuring point-table tracking, live casting on YouTube, and recognition for top fraggers.',
    details: [
      ['Format', '4-Match Finals', 'white'],
      ['Maps', 'Erangel / Miramar', 'cyan'],
      ['Perks', 'T1 Scrim Invite', 'amber'],
    ],
    action: 'Lock Your Slot »',
    color: 'crimson',
  },
  {
    label: 'Skill Lab',
    schedule: 'Every Friday',
    title: 'TDM & Aim Mastery Arena',
    description:
      '4v4 close-range warehouse battles and sniper reflex lobbies designed to sharpen gunfights under pressure.',
    details: [
      ['Mode', '4v4 / 1v1 Bracket', 'white'],
      ['Focus', 'Close-Range Aim', 'cyan'],
      ['Entry', 'Academy Members', 'amber'],
    ],
    action: 'Join Arena »',
    color: 'cyan',
  },
]

export const clips = [
  {
    id: '6Y_WaGwBmfk',
    title: 'Esports is emotional',
    views: '1.1K+',
    likes: '38',
    duration: '0:36',
    date: 'Jan 2026',
    category: 'highlights',
    tip: 'Mindset and composure under tournament pressure.',
  },
  {
    id: 'xvbpoxM0urI',
    title: 'BGMI ka gareeb admi',
    views: '650+',
    likes: '13',
    duration: '0:21',
    date: 'Feb 2026',
    category: 'funny',
    tip: 'Even with basic loot, smart positioning wins fights.',
  },
  {
    id: '9gZJrgDuCNI',
    title: 'Rocket Launcher Trick',
    views: '586+',
    likes: '8',
    duration: '0:37',
    date: 'Nov 2025',
    category: 'tips',
    tip: 'Using unconventional utility to break enemy cover.',
  },
  {
    id: 'NDUlGGGcoxA',
    title: 'BGMI campers',
    views: '561+',
    likes: '12',
    duration: '0:21',
    date: 'Oct 2025',
    category: 'funny',
    tip: 'Check corners and pre-fire common camp spots.',
  },
  {
    id: 'XqD9799PFdQ',
    title: 'AWM vehicle shot',
    views: '42+',
    likes: '5',
    duration: '0:12',
    date: 'Oct 2025',
    category: 'highlights',
    tip: 'Lead your shots based on vehicle speed and distance.',
  },
]

export const academyPillars = [
  {
    title: 'Mindset & Comms',
    description:
      'Keep final-zone callouts crisp, stay composed after early knocks, and build real squad synergy.',
    color: 'amber',
  },
  {
    title: 'Zone IQ & Rotations',
    description:
      'Read circle shifts early, hold playable compounds, and make smart edge-vs-center calls like an IGL.',
    color: 'cyan',
  },
  {
    title: 'Mechanics & Drills',
    description:
      'Optimize claw layouts, fine-tune gyro sensitivity, and drill vehicle sprays and utility timing.',
    color: 'crimson',
  },
  {
    title: 'Local Scrims Ladder',
    description:
      'Test your training in organized custom rooms, track squad consistency, and climb into higher-tier lobbies.',
    color: 'amber',
  },
]

export const socialCards = [
  {
    name: 'YouTube',
    handle: '@menkigaming',
    description:
      'Watch live tournament streams, match breakdowns, sniper highlights, and weekly academy recaps.',
    action: 'Subscribe Now »',
    href: socialUrls.youtube,
    color: 'crimson',
  },
  {
    name: 'Instagram',
    handle: '@menki._.namikaze',
    description:
      'Daily custom room IDs, slot announcements, MVP spotlights, and direct squad inquiries.',
    action: 'Follow on IG »',
    href: socialUrls.instagram,
    color: 'cyan',
  },
]

export const clipFilters = [
  ['all', 'All Clips'],
  ['tips', 'Tricks & Tips'],
  ['highlights', 'Highlights'],
  ['funny', 'Community'],
]
