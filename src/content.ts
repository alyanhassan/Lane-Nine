// All site content lives here. Swap texts, numbers and images without touching components.
// Images: set `src` to a path in public/ (e.g. 'img/hero.webp') or a URL. Set it to null to render a flat colour block.
// Placeholder tones: 'green' | 'tea' | 'forest' | 'clay' | 'sand' | 'mint'

export type Tone = 'green' | 'tea' | 'forest' | 'clay' | 'sand' | 'mint';
export interface MediaItem {
  src: string | null;
  tone: Tone;
  alt: string;
  /** Optional muted loop played over `src` (the poster). */
  video?: string | null;
}
export interface Link { label: string; href: string }
export interface StatItem {
  value: number;
  start?: number;
  decimals?: number;
  suffix?: string;
  comma?: boolean;
  clockHour?: boolean;
  display: string;
  label: string;
}
export interface SessionRow {
  date: string;
  name: string;
  temp: string;
  /** How full the session is, 0–1 (1 = waitlist). */
  fill: number;
  action?: string;
  badge?: string;
  /** Lane log only: swimmers that night (replaces the button). */
  count?: number;
}
export interface SessionTab { id: string; label: string; rows: SessionRow[] }
export interface Person { name: string; quote: string; media: MediaItem }

export const site: {
  name: string; wordmark: [string, string]; place: string; water: number; cta: Link; nav: Link[]; socials: string[];
} = {
  name: 'Lane Nine',
  wordmark: ['Lane', 'Nine'],
  place: 'After-dark swimming club',
  water: 28.4, // °C, shown in the rail and hero
  cta: { label: 'Book a lane', href: '#sessions' },
  nav: [
    { label: 'Tonight', href: '#sessions' },
    { label: 'The Night Crew', href: '#regulars' },
    { label: 'House Rules', href: '#club' },
    { label: 'The Roll Call', href: '#fifty' },
    { label: 'Say hello', href: '#contact' },
  ],
  socials: ['Photos', 'Lane log', 'Newsletter'],
};

export const hero: { lines: string[]; scribble: string; media: MediaItem; next: { label: string; when: string } } = {
  lines: ['We swim', 'after dark'],
  scribble: 'under the lights',
  // Add `video: 'video/hero.mp4'` to play a muted loop over the poster image.
  media: { src: 'img/hero.webp', video: null, tone: 'forest', alt: 'Swimmers gliding through a lit pool at night' },
  next: { label: 'Next splash', when: 'Sat 19 Dec, 21:00' },
};

export const manifesto: { text: string; pileTitle: string[]; photos: MediaItem[] } = {
  // Wrap words in *stars* to paint them in the accent colour.
  text:
    'Started in 2009 by six insomniacs and one borrowed key, we are a loose crew of *night swimmers* who think the best laps happen when the city goes quiet. The lights are *low*, the water is *warm*, and the company is *unreasonably* kind.',
  pileTitle: ['Lights.', 'Water.', 'Midnight.'],
  // Cards land on top of each other while the section is pinned.
  photos: [
    { src: 'img/pile-1.webp', tone: 'tea', alt: 'Lit lane ropes' },
    { src: 'img/pile-2.webp', tone: 'forest', alt: "A swimmer's silhouette" },
    { src: 'img/pile-3.webp', tone: 'clay', alt: 'Steam under floodlights' },
    { src: 'img/pile-4.webp', tone: 'green', alt: 'Caps drying on a bench' },
    { src: 'img/pile-5.webp', tone: 'sand', alt: 'Towels on a rail' },
    { src: 'img/pile-6.webp', tone: 'mint', alt: 'The pool after closing' },
  ],
};

export const mosaic: { lines: (string | MediaItem)[][]; caption: string } = {
  // Each line is a list of words and image slots. Image slots expand into the line on scroll.
  lines: [
    ['Twelve', { src: 'img/pill-1.webp', tone: 'tea', alt: 'Pool tiles lit from underwater' }, 'hundred'],
    ['lengths', { src: 'img/pill-2.webp', tone: 'clay', alt: 'Hand cutting through lit water' }, 'under', 'lights'],
    ['and', 'quiet', { src: 'img/pill-3.webp', tone: 'forest', alt: 'Friends talking poolside at night' }],
    [{ src: 'img/pill-4.webp', tone: 'green', alt: 'Heated deck door at dusk' }, 'friends'],
  ],
  caption: 'Twenty-five metres, lit from below, open until midnight. Nobody is racing. Everybody is just glad they came.',
};

export const stats: StatItem[] = [
  { value: 25, suffix: ' m', display: '25 m', label: 'Pool length' },
  { value: 28.4, decimals: 1, suffix: '°', display: '28.4°', label: 'Water tonight' },
  { value: 1100, comma: true, display: '1,100', label: 'Members' },
  { value: 24, start: 18, clockHour: true, display: '00:00', label: 'Last splash' },
];

export const sessions: { title: string; scribble: string; tabs: SessionTab[]; more: Link } = {
  title: 'Tonight',
  scribble: 'bring a towel',
  tabs: [
    {
      id: 'swims',
      label: 'Swims',
      rows: [
        { date: 'Fri 12 Dec', name: 'Lights Out Lengths', temp: '28.4°', fill: 0.35, action: 'Book', badge: 'Tonight' },
        { date: 'Sat 13 Dec', name: 'Slow Lane Social', temp: '28.3°', fill: 0.8, action: 'Book' },
        { date: 'Sun 14 Dec', name: 'Moonlit Mile', temp: '28.2°', fill: 1, action: 'Waitlist' },
        { date: 'Tue 16 Dec', name: 'Silent Swim', temp: '28.0°', fill: 0.5, action: 'Book' },
        { date: 'Fri 19 Dec', name: 'Friday Late Show', temp: '27.9°', fill: 0.6, action: 'Enter' },
      ],
    },
    {
      id: 'log',
      label: 'Lane log',
      // `count` replaces the button: swimmers that night.
      rows: [
        { date: 'Thu 11 Dec', name: 'Clear sky', temp: '28.4°', fill: 0.62, count: 118 },
        { date: 'Wed 10 Dec', name: 'Light rain', temp: '28.3°', fill: 0.48, count: 94 },
        { date: 'Tue 9 Dec', name: 'Full moon', temp: '28.1°', fill: 0.4, count: 76 },
        { date: 'Mon 8 Dec', name: 'Heatwave night', temp: '28.6°', fill: 0.7, count: 136 },
      ],
    },
    {
      id: 'events',
      label: 'Events',
      rows: [
        { date: 'Sun 21 Dec', name: 'Longest Night Swim', temp: '~28°', fill: 0.9, action: 'Book' },
        { date: 'Thu 1 Jan', name: "New Year's Midnight Dip", temp: '~28°', fill: 0.75, action: 'Book' },
        { date: 'Sat 24 Jan', name: 'Lantern Gala', temp: '~27°', fill: 0.3, action: 'Enter' },
      ],
    },
  ],
  more: { label: 'Full schedule', href: '#sessions' },
};

export const regulars: { title: string; scribble: string; intro: string; people: Person[] } = {
  title: 'The Night Crew',
  scribble: 'always here',
  intro: 'Nurses off shift, bakers on their way in, two students avoiding exams and one very loyal lifeguard. They keep the lights on and the water moving.',
  people: [
    { name: 'Beryl Mensah', quote: 'The city sleeps. I do lengths and catch up on the gossip.', media: { src: 'img/reg-margaret.webp', tone: 'tea', alt: 'Portrait of Beryl' } },
    { name: 'Marek Kowalski', quote: 'After a twelve-hour shift, the night lane is the only thing that makes sense.', media: { src: 'img/reg-tomasz.webp', tone: 'green', alt: 'Portrait of Marek' } },
    { name: 'Ananya Nair', quote: 'Best meeting of my evening and nobody brings a slide deck.', media: { src: 'img/reg-priya.webp', tone: 'clay', alt: 'Portrait of Ananya' } },
    { name: 'Gerry Byrne', quote: 'I have missed three Tuesday nights since 2012. Two were blackouts.', media: { src: 'img/reg-joe.webp', tone: 'sand', alt: 'Portrait of Gerry' } },
    { name: 'Carmen Delgado', quote: 'Started coming to avoid late-night doomscrolling. Never looked back.', media: { src: 'img/reg-ines.webp', tone: 'mint', alt: 'Portrait of Carmen' } },
    { name: 'Darius Osei', quote: 'Neon on water is the only thing that shuts my brain up.', media: { src: 'img/reg-kwame.webp', tone: 'tea', alt: 'Portrait of Darius' } },
    { name: 'Hilda Vance', quote: 'I asked them to keep the floodlights on past eleven. Been swimming here since 2009.', media: { src: 'img/reg-elsie.webp', tone: 'green', alt: 'Portrait of Hilda' } },
  ],
};

export const club: {
  headline: string[];
  pull: string;
  aside: { media: MediaItem; text: string };
  lists: { num: string; label: string; items: string[]; more?: string }[];
} = {
  headline: ['After dark,', 'everyone is welcome.'],
  pull: 'lights on at six, lights out at midnight',
  aside: {
    media: { src: 'img/club-huts.webp', tone: 'tea', alt: 'Poolside changing cabins at dusk' },
    text: 'No owners, no shareholders, no velvet rope. Every membership goes back into the lights, the heaters and the tea urn.',
  },
  lists: [
    { num: '01', label: 'On the schedule', items: ['Lights Out Lengths', 'Slow Lane Social', 'Moonlit Mile', 'Silent Swim', 'Friday Late Show'] },
    { num: '02', label: 'Friends of the pool', items: ['Harbour Night Market', 'Cornerstone Tea House', 'St. Jude Night Clinic', 'Canal Roasters'], more: '+ 18 more' },
    { num: '03', label: 'Powered by', items: ['1,100 members', '64 volunteers', '1 temperamental heater'] },
  ],
};

export const fifty: { title: string; intro: string; names: string[]; photos: MediaItem[] } = {
  title: 'The Roll Call',
  intro: 'Thirty-nine regulars and one empty lane.',
  names: [
    'Zara Qureshi', 'Aarav Mehta', 'Beryl Mensah', 'Marek Kowalski', 'Ananya Nair',
    'Gerry Byrne', 'Carmen Delgado', 'Darius Osei', 'Hilda Vance', 'Fatima Siddiqui',
    'Vikram Chatterjee', 'Sana Mirza', 'Rohan Deshmukh', 'Kavita Joshi', 'Tariq Mahmood',
    'Neha Kulkarni', 'Bilal Raza', 'Noor Al-Mansoor', 'Kenji Takahashi', 'Eleanor Finch',
    'Mateo Alvarez', 'Chidi Nwokolo', 'Freya Lindholm', 'Samira Haddad', 'Tomas Novak',
    'Mei-Ling Zhou', 'Declan Gallagher', 'Priyanka Sen', 'Arjun Subramanian', 'Nadia Belkacem',
    'Kieran O’Sullivan', 'Yael Goldstein', 'Sander Lind', 'Tessa Vermeulen', 'Imran Sheikh',
    'Hannah Becker', 'Devika Menon', 'Rafiq Chowdhury', 'Lina Bergman', 'You, next?',
  ],
  // Photos cycle under the cursor while hovering names.
  photos: [
    { src: 'img/fifty-1.webp', tone: 'tea', alt: 'Swimmers resting by the floodlit edge' },
    { src: 'img/fifty-2.webp', tone: 'green', alt: 'Club chalkboard timetable at night' },
    { src: 'img/fifty-3.webp', tone: 'clay', alt: 'Trophies glowing behind glass' },
    { src: 'img/fifty-4.webp', tone: 'mint', alt: 'Two friends stepping down the lit steps' },
    { src: 'img/fifty-5.webp', tone: 'sand', alt: 'Wet footprints under yellow deck lamps' },
  ],
};

export const contact: {
  quote: string[];
  quoteBy: string;
  email: string;
  note: string;
  blocks: { label: string; lines: string[] }[];
  marquee: string;
  legal: string;
  credit: { label: string; name: string; href: string };
} = {
  quote: ['“Midnight is', 'the best', 'lane.”'],
  quoteBy: 'Zara Qureshi, member since 2011',
  email: 'hello@lanenine.example',
  note: 'or just turn up before midnight.',
  blocks: [
    { label: 'The pool', lines: ['Harbour Road', 'Entrance B', 'Open 18:00 – 00:00'] },
    { label: 'The lounge', lines: ['Heated deck, 20 seats', 'Daily 19:00 – 23:00'] },
  ],
  marquee: 'Swim late · Sleep better · Open till midnight · ',
  legal: '© 2026 Lane Nine Swimming Club',
  credit: { label: 'Made by', name: 'ALYANHASSAN', href: '' },
};
