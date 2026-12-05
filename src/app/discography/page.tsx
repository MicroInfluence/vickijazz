import type { Metadata } from "next";
import { DiscographySection } from "@/components/DiscographySection";

export const metadata: Metadata = {
  title: "Discography — VICKIJAZZ",
  description:
    "Explore the VickiJazz Vinyl Vault: Midnight Velvet, Obsidian Notes, Crimson Encore, and Velvet & Static with interactive audio audition.",
};

export default function DiscographyPage() {
  return <DiscographySection />;
}
