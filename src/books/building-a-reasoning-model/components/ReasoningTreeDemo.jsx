import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Search over reasoning steps as an explicit tree. A deceptive branch (A)
// scores highest at depth 1 but dead-ends; the correct path hides behind
// a mid-scoring first step (B). Greedy gets trapped; beam search recovers.
const NODES = {
  root: { x: 190, y: 22, label: "problem", score: null },
  A:    { x: 80,  y: 75, label: "try algebra", score: 0.9 },
  B:    { x: 190, y: 75, label: "try cases", score: 0.6 },
  C:    { x: 300, y: 75, label: "guess", score: 0.3 },
  A1:   { x: 40,  y: 128, label: "expand eqn", score: 0.7 },
  A2:   { x: 120, y: 128, label: "substitute", score: 0.5 },
  B1:   { x: 230, y: 128, label: "case n even", score: 0.8 },
  B2:   { x: 300, y: 128, label: "case n odd", score: 0.4 },
  ansA1: { x: 40,  y: 181, label: "answer: 12 ✗", score: 0.2, wrong: true },
  ansA2: { x: 120, y: 181, label: "answer: 9 ✗", score: 0.15, wrong: true },
  ansB1: { x: 230, y: 181, label: "answer: 24 ✓", score: 0.95, correct: true },
  ansB2: { x: 300, y: 181, label: "dead end ✗", score: 0.1, wrong: true },
};
const EDGES = [
  ["root", "A"], ["root", "B"], ["root", "C"],
  ["A", "A1"], ["A", "A2"], ["B", "B1"], ["B", "B2"],
  ["A1", "ansA1"], ["A2", "ansA2"], ["B1", "ansB1"], ["B2", "ansB2"],
];

// reveal order per strategy, then the verdict
const RUNS = {
  greedy: {
    steps: [["root"], ["A", "B", "C"], ["A1", "A2"], ["ansA1"]],
    verdict: { ok: false, text: "Greedy followed the seductive 0.9 branch and committed to a wrong answer. 7 nodes scored." },
    desc: "always descend into the highest-scoring child",
  },
  beam: {
    steps: [["root"], ["A", "B", "C"], ["A1", "A2", "B1", "B2"], ["ansA1", "ansB1"]],
    verdict: { ok: true, text: "Beam kept {A, B} alive, so B1 (0.8) overtook A's children — correct answer found. 10 nodes scored." },
    desc: "keep the best 2 partial chains at every depth",
  },
  exhaustive: {
    steps: [["root"], ["A", "B", "C"], ["A1", "A2", "B1", "B2"], ["ansA1", "ansA2", "ansB1", "ansB2"]],
    verdict: { ok: true, text: "Exhaustive search always finds it — by scoring all 12 nodes. Cost grows exponentially with depth." },
    desc: "expand every branch (tree-of-thoughts with full lookahead)",
  },
};

const ReasoningTreeDemo = () => {
  const [strategy, setStrategy] = useState("greedy");
  const [depth, setDepth] = useState(1);
  const run = RUNS[strategy];
  const visible = new Set(run.steps.slice(0, depth).flat());
  const done = depth >= run.steps.length;

  const color = (n, id) => {
    if (n.correct) return "#10b981";
    if (n.wrong) return "#ef4444";
    if (n.score === null) return "#6b7280";
    return n.score >= 0.7 ? "#3b82f6" : n.score >= 0.5 ? "#8b5cf6" : "#9ca3af";
  };

  return (
    <DemoCard
      title="Search over reasoning steps"
      caption="Each node is a partial chain of thought; numbers are process-reward scores. The trap is real: locally best steps (0.9) are not globally best paths. Beam search buys robustness with extra PRM calls — and this entire machinery is what long-CoT RL models ended up internalizing instead (DeepSeek reported MCTS 'didn't work' for training R1)."
    >
      <div className="flex gap-1.5 mb-1 flex-wrap">
        {Object.entries(RUNS).map(([k, r]) => (
          <button key={k}
            onClick={() => { setStrategy(k); setDepth(1); }}
            className={`btn btn-xs ${strategy === k ? "btn-primary" : "btn-outline"}`}>
            {k === "beam" ? "beam (width 2)" : k}
          </button>
        ))}
      </div>
      <p className="text-xs text-base-content/60 mb-2 mt-1">{run.desc}</p>

      <svg viewBox="0 0 380 205" className="w-full max-w-md mx-auto">
        {EDGES.map(([a, b]) =>
          visible.has(a) && visible.has(b) ? (
            <line key={a + b} x1={NODES[a].x} y1={NODES[a].y + 8} x2={NODES[b].x} y2={NODES[b].y - 10}
              stroke="currentColor" strokeOpacity="0.25" />
          ) : null
        )}
        {Object.entries(NODES).map(([id, n]) =>
          visible.has(id) ? (
            <g key={id}>
              <rect x={n.x - 36} y={n.y - 10} width="72" height="20" rx="5"
                fill={color(n, id)} fillOpacity="0.15" stroke={color(n, id)} strokeWidth="1.2" />
              <text x={n.x} y={n.y + 1} textAnchor="middle" fontSize="7.5" fill="currentColor" fontWeight="600">
                {n.label}
              </text>
              {n.score !== null && (
                <text x={n.x} y={n.y + 8.5} textAnchor="middle" fontSize="6.5" fill={color(n, id)} fontWeight="700">
                  {n.score.toFixed(2)}
                </text>
              )}
            </g>
          ) : null
        )}
      </svg>

      <div className="flex items-center gap-3 mt-2 flex-wrap">
        <button onClick={() => setDepth(Math.min(run.steps.length, depth + 1))}
          disabled={done} className="btn btn-xs btn-primary">
          Expand next depth
        </button>
        <button onClick={() => setDepth(1)} className="btn btn-xs btn-ghost">Reset</button>
        {done && (
          <span className={`text-xs font-semibold ${run.verdict.ok ? "text-success" : "text-error"}`}>
            {run.verdict.text}
          </span>
        )}
      </div>
    </DemoCard>
  );
};

export default ReasoningTreeDemo;
