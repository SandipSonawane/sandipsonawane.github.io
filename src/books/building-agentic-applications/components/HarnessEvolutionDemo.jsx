import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Observability-driven harness evolution: each iteration edits one harness
// component, states a falsifiable prediction, runs the benchmark, and
// keeps or reverts. The score climbs past the human-designed baseline; the
// weak edits are the prompt edits. Shaped by the published Terminal-Bench 2
// trajectory (69.7 → 77.0 over 10 iterations, human baseline 71.9).
const START = 69.7;
const HUMAN = 71.9;
const EDITS = [
  { comp: "middleware", edit: "Require a verification step (run tests / re-read output) before the agent may claim completion", pred: +2.0, actual: +1.6, evidence: "31% of failures were 'declared done, wasn't'" },
  { comp: "tools", edit: "Raise bash output cap from 4k → 20k characters", pred: +1.0, actual: -1.2, evidence: "12 tasks truncated key output" },
  { comp: "middleware", edit: "Doom-loop detector: after 3 identical failing commands, inject 'this approach is not working; change strategy'", pred: +2.5, actual: +2.0, evidence: "18% of failures were retry loops" },
  { comp: "prompt", edit: "Rewrite system prompt for a more 'senior engineer' tone", pred: +1.5, actual: +0.2, evidence: "hunch" },
  { comp: "memory", edit: "Add a scratchpad file tool and instruct the agent to log hypotheses there", pred: +1.5, actual: +1.5, evidence: "long tasks lost track of tried approaches" },
  { comp: "tools", edit: "Return only the last 30 lines of stack traces, with a 'show full' option", pred: +0.8, actual: +0.6, evidence: "error results averaged 2.1k tokens" },
  { comp: "context", edit: "Pin tool-definition order and trim schemas (cache-stable prefix)", pred: +0.3, actual: +0.2, evidence: "cache hit rate 41% → 88%; −8% tokens" },
  { comp: "loop", edit: "Batch independent file reads into one turn", pred: +0.5, actual: +0.4, evidence: "avg 14 serial reads per task" },
  { comp: "prompt", edit: "Cut system prompt by 40%, keeping only principles with reasons", pred: +0.5, actual: +0.4, evidence: "attention diluted; rules never referenced in traces" },
  { comp: "middleware", edit: "Hook: block 'done' if the task's tests were never executed this session", pred: +1.2, actual: +0.4, evidence: "residual 'no tests run' completions" },
];

const COMP_COLOR = { middleware: "#ec4899", tools: "#8b5cf6", prompt: "#9ca3af", memory: "#10b981", context: "#f59e0b", loop: "#f97316" };

const W = 400, H = 150;
const px = (i) => 36 + (i / EDITS.length) * (W - 52);
const py = (y) => H - 26 - ((y - 66) / 13) * (H - 46);

const HarnessEvolutionDemo = () => {
  const [it, setIt] = useState(0);

  // score trajectory with keep/revert
  const scores = [START];
  let cur = START;
  EDITS.forEach((e) => { if (e.actual > 0) cur = +(cur + e.actual).toFixed(1); scores.push(cur); });
  const shown = scores.slice(0, it + 1);
  const e = it > 0 ? EDITS[it - 1] : null;
  const kept = e && e.actual > 0;

  return (
    <DemoCard
      title="Evolving a harness against a benchmark"
      caption="The start (69.7), the finish (77.0) and the human-designed Codex CLI harness (71.9) are from the Agentic Harness Engineering paper, arXiv 2604.25850. The ten individual edits and their scores are invented to show the mechanism. The pattern they follow, where tools, middleware and memory pay and prompt wording doesn't, is the paper's finding."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <line x1={px(0)} y1={py(66)} x2={px(EDITS.length)} y2={py(66)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(0)} y1={py(66)} x2={px(0)} y2={py(79)} stroke="currentColor" strokeOpacity="0.25" />
        {[68, 72, 76].map((y) => (
          <g key={y}>
            <line x1={px(0)} y1={py(y)} x2={px(EDITS.length)} y2={py(y)} stroke="currentColor" strokeOpacity="0.08" />
            <text x={px(0) - 4} y={py(y) + 3} textAnchor="end" fontSize="8.5" fill="currentColor" opacity="0.5">{y}</text>
          </g>
        ))}
        <line x1={px(0)} y1={py(HUMAN)} x2={px(EDITS.length)} y2={py(HUMAN)} stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x={px(EDITS.length)} y={py(HUMAN) - 4} textAnchor="end" fontSize="9" fill="#ef4444" fontWeight="700">human-designed harness {HUMAN}</text>
        {[0, 5, 10].map((i) => (
          <text key={i} x={px(i)} y={H - 10} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5">it {i}</text>
        ))}
        <path d={`M ${shown.map((y, i) => `${px(i).toFixed(1)},${py(y).toFixed(1)}`).join(" L ")}`}
          fill="none" stroke="#3b82f6" strokeWidth="2.5" />
        {shown.map((y, i) => (
          <circle key={i} cx={px(i)} cy={py(y)} r={i === it ? 5 : 3}
            fill={i > 0 && EDITS[i - 1].actual <= 0 ? "#ef4444" : "#3b82f6"} />
        ))}
        <text x={px(it) + (it === 0 ? 9 : 0)} y={py(shown[it]) - (it === 0 ? -4 : 9)} textAnchor={it === 0 ? "start" : it === EDITS.length ? "end" : "middle"} fontSize="10" fill="#3b82f6" fontWeight="700">{shown[it]}%</text>
      </svg>

      <div className="rounded-lg border border-base-300 bg-base-200/40 p-2.5 text-xs mb-2 min-h-[84px]">
        {e ? (
          <>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-[9.5px] uppercase tracking-wide font-bold px-1.5 py-0.5 rounded text-white" style={{ background: COMP_COLOR[e.comp] }}>{e.comp}</span>
              <span className="font-semibold">Iteration {it}</span>
              <span className={`ml-auto font-mono font-bold ${kept ? "text-success" : "text-error"}`}>
                {kept ? "KEPT" : "REVERTED"}
              </span>
            </div>
            <div className="mb-1">{e.edit}</div>
            <div className="font-mono text-[11px] text-base-content/60">
              evidence: {e.evidence} · predicted {e.pred > 0 ? "+" : ""}{e.pred.toFixed(1)} · actual{" "}
              <span className={kept ? "text-success" : "text-error"}>{e.actual > 0 ? "+" : ""}{e.actual.toFixed(1)}</span>
              {Math.abs(e.actual - e.pred) > 1 && <span className="text-warning"> · prediction was wrong — contract falsified</span>}
            </div>
          </>
        ) : (
          <div className="text-base-content/60">Seed harness: {START}% pass@1. Traces collected; failure taxonomy built from them. Step through the edits.</div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button onClick={() => setIt(Math.min(EDITS.length, it + 1))} disabled={it >= EDITS.length} className="btn btn-xs btn-primary">Next iteration</button>
        <button onClick={() => setIt(0)} className="btn btn-xs btn-ghost">Reset</button>
        <span className="text-xs text-base-content/50">
          {it === EDITS.length ? `final ${scores[EDITS.length]}% — +${(scores[EDITS.length] - START).toFixed(1)} pts, 1 revert` : `${EDITS.length - it} iterations left`}
        </span>
      </div>
    </DemoCard>
  );
};

export default HarnessEvolutionDemo;
