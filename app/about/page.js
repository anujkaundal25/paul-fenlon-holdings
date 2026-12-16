import { Check, Target, Eye, Lightbulb, Award, ShieldCheck, Gem, Smile } from "lucide-react";

import Button from "@/components/ui/Button";
import CTASection from "@/components/home/CTASection";
import Hero from "@/components/home/Hero";
import SectionHead from "@/components/ui/SectionHead";
import { biz, img, photos } from "@/lib/data";

export const metadata = {
  title: "About Our Atlanta Event Planners",
  description: "Meet Paul Fenlon Holdings: our story, mission, vision and values as event planners in Atlanta, GA.",
  openGraph: { title: "About Paul Fenlon Holdings", images: [img(photos.ballroom)] },
};

const values = [
  [Lightbulb, "Creativity", "Ideas shaped around you, never copied from the last event."],
  [Award, "Excellence", "High standards for every vendor, timeline and table setting."],
  [ShieldCheck, "Integrity", "Honest advice, transparent budgets and promises we keep."],
  [Gem, "Attention to Detail", "The small touches that turn a good event into a memorable one."],
  [Smile, "Client Satisfaction", "We measure success by how you and your guests feel."],
];

const why = [
  ["consult", "Planning that starts with you", "We listen first, then build the concept, budget and timeline around what matters most to you and your guests.", ["Personal consultation", "A plan built around your budget"]],
  ["planning", "Organized from start to finish", "Clear communication, reliable vendors and a detailed schedule mean you always know what happens next.", ["One point of contact", "Detailed timelines and checklists"]],
  ["coordination", "Present when it matters most", "On the day, we manage setup, vendors and timing, so you can relax and enjoy your own event.", ["Setup supervision", "Quiet problem solving"]],
];

export default function About() {
  return (
    <>
      <Hero
        photo="ballroom"
        eyebrow="About us"
        title="Our Story,"
        accent="Your Celebrations."
        text="Passion for planning. Commitment to excellence. Meet the Atlanta team behind events that feel effortless."
      />

      {/* Story */}
      <section className="sec wrap grid items-center gap-16 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <img src={img(photos.wedding, 700)} alt="Wedding ceremony aisle lined with roses" loading="lazy" className="col-span-2 aspect-[16/10] w-full rounded-3xl object-cover" />
          <img src={img(photos.private, 600)} alt="Guests raising a toast at a private dinner" loading="lazy" className="aspect-square w-full rounded-3xl object-cover" />
          <img src={img(photos.conference, 600)} alt="Conference hall prepared for a corporate event" loading="lazy" className="aspect-square w-full rounded-3xl object-cover" />
        </div>
        <div>
          <SectionHead eyebrow="Who we are" title="Meet Paul Fenlon Holdings" />
          <p className="lead">
            Paul Fenlon Holdings is an Atlanta event planning company built on a simple idea: the best events feel effortless to the people attending them, because someone took care of every detail behind the scenes.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-slate2">
            We plan corporate events, weddings, private celebrations and milestone parties across the Atlanta area. Every project begins with listening to your goals, your guests and the feeling you want people to leave with, and ends with an event that truly reflects you.
          </p>
          <div className="lift mt-8 flex items-center gap-4 rounded-2xl bg-mist p-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-honey font-serif text-xl text-navy">PB</span>
            <div>
              <p className="font-semibold">{biz.person}</p>
              <p className="text-sm text-slate2">Your point of contact, from the first conversation to the final farewell.</p>
            </div>
          </div>
          <Button href="/contact" variant="navy" className="mt-8">Talk to Paige</Button>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="sec bg-mist">
        <SectionHead center eyebrow="Our purpose" title="What Drives Us" text="The mission and vision behind every event we plan." className="wrap mb-14" />
        <div className="wrap grid gap-6 md:grid-cols-2">
          {[
            [Target, "Our Mission", "To create extraordinary experiences through personalized planning, thoughtful details and exceptional execution."],
            [Eye, "Our Vision", "To make every celebration meaningful, memorable and beautifully organized, for every client we work with."],
          ].map(([Icon, t, x]) => (
            <div key={t} className="group card lift md:p-12">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gold/15 text-gold transition duration-500 group-hover:bg-honey group-hover:text-navy group-hover:scale-110"><Icon size={28} aria-hidden="true" /></span>
              <h3 className="mt-6 text-3xl md:text-4xl">{t}</h3>
              <p className="mt-4 text-lg leading-relaxed text-slate2">{x}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="sec wrap">
        <SectionHead center eyebrow="What guides us" title="Our Values" text="Five principles behind every plan we make and every event we run." />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(([Icon, t, x]) => (
            <li key={t} className="group card lift text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-navy text-gold transition duration-500 group-hover:rotate-[360deg] group-hover:bg-honey group-hover:text-navy"><Icon size={24} aria-hidden="true" /></span>
              <h3 className="mt-5 text-xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate2">{x}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Why work with us */}
      <section className="sec bg-mist">
        <div className="wrap space-y-20">
          <SectionHead center eyebrow="Why work with us" title="An Experience as Good as the Event" />
          {why.map(([p, t, x, points], i) => (
            <div key={p} className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
              <div className={`group overflow-hidden rounded-3xl shadow-lg ${i % 2 ? "md:order-2" : ""}`}>
                <img src={img(photos[p], 900)} alt={t} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div>
                <p className="badge text-golddark">Reason 0{i + 1}</p>
                <h3 className="mt-2 text-3xl md:text-4xl">{t}</h3>
                <p className="lead">{x}</p>
                <ul className="mt-6 space-y-3">
                  {points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 font-semibold">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-gold/20 text-gold"><Check size={14} aria-hidden="true" /></span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-20 md:pt-28" />
      <CTASection photo="hero" title="Let’s Bring Your Vision to Life." text="Explore what we offer, or get in touch to start planning today." label="Explore Our Services" href="/services" />
    </>
  );
}
