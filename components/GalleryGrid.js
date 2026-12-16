"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { X, Expand, ChevronLeft, ChevronRight } from "lucide-react";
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
  const [open, setOpen] = useState(null); // index into list, or null
  const [closing, setClosing] = useState(false);
  const [bad, setBad] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const touch = useRef(null);
  const strip = useRef(null);
  const trigger = useRef(null);

  const list = items.filter(([p, c]) => !bad.includes(p) && (cat === "All Events" || c === cat)).slice(0, limit);
  const n = list.length;

  const close = useCallback(() => {
    setClosing(true);
    setTimeout(() => { setOpen(null); setClosing(false); trigger.current?.focus(); }, 250);
  }, []);
  const go = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    const k = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", k);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.body.style.overflow = overflow; };
  }, [open, close, go]);

  // Reset the loading state for each photo and keep its thumbnail in view.
  useEffect(() => {
    setLoaded(false);
    strip.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [open]);

  const current = open !== null ? list[open] : null;

  return (
    <>
      {filters && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {["All Events", W, C, P, D].map((f) => (
            <button key={f} aria-pressed={cat === f} onClick={() => setCat(f)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 ${cat === f ? "bg-navy text-white" : "bg-mist hover:bg-honey"}`}>
              {f}
            </button>
          ))}
        </div>
      )}
      <div key={cat} className="rise columns-1 gap-5 sm:columns-2 lg:columns-3">
        {list.map(([p, c, alt], i) => (
          <button key={p} onClick={(e) => { trigger.current = e.currentTarget; setOpen(i); }} aria-label={`Open ${alt}`}
            className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-3xl bg-navy shadow-md transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy/25">
            <img src={img(photos[p], 800)} alt={alt} loading="lazy" onError={() => setBad((b) => [...b, p])}
              className={`w-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1 ${i % 3 ? "aspect-[4/3]" : "aspect-[3/4]"}`} />
            <span className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />
            <span className="absolute inset-0 m-3 rounded-2xl border border-white/0 transition duration-500 group-hover:border-white/40" />
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 scale-50 place-items-center rounded-full bg-honey text-navy opacity-0 shadow-lg transition duration-500 group-hover:scale-100 group-hover:opacity-100">
              <Expand size={20} aria-hidden="true" />
            </span>
            <span className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-left text-white transition duration-500 group-hover:translate-y-0">
              <span className="badge block text-gold">{c}</span>
              <span className="mt-1 block font-semibold">{alt}</span>
            </span>
          </button>
        ))}
      </div>

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current[2]}
          className={`fixed inset-0 z-[60] flex flex-col bg-navy/95 backdrop-blur-sm ${closing ? "lb-fade-out" : "lb-fade-in"}`}
          onClick={close}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}>
          <div className="flex items-center justify-between p-4 text-white md:p-6" onClick={(e) => e.stopPropagation()}>
            <p className="badge text-gold">{String(open + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>
            <button autoFocus onClick={close} aria-label="Close gallery"
              className="grid h-12 w-12 place-items-center rounded-full bg-white/10 transition hover:rotate-90 hover:bg-honey hover:text-navy"><X /></button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
            {!loaded && <span className="absolute h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-honey" aria-hidden="true" />}
            <figure key={current[0]} className={`flex max-h-full flex-col items-center ${closing ? "lb-zoom-out" : loaded ? "lb-zoom-in" : "opacity-0"}`} onClick={(e) => e.stopPropagation()}>
              <img src={img(photos[current[0]], 1600)} alt={current[2]} onLoad={() => setLoaded(true)} className="max-h-[68vh] max-w-full rounded-2xl object-contain shadow-2xl" />
              <figcaption className="mt-4 text-center text-white">
                <span className="badge block text-gold">{current[1]}</span>
                <span className="mt-1 block text-lg font-semibold">{current[2]}</span>
              </figcaption>
            </figure>
            {n > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photo"
                  className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:scale-110 hover:bg-honey hover:text-navy md:left-6 md:h-14 md:w-14"><ChevronLeft /></button>
                <button onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photo"
                  className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:scale-110 hover:bg-honey hover:text-navy md:right-6 md:h-14 md:w-14"><ChevronRight /></button>
              </>
            )}
          </div>

          {n > 1 && (
            <div ref={strip} className="overflow-x-auto p-4 md:p-6" onClick={(e) => e.stopPropagation()}>
              <div className="mx-auto flex w-max gap-2">
              {list.map(([p, , alt], i) => (
                <button key={p} onClick={() => setOpen(i)} aria-label={`Show ${alt}`} aria-current={i === open}
                  className={`h-14 w-20 shrink-0 overflow-hidden rounded-xl transition ${i === open ? "ring-2 ring-honey" : "opacity-50 hover:opacity-100"}`}>
                  <img src={img(photos[p], 200)} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
