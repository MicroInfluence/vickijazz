import type { Metadata } from "next";
import { TourSection } from "@/components/TourSection";

export const metadata: Metadata = {
  title: "Live Tour",
  description:
    "VickiJazz Live 2.0 on December 23, 2026 at Cherryl Lounge, Nikton Road, Kpansia, Yenagoa, Bayelsa State. Red Carpet 5:30 PM, Main Event 6:00 PM. Regular ₦5,000, VIP ₦20,000, Table for 4 ₦100,000.",
  alternates: { canonical: "/tour" },
};

export default function TourPage() {
  return <TourSection />;
}
