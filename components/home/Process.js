import { MessageCircle, Palette, ClipboardList, PartyPopper } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { steps } from "@/lib/data";

const icons = [MessageCircle, Palette, ClipboardList, PartyPopper];

export default function Process({ className = "" }) {
  return (
    <section className={`sec ${className}`}>
      <div className="wrap">
        <SectionHead center eyebrow="How it works" title="From First Idea to Final Toast" text="A clear, four-step process that keeps planning simple and stress-free." />
        <ol className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <span className="absolute left-[12%] right-[12%] top-0 hidden border-t-2 border-dashed border-gold/40 lg:block" aria-hidden="true" />
          {steps.map(([title, text], i) => {
            const Icon = icons[i];
            return (
              <li key={title} className="group card lift relative text-center">
                <span className="relative mx-auto grid h-20 w-20 -mt-[4.5rem] place-items-center rounded-full bg-gold text-navy ring-8 ring-white transition duration-500 group-hover:scale-110 group-hover:bg-honey">
                  <Icon size={28} aria-hidden="true" />
                </span>
                <p className="badge mt-5 text-golddark">Step {i + 1}</p>
                <h3 className="mt-2 text-2xl">{title}</h3>
                <p className="mt-3 text-slate2">{text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
