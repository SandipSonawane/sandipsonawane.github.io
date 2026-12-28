import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Generator–evaluator loop vs. self-critique on a design task. The
// self-critic's *rating* inflates while true quality plateaus; a separate,
// skeptical evaluator keeps pressure on — and occasionally forces the
// creative leap a single pass never makes. Numbers are illustrative,
// shaped by Anthropic's published harness-design runs.
const N = 10;
const SELF = {
  quality: [0.42, 0.50, 0.55, 0.57, 0.58, 0.58, 0.58, 0.59, 0.59, 0.59, 0.59],
  rating:  [0.70, 0.82, 0.88, 0.91, 0.93, 0.94, 0.95, 0.95, 0.96, 0.96, 0.96],
  notes: [
    "First pass: dark theme, hero image, three-column grid. Familiar.",
    "\"Looks great — polished and professional.\" Minor spacing tweak.",
    "\"Excellent work.\" Changed a font weight.",
    "\"This is museum quality.\" No substantive change.",
    "Self-rating keeps climbing; the design hasn't moved since iteration 2.",
    "Same design. Same praise.", "Same.", "Same.", "Same.", "Same.",
    "Converged on the first plausible answer — and is sure it's great.",
  ],
};
const EVAL = {
  quality: [0.42, 0.48, 0.55, 0.60, 0.63, 0.66, 0.68, 0.70, 0.71, 0.72, 0.86],
  rating:  [0.35, 0.42, 0.50, 0.55, 0.58, 0.60, 0.62, 0.64, 0.65, 0.66, 0.84],
  notes: [
    "Generator: dark theme, hero image, three-column grid.",
    "Evaluator: \"Generic template. Originality 2/10. Nav collapses on mobile.\"",
    "Evaluator: \"Better hierarchy. Still stock patterns — penalized as 'AI slop'.\"",
    "Evaluator: \"Typography coherent now. Gallery navigation is a plain list.\"",
    "Evaluator: \"Craft is fine. Where is the deliberate creative choice?\"",
    "Evaluator: \"Playwright check: keyboard nav broken on room 3.\"",
    "Evaluator: \"Fixed. Still a website that looks like every website.\"",
    "Evaluator: \"Originality 4/10. Try again.\"",
    "Evaluator: \"Marginal. The dark-theme approach has plateaued.\"",
    "Evaluator: \"Plateau confirmed. Abandon the approach.\"",
    "Generator abandons the template: a 3D room in CSS perspective, artwork on walls, doorway navigation. Evaluator: \"Originality 9/10. Ship.\"",
  ],
};

const W = 400, H = 170;
const px = (i) => 36 + (i / N) * (W - 52);
const py = (y) => H - 28 - y * (H - 50);
const path = (arr, upto) => `M ${arr.slice(0, upto + 1).map((y, i) => `${px(i).toFixed(1)},${py(y).toFixed(1)}`).join(" L ")}`;

const EvaluatorLoopDemo = () => {
  const [mode, setMode] = useState("eval");
  const [it, setIt] = useState(3);
  const d = mode === "eval" ? EVAL : SELF;

  return (
    <DemoCard
      title="Self-critique vs. a separate evaluator"
      caption="Asked to grade its own work, a model 'confidently praises' it — the rating climbs while the design stands still. A separate evaluator, tuned toward skepticism and armed with tools to actually test the output, keeps the gap between rating and reality honest. The curves and costs are illustrative. The late change of direction is based on a real run Anthropic described."
    >
      <div className="flex gap-2 mb-2 flex-wrap items-center">
        <button onClick={() => setMode("self")}
          className={`btn btn-xs ${mode === "self" ? "btn-primary" : "btn-outline"}`}>
          Self-critique (one agent)
        </button>
        <button onClick={() => setMode("eval")}
          className={`btn btn-xs ${mode === "eval" ? "btn-primary" : "btn-outline"}`}>
          Generator + evaluator
        </button>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <line x1={px(0)} y1={py(0)} x2={px(N)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(1)} stroke="currentColor" strokeOpacity="0.25" />
        {[0, 2, 4, 6, 8, 10].map((i) => (
          <text key={i} x={px(i)} y={H - 12} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5">it {i}</text>
        ))}
        {[0.5, 1].map((y) => (
          <line key={y} x1={px(0)} y1={py(y)} x2={px(N)} y2={py(y)} stroke="currentColor" strokeOpacity="0.08" />
        ))}
        <text x="6" y="14" fontSize="9" fill="currentColor" opacity="0.5">score</text>
        <path d={path(d.rating, it)} fill="none" stroke="#9ca3af" strokeWidth="2" strokeDasharray="4 3" />
        <path d={path(d.quality, it)} fill="none" stroke={mode === "eval" ? "#10b981" : "#ef4444"} strokeWidth="2.5" />
        <circle cx={px(it)} cy={py(d.quality[it])} r="5" fill={mode === "eval" ? "#10b981" : "#ef4444"} />
        <text x={px(N)} y={py(d.rating[N]) - 6} textAnchor="end" fontSize="9" fill="#9ca3af" fontWeight="700">
          {mode === "eval" ? "evaluator's score" : "self-rating"}
        </text>
        <text x={px(N)} y={py(d.quality[N]) + (mode === "eval" ? 14 : -6)} textAnchor="end" fontSize="9"
          fill={mode === "eval" ? "#10b981" : "#ef4444"} fontWeight="700">
          true quality (human judge)
        </text>
      </svg>

      <div className="rounded-lg border border-base-300 bg-base-200/40 px-3 py-2 text-xs mb-2 min-h-[44px]">
        <span className="font-mono text-base-content/50">iteration {it}: </span>{d.notes[it]}
      </div>

      <input type="range" min="0" max={N} step="1" value={it}
        onChange={(e) => setIt(Number(e.target.value))}
        className="range range-xs range-primary w-full" />

      <p className="text-xs text-base-content/60 mt-2 font-mono">
        gap between rating and reality at it {it}:{" "}
        <span className={Math.abs(d.rating[it] - d.quality[it]) > 0.2 ? "text-error font-bold" : "text-success font-bold"}>
          {(Math.abs(d.rating[it] - d.quality[it]) * 100).toFixed(0)} pts
        </span>
        <span className="text-base-content/40"> · cost of the loop: ~{mode === "eval" ? `${(it * 22 + 9)}` : `${(it * 3 + 9)}`}, {mode === "eval" ? `${(it * 36 + 20)} min` : `${(it * 4 + 20)} min`}</span>
      </p>
    </DemoCard>
  );
};

export default EvaluatorLoopDemo;
