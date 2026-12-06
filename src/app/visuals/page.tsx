import type { Metadata } from "next";
import { VisualsSection } from "@/components/VisualsSection";

export const metadata: Metadata = {
  title: "Visual Archive",
  description:
    "Monochrome-to-color 35mm contact sheets from live concert arenas and campaign portraits for VickiJazz.",
  alternates: { canonical: "/visuals" },
};

export default function VisualsPage() {
  return <VisualsSection />;
}
