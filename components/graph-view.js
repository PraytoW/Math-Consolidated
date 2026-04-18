import Link from "next/link";

const positions = {
  foundations: {
    "found-logic": { x: 110, y: 70 },
    "found-set": { x: 290, y: 110 },
    "found-number": { x: 470, y: 165 },
    "found-proof": { x: 650, y: 85 }
  },
  algebra: {
    "alg-operation": { x: 110, y: 70 },
    "alg-group": { x: 280, y: 130 },
    "alg-ring": { x: 470, y: 140 },
    "alg-field": { x: 650, y: 90 }
  },
  analysis: {
    "analysis-real": { x: 110, y: 90 },
    "analysis-limit": { x: 310, y: 125 },
    "analysis-continuity": { x: 510, y: 90 },
    "analysis-ivt": { x: 700, y: 145 }
  }
};

export function GraphView({ field }) {
  const fieldPositions = positions[field.slug] || {};

  return (
    <div className="graph-panel">
      <svg viewBox="0 0 820 250" className="graph-svg" role="img" aria-label={`${field.name} logical graph`}>
        {field.edges.map((edge) => {
          const source = fieldPositions[edge.source];
          const target = fieldPositions[edge.target];

          if (!source || !target) return null;

          return (
            <g key={`${edge.source}-${edge.target}`}>
              <line
                className="graph-edge"
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
              />
              <text
                x={(source.x + target.x) / 2}
                y={(source.y + target.y) / 2 - 8}
                textAnchor="middle"
                className="graph-link"
              >
                {edge.label}
              </text>
            </g>
          );
        })}

        {field.nodes.map((node) => {
          const position = fieldPositions[node.id];
          if (!position) return null;

          return (
            <g key={node.id} className="graph-node">
              <circle cx={position.x} cy={position.y} r="32" />
              <text x={position.x} y={position.y - 2} textAnchor="middle" className="graph-node-label">
                {node.label}
              </text>
              <text x={position.x} y={position.y + 50} textAnchor="middle">
                {node.kindLabel}
              </text>
              {node.href ? (
                <a href={node.href}>
                  <text x={position.x} y={position.y + 67} textAnchor="middle" className="graph-link">
                    Open entry
                  </text>
                </a>
              ) : null}
            </g>
          );
        })}
      </svg>

      <p className="muted">
        Curated field map. The current graph emphasizes conceptual clarity over exhaustive
        coverage, and each node links back to a canonical entry when one exists.
      </p>
      <p className="entry-link-row">
        <Link href="/objects" className="text-link">
          Browse objects and ideas
        </Link>
        <Link href="/theorems" className="text-link">
          Browse theorems
        </Link>
      </p>
    </div>
  );
}
