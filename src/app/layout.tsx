import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { VickyJazzExperience } from "@/components/VickyJazzExperience";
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
  title: "VICKIJAZZ — Official Archive, Discography & Live Experience",
  description:
    "The official digital archive of VickiJazz. Explore multi-album neo-jazz and soul discography, live stage visuals, tour dates, and an interactive 3D studio experience.",
  keywords: ["VickiJazz", "Jazz", "Neo-Soul", "Discography", "Live Music", "Albums", "EPK"],
  openGraph: {
    title: "VICKIJAZZ — Official Archive & Discography",
    description:
      "Official catalog of VickiJazz managed by No Stress Entertainment. Stream SMILE AGAIN, VICKIJAZZ — EP, Bayelsa, Butterflies, and live archives.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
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
      <body className="min-h-screen bg-[#050505] text-[#f5f4f0] selection:bg-[#e10600] selection:text-[#f5f4f0] overflow-x-hidden">
        <VickyJazzExperience>{children}</VickyJazzExperience>
      </body>
    </html>
  );
}
