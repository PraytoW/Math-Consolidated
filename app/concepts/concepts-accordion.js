"use client";
import { useState } from "react";

const SECTIONS = [
  { key: "foundations",   label: "Foundations" },
  { key: "analysis",      label: "Analysis" },
  { key: "algebra",       label: "Algebra" },
  { key: "number-theory", label: "Number Theory" },
  { key: "topology",      label: "Topology" },
  { key: "geometry",      label: "Geometry" },
  { key: "logic",         label: "Logic" },
  { key: "probability",   label: "Probability" }
];

const TAB_ART = {
  foundations: (
    <svg viewBox="0 0 80 80" fill="none">
      <circle cx="30" cy="40" r="20" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6"/>
      <circle cx="50" cy="40" r="20" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6"/>
      <text x="20" y="44" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="serif" opacity="0.8">A</text>
      <text x="60" y="44" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="serif" opacity="0.8">B</text>
      <text x="40" y="22" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="serif" opacity="0.5">∪</text>
    </svg>
  ),
  analysis: (
    <svg viewBox="0 0 80 80" fill="none">
      <path d="M10 65 Q25 20 40 35 Q55 50 70 15" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.8" fill="none"/>
      <path d="M10 65 Q25 20 40 35 Q55 50 70 15 L70 65 Z" fill="currentColor" fillOpacity="0.08"/>
      <line x1="10" y1="65" x2="70" y2="65" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.3"/>
      <line x1="10" y1="15" x2="10" y2="65" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.3"/>
      <text x="72" y="18" fill="currentColor" fontSize="13" fontFamily="serif" opacity="0.6">∫</text>
    </svg>
  ),
  algebra: (
    <svg viewBox="0 0 80 80" fill="none">
      <polygon points="40,12 68,56 12,56" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" fill="currentColor" fillOpacity="0.05"/>
      <circle cx="40" cy="12" r="3.5" fill="currentColor" fillOpacity="0.8"/>
      <circle cx="68" cy="56" r="3.5" fill="currentColor" fillOpacity="0.8"/>
      <circle cx="12" cy="56" r="3.5" fill="currentColor" fillOpacity="0.8"/>
      <text x="40" y="46" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="serif" opacity="0.6">G</text>
    </svg>
  ),
  "number-theory": (
    <svg viewBox="0 0 80 80" fill="none">
      <line x1="8" y1="40" x2="72" y2="40" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4"/>
      {[8,20,32,44,56,68].map((x,i) => <line key={i} x1={x} y1="35" x2={x} y2="45" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5"/>)}
      {[20,44,56].map((x,i) => <circle key={i} cx={x} cy="40" r="5" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.8" fill="none"/>)}
      <text x="40" y="26" textAnchor="middle" fill="currentColor" fontSize="7.5" fontFamily="monospace" opacity="0.6">ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</text>
    </svg>
  ),
  topology: (
    <svg viewBox="0 0 80 80" fill="none">
      <ellipse cx="40" cy="40" rx="28" ry="14" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" fill="none"/>
      <ellipse cx="40" cy="40" rx="28" ry="14" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.3" fill="none" transform="rotate(65 40 40)"/>
      <circle cx="40" cy="40" r="5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.7" fill="none"/>
    </svg>
  ),
  geometry: (
    <svg viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="40" r="26" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" fill="none"/>
      <polygon points="40,17 63,57 17,57" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.8" fill="currentColor" fillOpacity="0.05"/>
      <text x="40" y="52" textAnchor="middle" fill="currentColor" fontSize="7" fontFamily="serif" opacity="0.5">a²+b²=c²</text>
    </svg>
  ),
  logic: (
    <svg viewBox="0 0 80 80" fill="none">
      <rect x="10" y="20" width="22" height="14" rx="3" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" fill="none"/>
      <rect x="48" y="20" width="22" height="14" rx="3" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" fill="none"/>
      <rect x="29" y="50" width="22" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.9" fill="currentColor" fillOpacity="0.08"/>
      <line x1="21" y1="34" x2="35" y2="50" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5"/>
      <line x1="59" y1="34" x2="45" y2="50" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5"/>
      <text x="21" y="31" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="serif" opacity="0.8">P</text>
      <text x="59" y="31" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="serif" opacity="0.8">Q</text>
      <text x="40" y="61" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="serif" opacity="0.9">∴ R</text>
    </svg>
  ),
  probability: (
    <svg viewBox="0 0 80 80" fill="none">
      <path d="M8 65 Q18 65 23 30 Q28 8 40 8 Q52 8 57 30 Q62 65 72 65" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.8" fill="none"/>
      <path d="M8 65 Q18 65 23 30 Q28 8 40 8 Q52 8 57 30 Q62 65 72 65 Z" fill="currentColor" fillOpacity="0.07"/>
      <line x1="8" y1="65" x2="72" y2="65" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.3"/>
      <line x1="40" y1="8" x2="40" y2="65" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="3 2"/>
    </svg>
  )
};

function ConceptCard({ concept, index }) {
  return (
    <div className="concept-card" style={{ animationDelay: `${index * 28}ms` }}>
      <div className="concept-card-top">
        <h3 className="concept-card-title">{concept.title}</h3>
        <span className="concept-card-date">{concept.displayDate}</span>
      </div>
      <p className="concept-card-summary">{concept.summary}</p>
      <div className="concept-card-foot">
        <span className="concept-card-field">{concept.fieldsLabel}</span>
        <span className="concept-card-era">{concept.eraLabel}</span>
      </div>
    </div>
  );
}

export default function ConceptsAccordion({ concepts }) {
  const [active, setActive] = useState(null);
  const activeSection = SECTIONS.find(s => s.key === active);
  const activeConcepts = active ? concepts.filter(c => c.fields.includes(active)) : [];

  return (
    <div className="concepts-layout">
      <div className="section-tabs">
        {SECTIONS.map(s => {
          const count = concepts.filter(c => c.fields.includes(s.key)).length;
          const isActive = active === s.key;
          return (
            <button key={s.key}
              className={`section-tab${isActive ? " section-tab-active" : ""}`}
              onClick={() => setActive(isActive ? null : s.key)}>
              <div className="section-tab-art">{TAB_ART[s.key]}</div>
              <span className="section-tab-label">{s.label}</span>
              <span className="section-tab-count">{count}</span>
            </button>
          );
        })}
      </div>

      {activeSection && (
        <div className="concepts-panel" key={active}>
          <p className="concepts-panel-heading">
            {activeSection.label}
            <span> — {activeConcepts.length} concepts</span>
          </p>
          <div className="concepts-card-grid">
            {activeConcepts.map((c, i) => <ConceptCard key={c.id} concept={c} index={i}/>)}
          </div>
        </div>
      )}
    </div>
  );
}
