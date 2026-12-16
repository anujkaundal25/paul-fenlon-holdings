import Link from "next/link";
import { biz } from "@/lib/data";

// Gold ring emblem with a celebration sparkle and the PF monogram.
export function Emblem({ className = "h-12 w-12", ring = "#c6a66b", text = "#c6a66b" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke={ring} strokeWidth="2" />
      <circle cx="32" cy="32" r="25.5" fill="none" stroke={ring} strokeWidth="0.8" opacity="0.6" />
      <path d="M32 9.5Q32 13.5 36 13.5Q32 13.5 32 17.5Q32 13.5 28 13.5Q32 13.5 32 9.5Z" fill={ring} />
      <text x="32" y="43" textAnchor="middle" fontSize="21" fill={text} style={{ fontFamily: "var(--serif), Georgia, serif" }}>PF</text>
    </svg>
  );
}

export default function Logo({ light = false, onClick }) {
  return (
    <Link href="/" onClick={onClick} className="flex shrink-0 items-center gap-3" aria-label={`${biz.name} home`}>
      <Emblem className="h-12 w-12 md:h-14 md:w-14" />
      <span className="leading-none">
        <span className={`block font-serif text-lg font-semibold tracking-[0.06em] md:text-[21px] ${light ? "text-white" : "text-navy"}`}>PAUL FENLON</span>
        <span className="mt-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.4em] text-gold md:text-[11px]">
          <span className="h-px w-4 bg-gold" aria-hidden="true" />Holdings<span className="h-px w-4 bg-gold" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
