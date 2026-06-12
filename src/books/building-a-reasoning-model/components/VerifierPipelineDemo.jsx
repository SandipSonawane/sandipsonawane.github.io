import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The math-verifier pipeline from Raschka-style eval code: extract the
// boxed answer, normalize it, parse it symbolically, compare to ground
// truth. Four canned model outputs exercise the interesting paths.
const CASES = [
  {
    name: "Clean boxed answer",
    raw: "…so the total is fourteen thirds.\n**Final Answer:**\n\\[ \\boxed{\\dfrac{14}{3}} \\]",
    extract: "\\dfrac{14}{3}",
    normalized: "14/3",
    parsed: "14/3",
    verdict: true,
    lesson: "The happy path: rfind the last \\boxed{…}, walk braces to extract, strip LaTeX wrappers, parse, compare.",
  },
  {
    name: "Unreduced fraction",
    raw: "Adding the parts gives 28 sixths.\n\\[ \\boxed{28/6} \\]",
    extract: "28/6",
    normalized: "28/6",
    parsed: "14/3",
    verdict: true,
    lesson: "String comparison would grade this WRONG. Symbolic parsing (SymPy-style) reduces 28/6 → 14/3 and grades the math, not the formatting.",
  },
  {
    name: "Variable assignment in box",
    raw: "Therefore:\n\\[ \\boxed{x = \\frac{14}{3}} \\]",
    extract: "x = \\frac{14}{3}",
    normalized: "14/3",
    parsed: "14/3",
    verdict: true,
    lesson: "Normalization strips the 'x =' prefix and the \\frac wrapper. Every rule here was added because some real model output broke the previous version.",
  },
  {
    name: "No box at all",
    raw: "The answer is approximately 4.6667, give or take.",
    extract: "(no \\boxed found → fallback: last number) 4.6667",
    normalized: "4.6667",
    parsed: "4.6667",
    verdict: false,
    lesson: "4.6667 ≈ 14/3 to four decimals — but exact symbolic equality fails. Mathematically close, graded wrong. Format compliance is PART of what verifier benchmarks measure; this is why eval prompts instruct models to answer in \\boxed{}.",
  },
];

const STAGES = ["Extract", "Normalize", "Parse", "Compare"];

const VerifierPipelineDemo = () => {
  const [sel, setSel] = useState(0);
  const [stage, setStage] = useState(0);
  const c = CASES[sel];

  const stageOut = [
    c.extract,
    c.normalized,
    c.parsed,
    c.verdict ? "equivalent to ground truth 14/3 → CORRECT ✓" : "not equal to 14/3 → WRONG ✗",
  ];

  return (
    <DemoCard
      title="A math verifier, stage by stage"
      caption="Ground truth for this problem: 14/3. The pipeline is mundane string-and-symbol engineering — and it IS the reward function: chapter 8's reinforcement learning optimizes exactly what this code accepts, bugs and all."
    >
      <div className="flex gap-1.5 flex-wrap mb-3">
        {CASES.map((x, i) => (
          <button key={i} onClick={() => { setSel(i); setStage(0); }}
            className={`btn btn-xs ${sel === i ? "btn-primary" : "btn-outline"}`}>
            {x.name}
          </button>
        ))}
      </div>

      <pre className="whitespace-pre-wrap font-mono text-[11px] bg-base-200 p-2.5 rounded-lg mb-3">{c.raw}</pre>

      <div className="flex items-stretch gap-1.5 mb-3">
        {STAGES.map((s, i) => (
          <React.Fragment key={s}>
            <button onClick={() => setStage(i)}
              className={`flex-1 px-1 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                i < stage ? "border-success/50 bg-success/10 text-success"
                : i === stage ? "border-primary bg-primary/10 text-primary"
                : "border-base-300 text-base-content/40"
              }`}>
              {i + 1}. {s}
            </button>
            {i < STAGES.length - 1 && <span className="self-center text-base-content/30">→</span>}
          </React.Fragment>
        ))}
      </div>

      <div className={`p-2.5 rounded-lg border font-mono text-xs mb-2 ${
        stage === 3 ? (c.verdict ? "border-success/60 bg-success/10" : "border-error/60 bg-error/10") : "border-base-300 bg-base-200/50"
      }`}>
        <span className="text-base-content/50">{STAGES[stage]} output: </span>
        <span className="font-bold">{stageOut[stage]}</span>
      </div>

      <div className="flex gap-2 mb-2">
        <button onClick={() => setStage(Math.min(3, stage + 1))} disabled={stage >= 3}
          className="btn btn-xs btn-primary">Next stage</button>
        <button onClick={() => setStage(0)} className="btn btn-xs btn-ghost">Restart</button>
      </div>

      <p className="text-xs text-base-content/70 m-0">{c.lesson}</p>
    </DemoCard>
  );
};

export default VerifierPipelineDemo;
