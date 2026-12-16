import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";

export default function Faq() {
  return (
    <div className="space-y-4">
      {faqs.map(([q, a], i) => (
        <details key={q} open={i === 0} className="group card !p-0 transition duration-300 hover:shadow-lg hover:ring-gold/50">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mist text-gold transition group-open:rotate-45 group-open:bg-honey group-open:text-navy">
              <Plus size={18} aria-hidden="true" />
            </span>
          </summary>
          <p className="px-6 pb-6 leading-relaxed text-slate2">{a}</p>
        </details>
      ))}
    </div>
  );
}
