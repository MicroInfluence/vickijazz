import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { VickyJazzExperience } from "@/components/VickyJazzExperience";
import { ARTIST_LINKS, ARTIST_PROFILE, TOUR_DATES } from "@/data/vickyjazz";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Official Music, Live Shows & Archive`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "VickiJazz",
    "VickiJazz Music",
    "VickiJazz Live 2.0",
    "No Stress Entertainment",
    "SMILE AGAIN",
    "Bayelsa",
    "Afro-Fusion",
    "Nigerian Music",
    "Lagos Live Music",
    "EPK",
  ],
  authors: [
    { name: ARTIST_PROFILE.management },
    { name: "MicroInfluence", url: "https://microinfluence.com.ng" },
  ],
  creator: "MicroInfluence",
  publisher: ARTIST_PROFILE.management,
  category: "music",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Official Music, Live Shows & Archive`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "VICKIJAZZ Official Music, Live Shows & Archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Official Music, Live Shows & Archive`,
    description: SITE_DESCRIPTION,
    images: ["/twitter-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const upcomingEvent = TOUR_DATES[0];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MusicGroup",
      name: "VickiJazz",
      alternateName: "VICKIJAZZ",
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      description: SITE_DESCRIPTION,
      genre: ["Afro-fusion", "Afrobeats", "Soul", "Jazz"],
      sameAs: Object.values(ARTIST_LINKS),
      foundingLocation: {
        "@type": "Place",
        name: "Nigeria",
      },
    },
    ...(upcomingEvent
      ? [
          {
            "@type": "MusicEvent",
            name: upcomingEvent.title,
            doorTime: "2026-12-23T17:30:00+01:00",
            startDate: "2026-12-23T18:00:00+01:00",
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode:
              "https://schema.org/OfflineEventAttendanceMode",
            image: `${SITE_URL}${upcomingEvent.poster || "/opengraph-image"}`,
            location: {
              "@type": "Place",
              name: "Cherryl Lounge",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Nikton Road, Kpansia",
                addressLocality: "Yenagoa",
                addressRegion: "Bayelsa State",
                addressCountry: "NG",
              },
            },
            performer: {
              "@type": "MusicGroup",
              name: "VickiJazz",
            },
            organizer: {
              "@type": "Organization",
              name: "No Stress Entertainment",
              url: "https://nostressentertainment.com",
            },
            ...(upcomingEvent.ticketUrl
              ? {
                  url: upcomingEvent.ticketUrl,
                  offers: upcomingEvent.ticketTiers
                    ? upcomingEvent.ticketTiers.map((tier) => ({
                        "@type": "Offer",
                        name: tier.name,
                        price: tier.amount,
                        priceCurrency: "NGN",
                        url: upcomingEvent.ticketUrl,
                        availability: "https://schema.org/InStock",
                      }))
                    : {
                        "@type": "Offer",
                        url: upcomingEvent.ticketUrl,
                        availability: "https://schema.org/InStock",
                      },
                }
              : {}),
          },
        ]
      : []),
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark scroll-smooth antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/nocturne-cutout.png"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-screen bg-[#050505] text-[#f5f4f0] selection:bg-[#e10600] selection:text-[#f5f4f0] overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <VickyJazzExperience>{children}</VickyJazzExperience>
      </body>
    </html>
  );
}
