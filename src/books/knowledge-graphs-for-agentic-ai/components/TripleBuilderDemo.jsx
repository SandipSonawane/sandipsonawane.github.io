import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Pick a sentence, watch it decompose into (subject, predicate, object)
// triples, and see those triples rendered as the small graph they are.
const EXAMPLES = {
  a: {
    sentence: "Acme Robotics acquired NimbleParts in March 2024.",
    nodes: [
      { id: "Acme Robotics", x: 70, y: 70 },
      { id: "NimbleParts", x: 330, y: 70 },
    ],
    edges: [{ from: "Acme Robotics", to: "NimbleParts", label: "ACQUIRED", prop: "date: March 2024" }],
  },
  b: {
    sentence: "Dr. Elena Vasquez leads the Payments team, which owns orders-db.",
    nodes: [
      { id: "Elena Vasquez", x: 55, y: 40 },
      { id: "Payments team", x: 200, y: 110 },
      { id: "orders-db", x: 345, y: 180 },
    ],
    edges: [
      { from: "Elena Vasquez", to: "Payments team", label: "LEADS" },
      { from: "Payments team", to: "orders-db", label: "OWNS" },
    ],
  },
  c: {
    sentence: "The GraphRAG paper was published by Microsoft Research in April 2024.",
    nodes: [
      { id: "GraphRAG paper", x: 70, y: 70 },
      { id: "Microsoft Research", x: 330, y: 70 },
    ],
    edges: [{ from: "GraphRAG paper", to: "Microsoft Research", label: "PUBLISHED_BY", prop: "date: April 2024" }],
  },
};

const nodeAt = (nodes, id) => nodes.find((n) => n.id === id);

const TripleBuilderDemo = () => {
  const [key, setKey] = useState("b");
  const ex = EXAMPLES[key];

  return (
    <DemoCard
      title="A sentence becomes a graph"
      caption="Every edge is a (subject, predicate, object) triple. Anything that further describes the relationship itself — like a date — can live as a property on the edge, which is exactly what a property graph is for (next section)."
    >
      <div className="flex gap-2 mb-3 flex-wrap">
        {Object.entries(EXAMPLES).map(([k, e]) => (
          <button
            key={k}
            onClick={() => setKey(k)}
            className={`btn btn-xs ${key === k ? "btn-primary" : "btn-outline"}`}
          >
            Sentence {k.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="text-sm font-mono p-3 rounded-lg bg-base-200 mb-3">"{ex.sentence}"</div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50 mb-1">
            triples
          </div>
          {ex.edges.map((e, i) => (
            <div key={i} className="font-mono text-[11px] p-2 mb-1.5 rounded-lg border border-base-300 bg-base-200/40">
              <span className="text-primary font-bold">{e.from}</span>{" "}
              <span className="text-secondary">{e.label}</span>{" "}
              <span className="text-primary font-bold">{e.to}</span>
              {e.prop && <div className="text-base-content/50 mt-0.5">{`{ ${e.prop} }`}</div>}
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-base-300 bg-base-100 flex items-center justify-center">
          <svg viewBox="0 0 400 220" className="w-full h-[180px]">
            {ex.edges.map((e, i) => {
              const from = nodeAt(ex.nodes, e.from);
              const to = nodeAt(ex.nodes, e.to);
              const mx = (from.x + to.x) / 2;
              const my = (from.y + to.y) / 2;
              return (
                <g key={i}>
                  <line
                    x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                    stroke="currentColor" className="text-base-content/30" strokeWidth="1.5"
                    markerEnd="url(#arrow)"
                  />
                  <rect x={mx - 34} y={my - 18} width="68" height="14" fill="currentColor" className="text-base-200" rx="3" />
                  <text x={mx} y={my - 8} textAnchor="middle" fontSize="8.5" className="fill-secondary font-bold">
                    {e.label}
                  </text>
                </g>
              );
            })}
            <defs>
              <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" className="fill-base-content/30" />
              </marker>
            </defs>
            {ex.nodes.map((n, i) => (
              <g key={i}>
                <circle cx={n.x} cy={n.y} r="30" className="fill-primary/15 stroke-primary" strokeWidth="1.5" />
                <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="middle" fontSize="8" className="fill-base-content font-semibold">
                  {n.id.length > 14 ? n.id.slice(0, 13) + "…" : n.id}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </DemoCard>
  );
};

export default TripleBuilderDemo;
