import CTASection from "@/components/home/CTASection";
import GalleryGrid from "@/components/home/GalleryGrid";
import Hero from "@/components/home/Hero";
import SectionHead from "@/components/ui/SectionHead";
import { img, photos } from "@/lib/data";

export const metadata = {
  title: "Event Gallery Atlanta",
  description: "Wedding, corporate event, private celebration and décor inspiration from Atlanta event planners Paul Fenlon Holdings.",
  openGraph: { title: "Paul Fenlon Holdings Gallery", images: [img(photos.confetti)] },
};

export default function Gallery() {
  return (
    <>
      <Hero
        photo="confetti"
        eyebrow="Gallery"
        title="A Collection of"
        accent="Unforgettable Moments."
        text="Explore beautiful celebrations, elegant styling and extraordinary event experiences."
      />
      <section className="sec wrap">
        <SectionHead center eyebrow="Get inspired" title="Ideas for Your Next Event" text="Browse weddings, corporate events, private celebrations and décor ideas. Tap any photo to see it larger." className="mb-12" />
        <GalleryGrid filters />
      </section>
      <CTASection photo="wedding" title="Picture Your Event Here" text="Love what you see? Let’s create something just as memorable for you." label="Plan Your Event" />
    </>
  );
}
