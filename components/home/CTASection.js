import { Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHead";
import { biz, img, photos } from "@/lib/data";

export default function CTASection({ title, text, label = "Plan Your Event", href = "/contact", photo = "ballroom" }) {
  return (
    <section className="px-3 pb-20 md:px-6 md:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy text-white">
        <img src={img(photos[photo], 1800)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/80" />
        <div className="relative px-6 py-20 text-center md:py-24">
          <Eyebrow light className="justify-center">Let’s plan together</Eyebrow>
          <h2 className="h2 mx-auto mt-5 max-w-3xl">{title}</h2>
          {text && <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">{text}</p>}
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Button href={href}>{label}</Button>
            <Button href={`tel:${biz.tel}`} variant="outline" icon={Phone}>{biz.phone}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
