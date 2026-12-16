import { Check, Phone, HeartHandshake, Sparkles, Gem, Users, CalendarCheck } from "lucide-react";

import Button from "@/components/ui/Button";
import CTASection from "@/components/home/CTASection";
import GalleryGrid from "@/components/home/GalleryGrid";
import Hero from "@/components/home/Hero";
import Process from "@/components/home/Process";
import SectionHead from "@/components/ui/SectionHead";
import ServiceCard from "@/components/home/ServiceCard";
import { biz, img, photos, services } from "@/lib/data";

const benefits = [
  [HeartHandshake, "Personalized Planning", "Every plan starts with a conversation about you, your guests and your goals."],
  [Sparkles, "Creative Concepts", "Fresh themes and design ideas that make your event feel like yours, not a template."],
  [Gem, "Attention to Detail", "Timelines, seating and signage: the small things guests notice, and the many they never have to."],
  [Users, "Professional Coordination", "One point of contact who keeps vendors, venues and schedules in step."],
  [CalendarCheck, "Seamless Execution", "On the day, we manage the moving parts so you can be fully present."],
];

const promises = ["Planning shaped around your vision", "Trusted vendor coordination", "Clear timelines and budgets", "Calm, on-the-day management"];

export default function Home() {
  return (
    <>
      <Hero
        tall
        photo="hero"
        eyebrow="Event Planner in Atlanta, GA"
        title="Creating Extraordinary Experiences,"
        accent="One Event at a Time."
        text="We transform your ideas into unforgettable events through thoughtful planning, creative design and exceptional event management, so you can enjoy every moment."
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/contact">Plan Your Event</Button>
          <Button href={`tel:${biz.tel}`} variant="outline" icon={Phone}>{biz.phone}</Button>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold">
          <li className="badge text-gold">We plan:</li>
          {["Corporate Events", "Weddings", "Private Celebrations", "Birthdays"].map((t) => (
            <li key={t} className="flex items-center gap-2"><Check size={16} className="text-gold" aria-hidden="true" />{t}</li>
          ))}
        </ul>
      </Hero>

      {/* Welcome */}
      <section className="sec wrap grid items-center gap-16 lg:grid-cols-2">
        <div className="relative pb-16 pr-10 sm:pr-24">
          <img src={img(photos.tablescape, 1000)} alt="Elegant floral tablescape for an Atlanta celebration" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl" />
          <img src={img(photos.planning, 600)} alt="Event planning checklist" loading="lazy" className="absolute bottom-0 right-0 aspect-square w-1/2 rounded-3xl border-8 border-white object-cover shadow-xl" />
          <div className="absolute left-6 top-6 rounded-2xl bg-white/95 px-5 py-4 shadow-lg backdrop-blur">
            <p className="badge text-golddark">Atlanta</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em]">Event Planning</p>
          </div>
        </div>
        <div>
          <SectionHead eyebrow="Welcome to Paul Fenlon Holdings" title="Where Every Detail Creates a Lasting Impression" />
          <p className="lead">
            Paul Fenlon Holdings is an Atlanta event planning company dedicated to creating memorable, meaningful and beautifully organized experiences.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-slate2">
            We start by listening. Then we shape every detail, from the venue and vendors to the timeline and the final toast, around what matters most to you. Whether you are hosting a corporate conference or celebrating a wedding, you get one dedicated team that takes care of it all.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {promises.map((p) => (
              <li key={p} className="flex items-start gap-3 font-semibold">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/20 text-gold"><Check size={14} aria-hidden="true" /></span>
                {p}
              </li>
            ))}
          </ul>
          <Button href="/about" variant="navy" className="mt-10">Discover Our Story</Button>
        </div>
      </section>

      {/* Services */}
      <section className="sec bg-mist">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHead eyebrow="What we do" title="Our Event Planning Services" text="From boardrooms to ballrooms, we plan events of every size with the same care and precision." />
            <Button href="/services#services" variant="navy">View All Services</Button>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="sec bg-navy text-white">
        <div className="wrap grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHead light eyebrow="Why choose us" title="Thoughtful Planning. Exceptional Experiences." text="Planning an event takes time, contacts and a hundred decisions. We bring all three, so you do not have to." />
            <ul className="mt-12 grid gap-8 sm:grid-cols-2">
              {benefits.map(([Icon, title, text]) => (
                <li key={title} className="group -m-3 flex gap-4 rounded-2xl p-3 transition duration-500 hover:bg-white/5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold transition duration-500 group-hover:bg-honey group-hover:text-navy group-hover:scale-110"><Icon size={24} aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-xl">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/70">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img src={img(photos.outdoor, 1000)} alt="Long dining table styled for an outdoor celebration" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover" />
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-honey p-6 text-navy shadow-xl sm:left-auto sm:max-w-xs">
              <p className="badge !text-lg">You celebrate.</p>
              <p className="mt-1 text-sm font-semibold">We take care of everything else.</p>
            </div>
          </div>
        </div>
      </section>

      <Process />

      {/* Gallery */}
      <section className="sec bg-mist">
        <div className="wrap">
          <SectionHead center eyebrow="Inspiration" title="Featured Events" text="A glimpse of the weddings, corporate events and celebrations we love to plan." />
          <div className="mt-14"><GalleryGrid limit={6} /></div>
          <div className="mt-8 text-center"><Button href="/gallery" variant="navy">View Full Gallery</Button></div>
        </div>
      </section>

      <div className="pt-20 md:pt-28" />
      <CTASection
        photo="confetti"
        title="Let’s Make Your Next Event Unforgettable"
        text="Tell us what you are celebrating and we will start shaping a plan around it."
        label="Start Planning"
      />
    </>
  );
}
