import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A simplified illustration (not a literal algorithm run) of the class of
// mistake Leiden's refinement phase catches: Louvain's aggregation phase
// can label a node into a community it shares zero edges with.
const NODES = [
  { id: "A", x: 60, y: 50 }, { id: "B", x: 140, y: 40 }, { id: "C", x: 150, y: 110 }, { id: "D", x: 80, y: 130 },
  { id: "E", x: 230, y: 170 },
  { id: "F", x: 260, y: 90 }, { id: "G", x: 340, y: 50 }, { id: "H", x: 350, y: 130 }, { id: "I", x: 300, y: 170 }, { id: "J", x: 260, y: 40 },
];
const EDGES = [
  ["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"],
  ["D", "F"],
  ["E", "F"],
  ["F", "G"], ["F", "H"], ["G", "J"], ["H", "I"], ["I", "F"],
];

const VIEWS = {
  louvain: {
    label: "Louvain (greedy aggregation)",
    groups: { A: 1, B: 1, C: 1, D: 1, E: 1, F: 2, G: 2, H: 2, I: 2, J: 2 },
    note: 'Louvain\'s aggregation phase merged node E into Community 1 — but E has zero edges to any node in {A,B,C,D}. Its only edge is to F, in Community 2. Community 1 is, as labeled, internally disconnected.',
  },
  leiden: {
    label: "Leiden (with refinement phase)",
    groups: { A: 1, B: 1, C: 1, D: 1, E: 2, F: 2, G: 2, H: 2, I: 2, J: 2 },
    note: "Leiden's refinement phase checks every community for internal connectivity after the aggregation step. Community 1 without E is well-connected; E is well-connected to Community 2 instead — so E moves.",
  },
};

const COLORS = { 1: "#3b82f6", 2: "#f59e0b" };

const LeidenClusterDemo = () => {
  const [view, setView] = useState("louvain");
  const v = VIEWS[view];
  const nodeAt = (id) => NODES.find((n) => n.id === id);

  return (
    <DemoCard
      title="Why Leiden replaced Louvain"
      caption="A simplified illustration of the mistake class, not a literal step-by-step algorithm trace: Louvain has no step that verifies a community is actually one connected piece. Leiden adds exactly that check."
    >
      <div className="flex gap-2 mb-3">
        {Object.entries(VIEWS).map(([k, cfg]) => (
          <button key={k} onClick={() => setView(k)} className={`btn btn-xs ${view === k ? "btn-primary" : "btn-outline"}`}>
            {cfg.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-base-300 bg-base-100 flex items-center justify-center mb-2">
        <svg viewBox="0 0 400 210" className="w-full h-[190px]">
          {EDGES.map(([a, b], i) => {
            const na = nodeAt(a), nb = nodeAt(b);
            return <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="currentColor" className="text-base-content/25" strokeWidth="1.5" />;
          })}
          {NODES.map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="16" fill={COLORS[v.groups[n.id]]} fillOpacity="0.25" stroke={COLORS[v.groups[n.id]]} strokeWidth={n.id === "E" ? 3 : 1.5} />
              <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="middle" fontSize="10" className="fill-base-content font-bold">{n.id}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex gap-3 mb-2 text-[10px]">
        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: COLORS[1] }} /> Community 1</span>
        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: COLORS[2] }} /> Community 2</span>
      </div>

      <p className="text-xs text-base-content/70">{v.note}</p>
    </DemoCard>
  );
};

export default LeidenClusterDemo;
