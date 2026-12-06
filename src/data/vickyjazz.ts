export interface Track {
  id: string;
  number: string;
  title: string;
  duration: string;
  bpm: number;
  key: string;
  featuring?: string;
  audioSrc: string;
  spotifyTrackUrl?: string;
}

export interface Album {
  id: string;
  catalogNo: string;
  title: string;
  subtitle: string;
  year: string;
  format: string;
  coverImage: string;
  vinylAccent: string;
  runtime: string;
  producer: string;
  recordedAt: string;
  linerNotes: string;
  spotifyEmbedUrl: string;
  streaming: {
    spotify: string;
    appleMusic: string;
    youtubeMusic: string;
    youtube: string;
    audiomack: string;
  };
  tracks: Track[];
}

export interface TicketTier {
  name: string;
  price: string;
  amount: number;
  note?: string;
}

export interface TourDate {
  id: string;
  title: string;
  date: string;
  monthYear: string;
  city: string;
  country: string;
  venue: string;
  redCarpetTime?: string;
  mainEventTime?: string;
  billing: string;
  presenter?: string;
  inquiriesPhone?: string;
  poster?: string;
  ticketUrl?: string;
  ticketTiers?: TicketTier[];
  status: "TICKETS" | "FEW LEFT" | "SOLD OUT" | "RSVP";
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  credit: string;
  year: string;
  image: string;
  aspect: "portrait" | "landscape" | "square";
  featured?: boolean;
}

export const SPOTIFY_ARTIST_ID = "3VWTPcscdzb8CFByY7AiR6";

export const ARTIST_LINKS = {
  spotify: "https://open.spotify.com/artist/3VWTPcscdzb8CFByY7AiR6",
  appleMusic: "https://music.apple.com/ng/artist/vickijazz/1625957314",
  youtubeMusic: "https://music.youtube.com/channel/UCtFOO7Tkht23TUOHZ7y5WHA",
  youtube: "https://www.youtube.com/@Realvickijazz",
  audiomack: "https://audiomack.com/vickijazz",
  instagram: "https://www.instagram.com/realvickijazz/",
};

export const ARTIST_PROFILE = {
  name: "VICKIJAZZ",
  tagline: "Afro-Fusion, Midnight Soul & Live Stage Energy",
  location: "Lagos · Bayelsa",
  museName: "Nocturne",
  museBreed: "Black American Shorthair",
  heroPhoto: "/images/vickyjazz-live-hero.jpg",
  heroCredit: "PhotosBySammie-TM",
  pressPortrait: "/images/gallery/portrait-closeup.jpg",
  pressPortraitCredit: "Greatman",
  heroVideo: "/video/hero-noir.mp4",
  heroVideoWebm: "/video/hero-noir.webm",
  heroVideoPoster: "/images/gallery-studio-session.jpg",
  catReferencePhoto: "/images/black-cat-ref.jpg",
  bookingEmail: "bookings@vickijazz.music",
  pressEmail: "press@vickijazz.music",
  management: "No Stress Entertainment",
  bioLead:
    "VickiJazz bridges kinetic Afro-fusion, velvet soul vocals, and live stage communion, delivering hypnotic records and high-voltage performances managed by No Stress Entertainment.",
  bioParagraphs: [
    "From early cult favorites like Far Away, Monalisa, Amen, and Lowkey to the breakout momentum of Bayelsa and its remix with T-Classic, VickiJazz builds every song around warm melodies, honest lyricism, and undeniable live bounce.",
    "His self-titled 2024 project VICKIJAZZ EP (featuring Lion, Celebration, Butterflies, and Don't Care) cemented his signature palette, leading directly into 2026's radiant single SMILE AGAIN.",
    "Always present in the late-night studio world is Nocturne, the sleek black American Shorthair cat whose golden-amber eyes and nocturnal poise anchor the visual emblem of the VickiJazz archive.",
  ],
  pressQuotes: [
    {
      quote:
        "VickiJazz turns a crowded hall into an electric after-hours sanctuary within four bars: effortless voice, live bounce, zero filler.",
      publication: "THE NOCTURNE REVIEW",
    },
    {
      quote:
        "From Butterflies to Bayelsa, the VICKIJAZZ EP lands with lush rhythmic discipline and instant replay gravity.",
      publication: "AFRO-SOUL & BRASS QUARTERLY",
    },
    {
      quote:
        "With SMILE AGAIN, VickiJazz sharpens monochrome restraint and joyful stage fire into a sound unmistakably his own.",
      publication: "MIDNIGHT FREQUENCIES",
    },
  ],
  stats: [
    { label: "CATALOG CHAPTERS", value: "04" },
    { label: "OFFICIAL RELEASES", value: "12 TRACKS" },
    { label: "LIVE MANAGEMENT", value: "NSE" },
    { label: "LATEST SINGLE", value: "2026" },
  ],
  socials: [
    { label: "Spotify", href: ARTIST_LINKS.spotify },
    { label: "Apple Music", href: ARTIST_LINKS.appleMusic },
    { label: "YouTube Music", href: ARTIST_LINKS.youtubeMusic },
    { label: "YouTube", href: ARTIST_LINKS.youtube },
    { label: "Audiomack", href: ARTIST_LINKS.audiomack },
    { label: "Instagram", href: ARTIST_LINKS.instagram },
  ],
};

export const ALBUMS: Album[] = [
  {
    id: "smile-again",
    catalogNo: "VJ-004",
    title: "SMILE AGAIN",
    subtitle: "SINGLE · 2026 FLAGSHIP RELEASE",
    year: "2026",
    format: "Digital Master · Streaming",
    coverImage: "/images/releases/smile-again.jpg",
    vinylAccent: "#e10600",
    runtime: "02:59",
    producer: "VickiJazz · No Stress Entertainment",
    recordedAt: "Lagos Studio Sessions · Feb 2026",
    linerNotes:
      "Released February 20, 2026, SMILE AGAIN opens VickiJazz's newest chapter, fusing luminous Afro-soul phrasing, crisp percussion, and warm nocturnal groove built for midnight drives and mainstage singalongs.",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/track/5eySGRL71bhIUr033S9KB9?utm_source=generator&theme=0",
    streaming: {
      spotify: "https://open.spotify.com/track/5eySGRL71bhIUr033S9KB9",
      appleMusic: "https://music.apple.com/ng/album/smile-again/1877264781?i=1877264782",
      youtubeMusic: ARTIST_LINKS.youtubeMusic,
      youtube: ARTIST_LINKS.youtube,
      audiomack: ARTIST_LINKS.audiomack,
    },
    tracks: [
      {
        id: "sa-1",
        number: "01",
        title: "SMILE AGAIN",
        duration: "2:59",
        bpm: 102,
        key: "Official 2026 Single",
        audioSrc: "/audio/previews/smile-again.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/5eySGRL71bhIUr033S9KB9",
      },
    ],
  },
  {
    id: "vickijazz-ep",
    catalogNo: "VJ-003",
    title: "VICKIJAZZ EP",
    subtitle: "EP · 5-TRACK SIGNATURE PROJECT",
    year: "2024",
    format: "5-Track EP · Digital & Live Set",
    coverImage: "/images/releases/vickijazz-ep.jpg",
    vinylAccent: "#f5a623",
    runtime: "14:13",
    producer: "VickiJazz · No Stress Entertainment",
    recordedAt: "Released November 1, 2024",
    linerNotes:
      "VickiJazz's self-titled 5-track statement, moving seamlessly from the bold opening pulse of LION and the euphoria of CELEBRATION into the silky intimacy of BUTTERFLIES, DON'T CARE, and the T-Classic-assisted BAYELSA Remix.",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/artist/3VWTPcscdzb8CFByY7AiR6?utm_source=generator&theme=0",
    streaming: {
      spotify: ARTIST_LINKS.spotify,
      appleMusic: "https://music.apple.com/ng/album/vickijazz-ep/1871704791",
      youtubeMusic: ARTIST_LINKS.youtubeMusic,
      youtube: ARTIST_LINKS.youtube,
      audiomack: ARTIST_LINKS.audiomack,
    },
    tracks: [
      {
        id: "ep-1",
        number: "01",
        title: "LION",
        duration: "2:45",
        bpm: 108,
        key: "VICKIJAZZ EP",
        audioSrc: "/audio/previews/lion.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/1I8kI3bh1CbDo4JYhNiVxm",
      },
      {
        id: "ep-2",
        number: "02",
        title: "CELEBRATION",
        duration: "3:24",
        bpm: 112,
        key: "VICKIJAZZ EP",
        audioSrc: "/audio/previews/celebration.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/01xC4Y0MJ5MTAV2vRfChTI",
      },
      {
        id: "ep-3",
        number: "03",
        title: "BUTTERFLIES",
        duration: "2:45",
        bpm: 98,
        key: "VICKIJAZZ EP",
        audioSrc: "/audio/previews/butterflies.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/2oFoj7JgBlNSpOmzrj5kZl",
      },
      {
        id: "ep-4",
        number: "04",
        title: "DON'T CARE",
        duration: "2:40",
        bpm: 104,
        key: "VICKIJAZZ EP",
        audioSrc: "/audio/previews/dont-care.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/2PQKMoWDojBQK6ICtEfKU6",
      },
      {
        id: "ep-5",
        number: "05",
        title: "BAYELSA (Remix)",
        duration: "2:39",
        bpm: 106,
        key: "VICKIJAZZ EP",
        featuring: "T-Classic",
        audioSrc: "/audio/previews/bayelsa-remix.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/04LaOikIO6KdfEangKwUBf",
      },
    ],
  },
  {
    id: "bayelsa-sessions",
    catalogNo: "VJ-002",
    title: "BAYELSA SESSIONS",
    subtitle: "SINGLES COLLECTION · ORIGINAL, REMIX & ACOUSTIC",
    year: "2023–24",
    format: "3-Edition Singles Suite",
    coverImage: "/images/releases/bayelsa.jpg",
    vinylAccent: "#e10600",
    runtime: "07:06",
    producer: "VickiJazz · No Stress Entertainment",
    recordedAt: "Bayelsa & Lagos Sessions · 2023–2024",
    linerNotes:
      "The breakthrough anthem that ignited VickiJazz's crowd-favorite live moments, collected across the 2023 original single, the electric 2024 Remix featuring T-Classic, and the stripped-back Acoustic edition.",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/track/1JsVsZ5pU8aHCNmMYcrgkc?utm_source=generator&theme=0",
    streaming: {
      spotify: "https://open.spotify.com/track/1JsVsZ5pU8aHCNmMYcrgkc",
      appleMusic: "https://music.apple.com/ng/album/bayelsa/1701955673?i=1701955675",
      youtubeMusic: ARTIST_LINKS.youtubeMusic,
      youtube: ARTIST_LINKS.youtube,
      audiomack: ARTIST_LINKS.audiomack,
    },
    tracks: [
      {
        id: "by-1",
        number: "01",
        title: "Bayelsa",
        duration: "2:22",
        bpm: 106,
        key: "Original Single · 2023",
        audioSrc: "/audio/previews/bayelsa.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/1JsVsZ5pU8aHCNmMYcrgkc",
      },
      {
        id: "by-2",
        number: "02",
        title: "BAYELSA (Remix)",
        duration: "2:39",
        bpm: 106,
        key: "Remix Single · 2024",
        featuring: "T-Classic",
        audioSrc: "/audio/previews/bayelsa-remix.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/04LaOikIO6KdfEangKwUBf",
      },
      {
        id: "by-3",
        number: "03",
        title: "Bayelsa (Acoustic)",
        duration: "2:05",
        bpm: 96,
        key: "Acoustic Session · 2024",
        audioSrc: "/audio/previews/bayelsa-acoustic.m4a",
      },
    ],
  },
  {
    id: "early-singles",
    catalogNo: "VJ-001",
    title: "EARLY ARCHIVE",
    subtitle: "FOUNDATION SINGLES · 2019–2022",
    year: "2019–22",
    format: "4-Single Archive Anthology",
    coverImage: "/images/releases/early-singles.jpg",
    vinylAccent: "#f5f4f0",
    runtime: "08:42",
    producer: "VickiJazz",
    recordedAt: "Archive Sessions · 2019–2022",
    linerNotes:
      "The foundational singles that shaped VickiJazz's vocal identity, spanning the sleek minimalism of Lowkey (2022), the soulful conviction of Amen (2021), Monalisa (2020), and debut gem Far Away (2019).",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/track/5v9bJCXc4xF1W5Kyzefbdf?utm_source=generator&theme=0",
    streaming: {
      spotify: "https://open.spotify.com/track/5v9bJCXc4xF1W5Kyzefbdf",
      appleMusic: ARTIST_LINKS.appleMusic,
      youtubeMusic: ARTIST_LINKS.youtubeMusic,
      youtube: ARTIST_LINKS.youtube,
      audiomack: ARTIST_LINKS.audiomack,
    },
    tracks: [
      {
        id: "ea-1",
        number: "01",
        title: "Lowkey",
        duration: "1:15",
        bpm: 96,
        key: "Single · 2022",
        audioSrc: "/audio/previews/lowkey.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/5v9bJCXc4xF1W5Kyzefbdf",
      },
      {
        id: "ea-2",
        number: "02",
        title: "Amen",
        duration: "2:22",
        bpm: 100,
        key: "Single · 2021",
        audioSrc: "/audio/previews/amen.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/4wxymfItP7dA0RhIm4EnN1",
      },
      {
        id: "ea-3",
        number: "03",
        title: "Monalisa",
        duration: "1:27",
        bpm: 104,
        key: "Single · 2020",
        audioSrc: "/audio/previews/monalisa.m4a",
      },
      {
        id: "ea-4",
        number: "04",
        title: "Far Away",
        duration: "3:38",
        bpm: 94,
        key: "Single · 2019",
        audioSrc: "/audio/previews/far-away.mp3",
        spotifyTrackUrl: "https://open.spotify.com/track/1kQyt7eOHkPP2WjfI9tkFg",
      },
    ],
  },
];

export const TOUR_DATES: TourDate[] = [
  {
    id: "vickijazz-live-2",
    title: "VICKIJAZZ LIVE 2.0",
    date: "23",
    monthYear: "DEC 2026",
    city: "Bayelsa",
    country: "NG",
    venue: "Cherryl Lounge, Nikton Road, Kpansia, Yenagoa, Bayelsa State",
    redCarpetTime: "5:30 PM",
    mainEventTime: "6:00 PM",
    billing: "Headline Live Concert · Full Live Band & Special Guests",
    presenter: "Packaged by No Stress Ent. × Inimex Ent.",
    inquiriesPhone: "+234 803 0834 373",
    poster: "/images/event-vickijazz-live-2.jpg",
    ticketUrl: "https://nostressentertainment.com/events/vickijazz-live-2",
    ticketTiers: [
      { name: "Regular", price: "₦5,000", amount: 5000, note: "Standard Entry" },
      { name: "VIP", price: "₦20,000", amount: 20000, note: "VIP Access" },
      { name: "Table for 4", price: "₦100,000", amount: 100000, note: "Reserved Table" },
    ],
    status: "TICKETS",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "In the Frame",
    caption: "High-contrast monochrome stage frame capturing VickiJazz mid-set.",
    credit: "PhotosBySammie-TM",
    year: "2026",
    image: "/images/gallery/live-noir-bw.jpg",
    aspect: "portrait",
    featured: true,
  },
  {
    id: "gal-2",
    title: "Live Brass & Rhythm Section",
    caption: "VickiJazz locking in on stage alongside live horns, saxophone, and electric bass.",
    credit: "No Stress Entertainment",
    year: "2026",
    image: "/images/gallery/live-brass-band.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-3",
    title: "Live in the Spotlight",
    caption: "VickiJazz commanding the stage with full live band and crowd energy.",
    credit: "PhotosBySammie-TM",
    year: "2026",
    image: "/images/vickyjazz-live-hero.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-4",
    title: "MEAK 2025: The Impact Edition",
    caption: "Live vocal spotlight performance from the MEAK 2025 Impact Edition.",
    credit: "Sammie_Tm",
    year: "2025",
    image: "/images/gallery/live-meak-2025.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-5",
    title: "Stage Command",
    caption: "Fist raised under warm stage beams during the climax of the live set.",
    credit: "Live Stage Archive",
    year: "2026",
    image: "/images/gallery/live-fist-raised.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-6",
    title: "Press Portrait Study",
    caption: "Close-up editorial press portrait from the 2026 visual campaign.",
    credit: "Greatman",
    year: "2026",
    image: "/images/gallery/portrait-closeup.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-7",
    title: "Front Row Communion",
    caption: "Up close at the barricade connecting directly with the front row.",
    credit: "Live Stage Archive",
    year: "2026",
    image: "/images/gallery/live-white-vest.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-8",
    title: "Mid-Verse",
    caption: "Raw live vocal delivery in stripped-back obsidian stage lighting.",
    credit: "Stage Archive",
    year: "2025",
    image: "/images/gallery/live-black-tee.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-9",
    title: "Blue Tile Study I",
    caption: "Kinetic editorial movement frame from the 2026 campaign shoot.",
    credit: "Editorial Shoot",
    year: "2026",
    image: "/images/gallery/editorial-pool-motion.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-10",
    title: "Blue Tile Study II",
    caption: "Signature back-profile portrait from the 2026 campaign shoot.",
    credit: "Editorial Shoot",
    year: "2026",
    image: "/images/gallery/editorial-pool-cross.jpg",
    aspect: "portrait",
  },
];
