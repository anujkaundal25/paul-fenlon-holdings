"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, ArrowRight } from "lucide-react";
import { biz, nav } from "@/lib/data";
import Logo from "@/components/ui/Logo";

function CTA({ onClick, className = "" }) {
  return (
    <Link href="/contact" onClick={onClick}
      className={`group inline-flex items-center gap-4 rounded-full bg-honey py-1.5 pl-6 pr-1.5 text-[15px] font-bold text-navy transition hover:bg-navy hover:text-white ${className}`}>
      Plan Your Event
      <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white transition group-hover:bg-honey group-hover:text-navy">
        <ArrowRight size={18} />
      </span>
    </Link>
  );
}

// Soft overshoot-free ease used for the calendar flip
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

// Each row "unfolds" after the panel, one after another, like calendar pages.
// On close everything folds back together with no delay so it feels snappy.
const page = (open, i) => ({
  transformOrigin: "top center",
  transitionTimingFunction: EASE,
  transitionDelay: open ? `${180 + i * 60}ms` : "0ms",
});

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const isCurrentPage = (href) => path === href.split("#")[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Floating white bar */}
      <div className="px-3 pt-3 md:px-6 md:pt-4">
        <div className={`relative mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full bg-white py-2.5 pl-5 pr-2.5 text-navy transition-shadow md:pl-8 ${scrolled ? "shadow-xl shadow-navy/15" : "shadow-lg shadow-black/10"}`}>
          <Logo />

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
            {nav.map(([l, h]) => (
              <Link key={l} href={h} aria-current={isCurrentPage(h) ? "page" : undefined}
                className={`font-serif text-[15px] font-semibold transition hover:text-gold ${isCurrentPage(h) ? "text-gold" : ""}`}>
                {l}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-2">
            <a href={`tel:${biz.tel}`} aria-label={`Call ${biz.phone}`} className="hidden h-11 w-11 place-items-center rounded-full transition hover:bg-mist hover:text-gold sm:grid"><Phone size={20} /></a>
            <a href={`mailto:${biz.email}`} aria-label={`Email ${biz.email}`} className="hidden h-11 w-11 place-items-center rounded-full transition hover:bg-mist hover:text-gold sm:grid"><Mail size={20} /></a>
            <CTA className="ml-2 hidden md:inline-flex" />
            <button className="grid h-12 w-12 place-items-center rounded-full bg-navy text-white xl:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span className={`grid place-items-center transition-transform duration-500 motion-reduce:transition-none ${open ? "rotate-180" : "rotate-0"}`} style={{ transitionTimingFunction: EASE }}>
                {open ? <X size={20} /> : <Menu size={20} />}
              </span>
            </button>
          </div>

          {/* Mobile / tablet menu — flips down from the top edge like a wall calendar page */}
          <div className={`absolute inset-x-0 top-full mt-3 [perspective:1400px] xl:hidden ${open ? "" : "pointer-events-none"}`}>
            <nav aria-label="Mobile" aria-hidden={!open}
              style={{ transformOrigin: "top center", transitionTimingFunction: EASE }}
              className={`flex flex-col gap-1 rounded-3xl bg-white p-4 shadow-xl [backface-visibility:hidden] transition-[transform,opacity,visibility] duration-700 motion-reduce:transition-none ${open ? "visible opacity-100 [transform:rotateX(0deg)]" : "invisible opacity-0 [transform:rotateX(-92deg)]"}`}>
              {nav.map(([l, h], i) => (
                <Link key={l} href={h} onClick={close} aria-current={isCurrentPage(h) ? "page" : undefined}
                  style={page(open, i)}
                  className={`rounded-2xl px-4 py-3 font-serif text-lg transition-[transform,opacity,background-color,color] duration-500 hover:bg-mist motion-reduce:transition-none ${open ? "opacity-100 [transform:rotateX(0deg)]" : "opacity-0 [transform:rotateX(-80deg)]"} ${isCurrentPage(h) ? "text-gold" : ""}`}>
                  {l}
                </Link>
              ))}
              <div style={page(open, nav.length)}
                className={`mt-2 transition-[transform,opacity] duration-500 motion-reduce:transition-none ${open ? "opacity-100 [transform:rotateX(0deg)]" : "opacity-0 [transform:rotateX(-80deg)]"}`}>
                <div className="flex flex-wrap gap-2 border-t border-slate-200 px-4 pt-4 text-sm">
                  <a href={`tel:${biz.tel}`} className="flex items-center gap-2 hover:text-gold"><Phone size={16} />{biz.phone}</a>
                </div>
                <CTA onClick={close} className="mt-3 w-full justify-between md:hidden" />
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
