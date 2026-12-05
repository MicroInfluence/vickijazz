import type { Metadata } from "next";
import { StorySection } from "@/components/StorySection";

export const metadata: Metadata = {
  title: "Story & EPK — VICKYJAZZ",
  description:
    "Biography, press acclaim, and the studio story behind VickyJazz and Nocturne, the black American Shorthair muse.",
};

export default function StoryPage() {
  return <StorySection />;
}
