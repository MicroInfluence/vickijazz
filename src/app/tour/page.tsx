import type { Metadata } from "next";
import { TourSection } from "@/components/TourSection";

export const metadata: Metadata = {
  title: "Live Tour",
  description:
    "VickiJazz Live 2.0 on December 23, 2026 at Obele Street, Bayelsa, packaged by No Stress Entertainment × Inimex Entertainment. Additional live dates coming soon.",
  alternates: { canonical: "/tour" },
};

export default function TourPage() {
  return <TourSection />;
}
