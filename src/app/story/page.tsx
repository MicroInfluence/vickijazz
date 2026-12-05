import type { Metadata } from "next";
import { StorySection } from "@/components/StorySection";

export const metadata: Metadata = {
  title: "Story & EPK — VICKIJAZZ",
  description:
    "Biography, press acclaim, and the studio story behind VickiJazz and Nocturne, the black American Shorthair muse.",
};

export default function StoryPage() {
  return <StorySection />;
}
