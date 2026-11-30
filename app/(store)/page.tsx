import type { Metadata } from "next";
import Home from "@/views/Home/Home";

export const metadata: Metadata = {
  title: "Find your kind of time",
  description:
    "Discover your next everyday icon at Fazli Watch House. Explore Titan, Fastrack and Casio watches in a store with a little retro soul.",
};

export default function HomePage() {
  return <Home />;
}
