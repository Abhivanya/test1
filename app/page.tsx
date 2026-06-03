import { FloatingHearts } from "@/components/floating-hearts";
import { HeroSection } from "@/components/hero-section";
import { ReasonsLove } from "@/components/reasons-love";
import { MemoryTimeline } from "@/components/memory-timeline";
import { LoveLetter } from "@/components/love-letter";
import { WhySorry } from "@/components/why-sorry";
import { QuotesCarousel } from "@/components/quotes-carousel";
import { HeartGarden } from "@/components/heart-garden";
import { BelongTogether } from "@/components/belong-together";
import { PromiseSection } from "@/components/promise-section";
import { FutureTogether } from "@/components/future-together";
import { ForgivenessSection } from "@/components/forgiveness-section";
import { MusicToggle } from "@/components/music-toggle";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      {/* Background floating hearts */}
      <FloatingHearts />

      {/* Music toggle button */}
      <MusicToggle />

      {/* Hero Section */}
      <HeroSection />

      {/* Section 1: Reasons Why I Love You */}
      <ReasonsLove />

      {/* Section 2: Memory Timeline */}
      <MemoryTimeline />

      {/* Section 3: Love Letter */}
      <LoveLetter />

      {/* Section 4: Why I'm Sorry */}
      <WhySorry />

      {/* Section 5: Love Quotes Carousel */}
      <QuotesCarousel />

      {/* Section 6: Interactive Heart Garden */}
      <HeartGarden />

      {/* Section 7: Reasons We Belong Together */}
      <BelongTogether />

      {/* Section 8: Promise Section */}
      <PromiseSection />

      {/* Section 9: Future Together */}
      <FutureTogether />

      {/* Final Forgiveness Section */}
      <ForgivenessSection />

      {/* Footer */}
      <footer className="py-8 text-center text-muted-foreground text-sm">
        <p>Made with all my heart, just for you 💕</p>
      </footer>
    </main>
  );
}
