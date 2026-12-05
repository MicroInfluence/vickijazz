import type { Metadata } from "next";
import { TourSection } from "@/components/TourSection";

export const metadata: Metadata = {
  title: "Live Tour — VICKIJAZZ",
  description:
    "VickiJazz Live 2.0 on December 23, 2026 at Obele Street, Bayelsa — packaged by No Stress Entertainment × Inimex Entertainment. Additional live dates coming soon.",
};

export default function TourPage() {
  return <TourSection />;
}
