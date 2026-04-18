export function Card({ children, className = "" }) {
  return <article className={`card ${className}`.trim()}>{children}</article>;
}

export function SectionHeading({ eyebrow, title, subtitle }) {
  return null;
}

export function EntityPill({ children }) {
  return <span className="entity-pill">{children}</span>;
}
