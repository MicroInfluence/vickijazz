import type { Metadata } from "next";
import { BookingSection } from "@/components/BookingSection";

export const metadata: Metadata = {
  title: "Bookings & Press",
  description:
    "Direct management desk at No Stress Entertainment for VickiJazz live concerts, festivals, private galas, press features, and sync licensing.",
  alternates: { canonical: "/bookings" },
};

export default function BookingsPage() {
  return <BookingSection />;
}
