import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { img, photos } from "@/lib/data";

export default function ServiceCard({ service, index }) {
  const { id, name, photo, short } = service;
  return (
    <Link href={`/services#${id}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-navy text-white shadow-lg shadow-navy/10 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy/30">
      <img src={img(photos[photo], 800)} alt={`${name} in Atlanta`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
      <span className="absolute left-6 top-6 badge rounded-full bg-white/15 px-4 py-1.5 text-white backdrop-blur">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-7">
        <h3 className="text-xl md:text-2xl">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/80">{short}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold">
          Learn more
          <span className="grid h-8 w-8 place-items-center rounded-full bg-honey text-navy transition group-hover:rotate-45">
            <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </span>
      </div>
    </Link>
  );
}
