export interface Track {
  id: string;
  number: string;
  title: string;
  duration: string;
  bpm: number;
  key: string;
  featuring?: string;
  audioSrc: string;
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
  streaming: {
    spotify: string;
    appleMusic: string;
    youtube: string;
    audiomack: string;
  };
  tracks: Track[];
}

export interface TourDate {
  id: string;
  date: string;
  monthYear: string;
  city: string;
  country: string;
  venue: string;
  billing: string;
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

export const ARTIST_PROFILE = {
  name: "VICKYJAZZ",
  tagline: "Midnight Soul, Modern Jazz & Velvet Brass",
  location: "Lagos · London · New York",
  museName: "Nocturne",
  museBreed: "Black American Shorthair",
  heroPhoto: "/images/vickyjazz-live-hero.jpg",
  heroCredit: "PhotosBySammie-TM",
  heroVideo: "/video/hero-noir.mp4",
  heroVideoWebm: "/video/hero-noir.webm",
  heroVideoPoster: "/images/gallery-studio-session.jpg",
  catReferencePhoto: "/images/black-cat-ref.jpg",
  bookingEmail: "bookings@vickyjazz.music",
  pressEmail: "press@vickyjazz.music",
  management: "Obsidian Note Management",
  bioLead:
    "VickyJazz sits at the intersection of late-night acoustic jazz, kinetic Afro-soul vocals, and analog cinema—commanding intimate clubs and festival mainstages with unmistakable warmth and electric poise.",
  bioParagraphs: [
    "Raised on smoked-out horn records, live percussion, and modern soul arrangements, VickyJazz crafts albums meant to be experienced from first needle-drop to last resonance. Every live set is built with a tight rhythm section—live brass, Rhodes, upright bass, and unscripted audience communion.",
    "Across four studio and live releases—from the raw tape-hiss minimalism of Velvet & Static to the lush midnight orchestration of Midnight Velvet—his sonic signature stays disciplined: deep shadow, stark honesty, and sudden bursts of crimson heat.",
    "Always present in the studio booth is Nocturne, his sleek black American Shorthair cat—whose amber gaze and quiet midnight presence inspired the visual emblem behind the VickyJazz archive.",
  ],
  pressQuotes: [
    {
      quote:
        "A rare live vocalist who turns a crowded hall into a velvet after-hours sanctuary within four bars.",
      publication: "THE NOCTURNE REVIEW",
    },
    {
      quote:
        "Obsidian Notes feels pressed straight onto heavyweight wax—cinematic, disciplined, and dangerously replayable.",
      publication: "SOUL & BRASS QUARTERLY",
    },
    {
      quote:
        "Few contemporary bandleaders balance monochrome restraint and ecstatic stage energy like VickyJazz.",
      publication: "MIDNIGHT FREQUENCIES",
    },
  ],
  stats: [
    { label: "STUDIO & LIVE ALBUMS", value: "04" },
    { label: "ORIGINAL COMPOSITIONS", value: "38" },
    { label: "HEADLINE RESIDENCIES", value: "14 CITIES" },
    { label: "ANALOG PRESSINGS", value: "180G WAX" },
  ],
  socials: [
    { label: "Spotify", href: "/discography" },
    { label: "Apple Music", href: "/discography" },
    { label: "Instagram", href: "/visuals" },
    { label: "YouTube", href: "/visuals" },
    { label: "Audiomack", href: "/discography" },
  ],
};

export const ALBUMS: Album[] = [
  {
    id: "midnight-velvet",
    catalogNo: "VJ-004",
    title: "MIDNIGHT VELVET",
    subtitle: "LP · Analog Ribbon Session",
    year: "2026",
    format: "12\" 180g Vinyl / Digital Master",
    coverImage: "/images/album-midnight-velvet.jpg",
    vinylAccent: "#e10600",
    runtime: "42:18",
    producer: "VickyJazz & K. Adeyemi",
    recordedAt: "Studio Noir, Lagos & Abbey Annex, London",
    linerNotes:
      "Tracked live to 2-inch tape past midnight using a single vintage ribbon microphone for lead vocals. Midnight Velvet blends hushed Rhodes harmonies, walking upright bass, and soaring horn swells into a nocturnal portrait of longing and grace.",
    streaming: {
      spotify: "https://open.spotify.com",
      appleMusic: "https://music.apple.com",
      youtube: "https://music.youtube.com",
      audiomack: "https://audiomack.com",
    },
    tracks: [
      {
        id: "mv-1",
        number: "01",
        title: "Midnight Velvet (Intro)",
        duration: "3:48",
        bpm: 84,
        key: "D Minor",
        audioSrc: "/audio/midnight-velvet.wav",
      },
      {
        id: "mv-2",
        number: "02",
        title: "Amber Eyes in the Booth",
        duration: "4:32",
        bpm: 92,
        key: "F Minor",
        audioSrc: "/audio/obsidian-notes.wav",
      },
      {
        id: "mv-3",
        number: "03",
        title: "Crimson Over Eko",
        duration: "5:04",
        bpm: 104,
        key: "E Minor",
        featuring: "Seye Horns",
        audioSrc: "/audio/crimson-encore.wav",
      },
      {
        id: "mv-4",
        number: "04",
        title: "Smoke on the Rhodes",
        duration: "4:16",
        bpm: 78,
        key: "C Minor",
        audioSrc: "/audio/velvet-static.wav",
      },
      {
        id: "mv-5",
        number: "05",
        title: "Slow Burn Interlude",
        duration: "2:55",
        bpm: 84,
        key: "D Minor",
        audioSrc: "/audio/midnight-velvet.wav",
      },
      {
        id: "mv-6",
        number: "06",
        title: "Last Train to Victoria Island",
        duration: "5:41",
        bpm: 92,
        key: "F Minor",
        audioSrc: "/audio/obsidian-notes.wav",
      },
    ],
  },
  {
    id: "obsidian-notes",
    catalogNo: "VJ-003",
    title: "OBSIDIAN NOTES",
    subtitle: "LP · The Black Cat Suite",
    year: "2025",
    format: "Gatefold Collector Vinyl / Streaming",
    coverImage: "/images/album-obsidian-notes.jpg",
    vinylAccent: "#f5a623",
    runtime: "39:44",
    producer: "VickyJazz",
    recordedAt: "Obsidian Room, Victoria Island",
    linerNotes:
      "Named after the quiet, prowling elegance of VickyJazz's black American Shorthair companion, Obsidian Notes is an atmospheric instrumental-and-vocal suite built around crisp brushed drums, dark upright basslines, and hypnotic late-night melodies.",
    streaming: {
      spotify: "https://open.spotify.com",
      appleMusic: "https://music.apple.com",
      youtube: "https://music.youtube.com",
      audiomack: "https://audiomack.com",
    },
    tracks: [
      {
        id: "on-1",
        number: "01",
        title: "Nocturne's Prowl",
        duration: "4:12",
        bpm: 92,
        key: "F Minor",
        audioSrc: "/audio/obsidian-notes.wav",
      },
      {
        id: "on-2",
        number: "02",
        title: "Wax & Shadow",
        duration: "4:45",
        bpm: 84,
        key: "D Minor",
        audioSrc: "/audio/midnight-velvet.wav",
      },
      {
        id: "on-3",
        number: "03",
        title: "Velvet Silhouette",
        duration: "3:58",
        bpm: 78,
        key: "C Minor",
        audioSrc: "/audio/velvet-static.wav",
      },
      {
        id: "on-4",
        number: "04",
        title: "Strobe on 33 RPM",
        duration: "5:10",
        bpm: 104,
        key: "E Minor",
        featuring: "Tobi Quartet",
        audioSrc: "/audio/crimson-encore.wav",
      },
      {
        id: "on-5",
        number: "05",
        title: "Quiet Hours (Outro)",
        duration: "4:29",
        bpm: 78,
        key: "C Minor",
        audioSrc: "/audio/velvet-static.wav",
      },
    ],
  },
  {
    id: "crimson-encore",
    catalogNo: "VJ-002",
    title: "CRIMSON ENCORE",
    subtitle: "LIVE LP · Uncut Concert Recording",
    year: "2024",
    format: "Double Live Vinyl / Concert Film",
    coverImage: "/images/album-crimson-encore.jpg",
    vinylAccent: "#e10600",
    runtime: "54:06",
    producer: "VickyJazz Live Ensemble",
    recordedAt: "The Grand Hall, Lagos (Sold-Out Show)",
    linerNotes:
      "Captured in a single electric take in front of an ecstatic standing-room crowd. Zero overdubs—just raw stage microphones, sweating brass, call-and-response vocals, and the unforgettable energy that defines a VickyJazz live show.",
    streaming: {
      spotify: "https://open.spotify.com",
      appleMusic: "https://music.apple.com",
      youtube: "https://music.youtube.com",
      audiomack: "https://audiomack.com",
    },
    tracks: [
      {
        id: "ce-1",
        number: "01",
        title: "Stage Lights Up (Live)",
        duration: "5:18",
        bpm: 104,
        key: "E Minor",
        audioSrc: "/audio/crimson-encore.wav",
      },
      {
        id: "ce-2",
        number: "02",
        title: "Hands to the Ceiling",
        duration: "6:02",
        bpm: 92,
        key: "F Minor",
        audioSrc: "/audio/obsidian-notes.wav",
      },
      {
        id: "ce-3",
        number: "03",
        title: "Monochrome Soul Medley",
        duration: "7:24",
        bpm: 84,
        key: "D Minor",
        audioSrc: "/audio/midnight-velvet.wav",
      },
      {
        id: "ce-4",
        number: "04",
        title: "Crimson Encore (Final Bow)",
        duration: "5:50",
        bpm: 104,
        key: "E Minor",
        audioSrc: "/audio/crimson-encore.wav",
      },
    ],
  },
  {
    id: "velvet-static",
    catalogNo: "VJ-001",
    title: "VELVET & STATIC",
    subtitle: "DEBUT LP · Reel-to-Reel Tape Archive",
    year: "2023",
    format: "Limited Edition Cassette & Vinyl",
    coverImage: "/images/album-velvet-static.jpg",
    vinylAccent: "#f5f4f0",
    runtime: "36:50",
    producer: "VickyJazz",
    recordedAt: "Home Studio Analog Tape Rig",
    linerNotes:
      "The debut statement that introduced VickyJazz's distinct noir-jazz language. Built on an Otari quarter-inch tape deck, close-mic'd upright piano, and understated vocal phrasing that rewards headphones at 2 a.m.",
    streaming: {
      spotify: "https://open.spotify.com",
      appleMusic: "https://music.apple.com",
      youtube: "https://music.youtube.com",
      audiomack: "https://audiomack.com",
    },
    tracks: [
      {
        id: "vs-1",
        number: "01",
        title: "Tape Roll 01 (REC)",
        duration: "3:44",
        bpm: 78,
        key: "C Minor",
        audioSrc: "/audio/velvet-static.wav",
      },
      {
        id: "vs-2",
        number: "02",
        title: "White Keys, Black Ink",
        duration: "4:21",
        bpm: 84,
        key: "D Minor",
        audioSrc: "/audio/midnight-velvet.wav",
      },
      {
        id: "vs-3",
        number: "03",
        title: "Static Between Measures",
        duration: "4:55",
        bpm: 92,
        key: "F Minor",
        audioSrc: "/audio/obsidian-notes.wav",
      },
      {
        id: "vs-4",
        number: "04",
        title: "Sign-Off at Dawn",
        duration: "5:08",
        bpm: 78,
        key: "C Minor",
        audioSrc: "/audio/velvet-static.wav",
      },
    ],
  },
];

export const TOUR_DATES: TourDate[] = [
  {
    id: "tour-1",
    date: "14",
    monthYear: "DEC 2026",
    city: "Lagos",
    country: "NG",
    venue: "Terra Kulture Arena · Midnight Velvet Live",
    billing: "Headline Full Brass Ensemble",
    status: "FEW LEFT",
  },
  {
    id: "tour-2",
    date: "22",
    monthYear: "JAN 2027",
    city: "London",
    country: "UK",
    venue: "Ronnie Scott's Jazz Club",
    billing: "Two-Night Late Residency",
    status: "TICKETS",
  },
  {
    id: "tour-3",
    date: "08",
    monthYear: "FEB 2027",
    city: "Paris",
    country: "FR",
    venue: "New Morning",
    billing: "Obsidian Notes Quartet",
    status: "TICKETS",
  },
  {
    id: "tour-4",
    date: "27",
    monthYear: "FEB 2027",
    city: "New York",
    country: "US",
    venue: "Blue Note Greenwich Village",
    billing: "After-Hours Showcase",
    status: "RSVP",
  },
  {
    id: "tour-5",
    date: "19",
    monthYear: "MAR 2027",
    city: "Accra",
    country: "GH",
    venue: "Republic Bar & Courtyard",
    billing: "Special Unplugged Set",
    status: "SOLD OUT",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Live in the Spotlight",
    caption: "VickyJazz commanding the stage with live band & crowd energy.",
    credit: "PhotosBySammie-TM",
    year: "2026",
    image: "/images/vickyjazz-live-hero.jpg",
    aspect: "portrait",
    featured: true,
  },
  {
    id: "gal-2",
    title: "Late-Night Booth Session",
    caption: "Grand piano, brass horn, and crimson tally light during Midnight Velvet tracking.",
    credit: "Studio Noir Archive",
    year: "2026",
    image: "/images/gallery-studio-session.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-3",
    title: "Crimson Encore — Stage Haze",
    caption: "Uncut concert atmosphere under overhead white & crimson beams.",
    credit: "VickyJazz Visuals",
    year: "2024",
    image: "/images/album-crimson-encore.jpg",
    aspect: "square",
  },
  {
    id: "gal-4",
    title: "Nocturne at 33 RPM",
    caption: "The black American Shorthair muse beside the studio reference turntable.",
    credit: "Obsidian Press Kit",
    year: "2025",
    image: "/images/album-obsidian-notes.jpg",
    aspect: "square",
  },
  {
    id: "gal-5",
    title: "Analog Quarter-Inch Study",
    caption: "Otari tape reels and console faders from the Velvet & Static sessions.",
    credit: "Archive 001",
    year: "2023",
    image: "/images/album-velvet-static.jpg",
    aspect: "square",
  },
];
