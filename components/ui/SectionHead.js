export function Eyebrow({ children, light, className = "" }) {
  return (
    <p className={`badge flex items-center gap-3 ${light ? "text-gold" : "text-golddark"} ${className}`}>
      <span className="flex items-center" aria-hidden="true">
        <span className="h-px w-10 bg-gold" />
        <span className="h-2 w-2 rounded-full bg-gold" />
      </span>
      {children}
    </p>
  );
}

export default function SectionHead({ eyebrow, title, text, center, light, className = "" }) {
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && <Eyebrow light={light} className={center ? "justify-center" : ""}>{eyebrow}</Eyebrow>}
      <h2 className="h2 mt-3">{title}</h2>
      {text && <p className={`lead ${center ? "mx-auto" : ""} ${light ? "text-white/75" : ""}`}>{text}</p>}
    </div>
  );
}
