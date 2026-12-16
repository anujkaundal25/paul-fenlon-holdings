import { Phone, Mail, MapPin, User } from "lucide-react";

import ContactForm from "@/components/ui/ContactForm";
import Faq from "@/components/ui/Faq";
import Hero from "@/components/home/Hero";
import SectionHead, { Eyebrow } from "@/components/ui/SectionHead";
import { biz, img, photos } from "@/lib/data";

export const metadata = {
  title: "Contact an Atlanta Event Planner",
  description: "Send an event inquiry to Paige Bartholic at Paul Fenlon Holdings, Atlanta, GA.",
  openGraph: { title: "Contact Paul Fenlon Holdings", images: [img(photos.gazebo)] },
};

export default function Contact() {
  const q = encodeURIComponent(`${biz.street}, ${biz.city}`);
  const details = [
    [Phone, "Call us", biz.phone, `tel:${biz.tel}`],
    [Mail, "Email us", biz.email, `mailto:${biz.email}`],
    [MapPin, "Visit us", `${biz.street}, ${biz.city}`, `https://maps.google.com/?q=${q}`],
    [User, "Your contact", biz.person],
  ];

  return (
    <>
      <Hero
        photo="gazebo"
        eyebrow="Contact us"
        title="Let’s Start Planning"
        accent="Something Extraordinary."
        text="Tell us about your upcoming event. We would love to hear your ideas."
      />

      <section className="sec bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHead eyebrow="Get in touch" title="We’d Love to Hear From You" text="Call, email or fill in the form with a few details about your event, and Paige will be in touch to arrange a consultation." />
            <ul className="mt-10 space-y-4">
              {details.map(([Icon, label, value, href]) => {
                const body = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-honey text-navy transition duration-500 group-hover:scale-110 group-hover:bg-navy group-hover:text-honey"><Icon size={20} aria-hidden="true" /></span>
                    <span className="min-w-0">
                      <span className="badge block text-golddark">{label}</span>
                      <span className="block break-words font-semibold">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group card lift flex items-center gap-4 !p-5 hover:ring-gold">{body}</a>
                    ) : (
                      <div className="group card lift flex items-center gap-4 !p-5">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="card md:p-12">
            <Eyebrow>Inquiry form</Eyebrow>
            <h2 className="mt-3 text-3xl md:text-4xl">Tell Us About Your Event</h2>
            <p className="mb-8 mt-2 text-slate2">All fields are required except the message. The more you share, the better we can help.</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="sec wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHead eyebrow="FAQ" title="Questions We Hear Often" text="Can’t find your answer here? Call or email us, we are happy to help." />
        <Faq />
      </section>

      <section className="px-3 pb-20 md:px-6 md:pb-28">
        <SectionHead center eyebrow="Find us" title="Where to Find Us" text={`${biz.street}, ${biz.city}`} className="mb-12" />
        <iframe title="Map to Paul Fenlon Holdings" src={`https://maps.google.com/maps?q=${q}&output=embed`} loading="lazy" className="mx-auto block h-[440px] w-full max-w-7xl rounded-[2rem] border-0 shadow-lg" />
      </section>
    </>
  );
}
