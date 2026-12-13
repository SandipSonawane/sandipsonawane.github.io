import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Vector analogies in a 2-D embedding plane: subtract, add, and land near
// the answer. Coordinates are hand-placed so the offsets work out exactly
// the way they (approximately) do in real embedding spaces.
const PRESETS = [
  {
    label: "king − man + woman",
    a: "king", b: "man", c: "woman", answer: "queen",
    points: {
      man: [2.4, 1.0], woman: [3.2, 1.6], king: [1.2, 1.8], queen: [2.0, 2.4],
      apple: [3.7, 0.5], river: [0.6, 0.5],
    },
  },
  {
    label: "Paris − France + Italy",
    a: "Paris", b: "France", c: "Italy", answer: "Rome",
    points: {
      France: [0.7, 0.8], Paris: [1.1, 2.0], Italy: [1.9, 0.6], Rome: [2.35, 1.85],
      banana: [3.5, 0.6], Tokyo: [3.3, 2.6],
    },
  },
  {
    label: "walked − walk + swim",
    a: "walked", b: "walk", c: "swim", answer: "swam",
    points: {
      walk: [1.0, 1.0], walked: [1.5, 2.1], swim: [2.5, 0.9], swam: [3.0, 2.0],
      chair: [3.6, 0.4], blue: [0.5, 2.6],
    },
  },
];

const W = 320, H = 230, SCALE = 70, OX = 15, OY = 215;
const px = ([x, y]) => [OX + x * SCALE, OY - y * SCALE];

const VectorArithmeticDemo = () => {
  const [preset, setPreset] = useState(0);
  const [step, setStep] = useState(0);

  const { a, b, c, answer, points } = PRESETS[preset];
  const pa = points[a], pb = points[b], pc = points[c];
  // result = a - b + c
  const result = [pa[0] - pb[0] + pc[0], pa[1] - pb[1] + pc[1]];
  const offset = [pa[0] - pb[0], pa[1] - pb[1]];

  const [bx, by] = px(pb);
  const [ax, ay] = px(pa);
  const [cx, cy] = px(pc);
  const [rx, ry] = px(result);

  const pick = (i) => { setPreset(i); setStep(0); };

  const STEP_LABELS = [
    `Show the words in embedding space`,
    `Step 1 — subtract: the arrow ${b} → ${a} isolates the relationship`,
    `Step 2 — add: apply the same arrow starting at ${c}`,
    `Step 3 — nearest word to the result: “${answer}”`,
  ];

  return (
    <DemoCard
      title="Word algebra, visualized"
      caption="The offset between two words is a reusable “relationship arrow.” Carry it to a new starting word and the nearest vocabulary entry to where you land completes the analogy — no rules, just geometry."
    >
      <div className="flex gap-2 flex-wrap mb-3">
        {PRESETS.map((p, i) => (
          <button
            key={p.label}
            onClick={() => pick(i)}
            className={`px-3 py-1 rounded-full text-xs font-mono transition-colors ${
              preset === i
                ? "bg-primary text-primary-content"
                : "bg-base-200 text-base-content hover:bg-base-300"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        {/* all words */}
        {Object.entries(points).map(([word, pt]) => {
          const [x, y] = px(pt);
          const isAnswer = word === answer;
          return (
            <g key={word}>
              <circle
                cx={x} cy={y} r={isAnswer && step >= 3 ? 7 : 4}
                fill={isAnswer && step >= 3 ? "#10b981" : "currentColor"}
                opacity={isAnswer && step >= 3 ? 1 : 0.55}
                className="transition-all duration-300"
              />
              <text x={x + 8} y={y + 4} fontSize="11" fill="currentColor"
                fontWeight={isAnswer && step >= 3 ? 700 : 400}
                opacity={isAnswer && step >= 3 ? 1 : 0.75}>
                {word}
              </text>
            </g>
          );
        })}

        {/* step 1: arrow b -> a */}
        {step >= 1 && (
          <g>
            <line x1={bx} y1={by} x2={ax} y2={ay} stroke="#3b82f6" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />
          </g>
        )}
        {/* step 2: same arrow from c */}
        {step >= 2 && (
          <line x1={cx} y1={cy} x2={px([pc[0] + offset[0], pc[1] + offset[1]])[0]} y2={px([pc[0] + offset[0], pc[1] + offset[1]])[1]}
            stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 4" markerEnd="url(#arrowAmber)" />
        )}
        {/* step 3: result marker */}
        {step >= 2 && (
          <g>
            <circle cx={rx} cy={ry} r="6" fill="none" stroke="#f59e0b" strokeWidth="2" />
            <line x1={rx - 4} y1={ry} x2={rx + 4} y2={ry} stroke="#f59e0b" strokeWidth="1.5" />
            <line x1={rx} y1={ry - 4} x2={rx} y2={ry + 4} stroke="#f59e0b" strokeWidth="1.5" />
          </g>
        )}
        <defs>
          <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
            <path d="M0,0 L7,3 L0,6" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
          </marker>
          <marker id="arrowAmber" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
            <path d="M0,0 L7,3 L0,6" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
          </marker>
        </defs>
      </svg>

      <div className="flex items-center gap-3 mt-2 flex-wrap">
        <button
          onClick={() => setStep((s) => Math.min(s + 1, 3))}
          disabled={step >= 3}
          className={`px-4 py-1.5 text-xs font-bold rounded-full ${
            step >= 3
              ? "bg-base-200 text-base-content/40"
              : "bg-primary text-primary-content hover:opacity-90"
          }`}
        >
          {step >= 3 ? "done" : "next step →"}
        </button>
        {step > 0 && (
          <button
            onClick={() => setStep(0)}
            className="px-3 py-1.5 text-xs font-semibold rounded-full bg-base-200 hover:bg-base-300 text-base-content"
          >
            ↺ Reset
          </button>
        )}
        <span className="text-xs text-base-content/70">{STEP_LABELS[step]}</span>
      </div>
    </DemoCard>
  );
};

export default VectorArithmeticDemo;
