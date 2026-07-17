import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Gallery } from "@/components/Gallery";
import { Reviews } from "@/components/Reviews";
import { Reservation } from "@/components/Reservation";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col bg-cafe-bg overflow-hidden">
      <Navigation />
      <Hero />
      <About />
      <Gallery />
      <Reviews />
      <Reservation />
      <Footer />
    </main>
  );
}
