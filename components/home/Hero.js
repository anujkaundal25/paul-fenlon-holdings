import { img, photos } from "@/lib/data";
import { Eyebrow } from "@/components/ui/SectionHead";
import SnowfallOverlay from "@/components/ui/SnowfallOverlay";

export default function Hero({ eyebrow, title, accent, text, photo, children, tall }) {
  return (
    <section className={`relative flex items-center overflow-hidden bg-navy text-white ${tall ? "min-h-[94vh]" : "min-h-[62vh]"}`}>
      <img src={img(photos[photo], 2000)} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/75 to-navy/25" />
      <div className="absolute inset-0 bg-navy/45 md:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy/70" />
      <SnowfallOverlay />
      <div className="wrap rise relative w-full pb-16 pt-36 md:pb-24 md:pt-44">
        {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
        <h1 className={`mt-5 max-w-4xl leading-[1.1] ${tall ? "text-4xl md:text-6xl" : "text-4xl md:text-[52px]"}`}>
          {title}
          {accent && <span className="block text-gold">{accent}</span>}
        </h1>
        {text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{text}</p>}
        {children}
      </div>
    </section>
  );
}
