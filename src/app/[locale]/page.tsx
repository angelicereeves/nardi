import Hero from "@/components/sections/Hero";
import Introduction from "@/components/sections/Introduction";
import Experiences from "@/components/sections/Experiences";
import Booking from "@/components/sections/Booking";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Introduction />
      <Experiences />
      <Booking />
    </main>
  );
}