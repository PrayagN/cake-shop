import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import VideoHero from "@/components/VideoHero";
import Story from "@/components/Story";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Visit from "@/components/Visit";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SectionTransition from "@/components/motion/SectionTransition";

const ESPRESSO = "#1C1412";
const IVORY = "#FAF6F0";

export default function HomePage() {
  return (
    <SmoothScroll>
      <Navbar />
      <main className="relative bg-espresso">
        <VideoHero />
        <SectionTransition from={ESPRESSO}>
          <Story />
          <Menu />
        </SectionTransition>
        <SectionTransition from={IVORY}>
          <Gallery />
          <Testimonials />
        </SectionTransition>
        <SectionTransition from={ESPRESSO}>
          <Booking />
        </SectionTransition>
        <SectionTransition from={IVORY}>
          <Visit />
        </SectionTransition>
      </main>
      <WhatsAppFloat />
      <div className="grain-overlay" aria-hidden="true" />
    </SmoothScroll>
  );
}
