import type { Metadata } from "next";
import { VisualsSection } from "@/components/VisualsSection";

export const metadata: Metadata = {
  title: "Visual Archive — VICKYJAZZ",
  description:
    "Monochrome-to-color 35mm contact sheets from live concert arenas and midnight studio tracking sessions.",
};

export default function VisualsPage() {
  return <VisualsSection />;
}
