import Link from "next/link";
import { Instagram, Facebook, Linkedin, Phone, Mail, MapPin, User } from "lucide-react";
import { biz, nav, services, social } from "@/lib/data";
import Logo from "@/components/ui/Logo";

const icons = { Instagram, Facebook, LinkedIn: Linkedin };

export default function Footer() {
  return (
    <footer className="bg-navy text-sm text-white/70">
      <div className="wrap grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs leading-relaxed">Thoughtful event planning and management for corporate events, weddings and private celebrations in Atlanta, Georgia.</p>
          <div className="mt-6 flex gap-3">
            {social.map(([l, h]) => {
              const I = icons[l];
              return (
                <a key={l} href={h} aria-label={l} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-honey hover:text-navy">
                  <I size={16} />
                </a>
              );
            })}
          </div>
        </div>
        <div>
          <h2 className="font-serif text-xl text-white">Explore</h2>
          <ul className="mt-5 space-y-3">{nav.map(([l, h]) => <li key={l}><Link href={h} className="transition hover:text-gold">{l}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="font-serif text-xl text-white">Services</h2>
          <ul className="mt-5 space-y-3">{services.map((s) => <li key={s.id}><Link href={`/services#${s.id}`} className="transition hover:text-gold">{s.name}</Link></li>)}</ul>
        </div>
        <address className="not-italic">
          <h2 className="font-serif text-xl text-white">Get in Touch</h2>
          <ul className="mt-5 space-y-4 break-words">
            <li className="flex gap-3"><User size={18} className="shrink-0 text-gold" />{biz.person}</li>
            <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-gold" /><span>{biz.street}<br />{biz.city}</span></li>
            <li><a className="flex gap-3 transition hover:text-gold" href={`mailto:${biz.email}`}><Mail size={18} className="shrink-0 text-gold" />{biz.email}</a></li>
            <li><a className="flex gap-3 transition hover:text-gold" href={`tel:${biz.tel}`}><Phone size={18} className="shrink-0 text-gold" />{biz.phone}</a></li>
          </ul>
        </address>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-6 text-center">© {new Date().getFullYear()} {biz.name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
