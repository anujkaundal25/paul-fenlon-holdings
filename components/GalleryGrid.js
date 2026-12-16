"use client";
import { useEffect, useState } from "react";
import { X, Expand } from "lucide-react";
import { img, photos } from "@/lib/data";

const W = "Weddings", C = "Corporate Events", P = "Private Celebrations", D = "Décor & Styling";
const items = [
  ["wedding", W, "Rose-lined ceremony aisle"],
  ["corporate", C, "Keynote on the main stage"],
  ["tablescape", D, "Floral tablescape"],
  ["private", P, "Dinner party toast"],
  ["couple", W, "Bride and groom portrait"],
  ["hero", D, "Barn venue with chandelier"],
  ["birthday", P, "Birthday balloons"],
  ["conference", C, "Conference hall setup"],
  ["gazebo", W, "Garden ceremony setting"],
  ["coordination", D, "Styled reception tables"],
  ["cheers", P, "Raising a glass"],
  ["networking", C, "Networking session"],
  ["rings", W, "Wedding rings"],
  ["ballroom", D, "Ballroom banquet setup"],
  ["cake", P, "Celebration cake"],
  ["speaker", C, "Speaker addressing the audience"],
  ["chairs", W, "Ceremony chairs on the lawn"],
  ["outdoor", D, "Outdoor dining table"],
  ["special", P, "Celebration with balloons"],
  ["catering", D, "Catering display"],
  ["dress", W, "Wedding gown"],
  ["partyflat", P, "Party table details"],
  ["florals", D, "Floral details"],
  ["confetti", P, "Confetti moment"],
];

export default function GalleryGrid({ limit, filters }) {
  const [cat, setCat] = useState("All Events");
  const [on, setOn] = useState(null);
  const [bad, setBad] = useState([]);

  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOn(null);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  const list = items.filter(([p, c]) => !bad.includes(p) && (cat === "All Events" || c === cat)).slice(0, limit);

  return (
    <>
      {filters && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {["All Events", W, C, P, D].map((f) => (
            <button key={f} aria-pressed={cat === f} onClick={() => setCat(f)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${cat === f ? "bg-navy text-white" : "bg-mist hover:bg-honey"}`}>
              {f}
            </button>
          ))}
        </div>
      )}
      <div key={cat} className="rise columns-1 gap-5 sm:columns-2 lg:columns-3">
        {list.map(([p, c, alt], i) => (
          <button key={p} onClick={() => setOn([p, alt])} className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-3xl bg-navy">
            <img src={img(photos[p], 800)} alt={alt} loading="lazy" onError={() => setBad((b) => [...b, p])}
              className={`w-full object-cover transition duration-700 group-hover:scale-105 ${i % 3 ? "aspect-[4/3]" : "aspect-[3/4]"}`} />
            <span className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent opacity-80 transition group-hover:opacity-100" />
            <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-navy opacity-0 transition group-hover:opacity-100">
              <Expand size={16} aria-hidden="true" />
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5 text-left text-white">
              <span className="badge block !text-2xl text-gold">{c}</span>
              <span className="mt-1 block font-semibold">{alt}</span>
            </span>
          </button>
        ))}
      </div>
      {on && (
        <div role="dialog" aria-modal="true" aria-label={on[1]} onClick={() => setOn(null)} className="fixed inset-0 z-[60] grid place-items-center bg-navy/95 p-6">
          <button autoFocus aria-label="Close preview" className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><X /></button>
          <figure>
            <img src={img(photos[on[0]], 1600)} alt={on[1]} className="max-h-[80vh] max-w-full rounded-2xl" />
            <figcaption className="mt-4 text-center text-white/80">{on[1]}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
