import type { Metadata } from "next";
import { StorySection } from "@/components/StorySection";

export const metadata: Metadata = {
  title: "Story & EPK",
  description:
    "Biography, press acclaim, and official EPK for VickiJazz managed by No Stress Entertainment.",
  alternates: { canonical: "/story" },
};

export default function StoryPage() {
  return <StorySection />;
}
