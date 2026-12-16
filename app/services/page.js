import { Check } from "lucide-react";

import Button from "@/components/ui/Button";
import CTASection from "@/components/home/CTASection";
import Hero from "@/components/home/Hero";
import Process from "@/components/home/Process";
import SectionHead, { Eyebrow } from "@/components/ui/SectionHead";
import { img, photos, services } from "@/lib/data";

export const metadata = {
  title: "Event Planning Services Atlanta",
  description: "Corporate event planning, weddings, private parties, birthdays, special occasions and event coordination in Atlanta, GA.",
  openGraph: { title: "Paul Fenlon Holdings services", images: [img(photos.tablescape)] },
};

export default function Services() {
  return (
    <>
      <Hero
        photo="tablescape"
        eyebrow="Our services"
        title="Event Planning,"
        accent="Tailored to You."
        text="Every occasion deserves exceptional planning. Choose full-service planning or day-of coordination for events of every size."
      />

      {/* Quick links */}
      <nav aria-label="Services" className="border-b border-slate-100 bg-white">
        <Eyebrow className="justify-center pt-8">Jump to a service</Eyebrow>
        <ul className="wrap flex flex-wrap justify-center gap-2 pb-8 pt-5">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block rounded-full bg-mist px-5 py-2.5 text-sm font-semibold transition hover:bg-honey hover:text-navy">{s.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div id="services" className="sec wrap space-y-24 md:space-y-32">
        <SectionHead center eyebrow="What we offer" title="Six Ways We Can Help" text="Every service can be scaled to your guest list, venue and budget." />
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-32 items-center gap-10 md:grid-cols-2 lg:gap-16">
            <div className={`relative ${i % 2 ? "md:order-2" : ""}`}>
              <div className="group overflow-hidden rounded-3xl shadow-xl">
                <img src={img(photos[s.photo], 1000)} alt={`${s.title} in Atlanta`} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <span className={`absolute -bottom-6 grid h-20 w-20 place-items-center rounded-full bg-honey font-serif text-2xl text-navy ring-8 ring-white ${i % 2 ? "left-6" : "right-6"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div>
              <p className="badge text-golddark">Service {String(i + 1).padStart(2, "0")}</p>
              <h2 className="h2 mt-2">{s.title}</h2>
              <p className="mt-4 text-lg font-semibold">{s.short}</p>
              <p className="lead !mt-3">{s.long}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {s.includes.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-[15px]">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/20 text-gold"><Check size={14} aria-hidden="true" /></span>
                    {b}
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant="navy" className="mt-9">Inquire About This Service</Button>
            </div>
          </section>
        ))}
      </div>

      <Process className="bg-mist" />

      <div className="pt-20 md:pt-28" />
      <CTASection photo="corporate" title="Have an Event in Mind?" text="Share a few details and we will suggest the right level of support for your event." label="Contact Our Team" />
    </>
  );
}
