import type { Metadata } from "next";
import { DiscographySection } from "@/components/DiscographySection";

export const metadata: Metadata = {
  title: "Discography",
  description:
    "Explore the official VickiJazz Vinyl Vault: SMILE AGAIN, VICKIJAZZ EP, Bayelsa Sessions, and Early Singles Archive with interactive previews and Spotify streaming.",
  alternates: { canonical: "/discography" },
};

export default function DiscographyPage() {
  return <DiscographySection />;
}
