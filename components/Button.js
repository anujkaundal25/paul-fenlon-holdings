import Link from "next/link";
import { ArrowRight } from "lucide-react";

const styles = {
  gold: ["bg-honey text-navy hover:bg-navy hover:text-white", "bg-navy text-white group-hover:bg-honey group-hover:text-navy"],
  navy: ["bg-navy text-white hover:bg-honey hover:text-navy", "bg-honey text-navy group-hover:bg-navy group-hover:text-white"],
  outline: ["border border-white/50 text-white hover:bg-white hover:text-navy", "bg-honey text-navy"],
};

// Pill button with a round icon at the end, matching the header's call to action.
export default function Button({ href, children, variant = "gold", icon: Icon = ArrowRight, className = "", ...rest }) {
  const [box, dot] = styles[variant];
  const Tag = href.startsWith("/") || href.startsWith("#") ? Link : "a";
  return (
    <Tag href={href} {...rest} className={`group inline-flex items-center gap-4 rounded-full py-1.5 pl-6 pr-1.5 text-[15px] font-semibold transition ${box} ${className}`}>
      {children}
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition ${dot}`}>
        <Icon size={16} aria-hidden="true" />
      </span>
    </Tag>
  );
}
