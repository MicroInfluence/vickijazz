import type { Metadata } from "next";
import { TourSection } from "@/components/TourSection";

export const metadata: Metadata = {
  title: "Live Tour — VICKIJAZZ",
  description:
    "2026 / 2027 live engagements, club residencies, and brass headline dates across Lagos, London, Paris, New York, and Accra.",
};

export default function TourPage() {
  return <TourSection />;
}
