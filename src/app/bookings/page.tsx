import type { Metadata } from "next";
import { BookingSection } from "@/components/BookingSection";

export const metadata: Metadata = {
  title: "Bookings & Press — VICKIJAZZ",
  description:
    "Direct management desk for live concerts, festivals, private galas, press features, and sync licensing.",
};

export default function BookingsPage() {
  return <BookingSection />;
}
