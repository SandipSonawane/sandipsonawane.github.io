import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The five canonical multi-LLM workflow patterns as mini SVG diagrams,
// with when-to-use and a concrete example for each.
const NODE = { w: 78, h: 26 };
const Box = ({ x, y, label, color = "#3b82f6", dashed }) => (
  <g>
    <rect x={x} y={y} width={NODE.w} height={NODE.h} rx="6"
      fill={color} opacity={dashed ? 0.25 : 0.9}
      stroke={dashed ? color : "none"} strokeDasharray={dashed ? "4 3" : ""} />
    <text x={x + NODE.w / 2} y={y + 17} textAnchor="middle" fontSize="9.5"
      fill={dashed ? color : "white"} fontWeight="700">{label}</text>
  </g>
);
const Arrow = ({ x1, y1, x2, y2 }) => (
  <g stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5">
    <line x1={x1} y1={y1} x2={x2} y2={y2} />
    <circle cx={x2} cy={y2} r="2.5" fill="currentColor" opacity="0.45" stroke="none" />
  </g>
);

const PATTERNS = [
  {
    name: "Prompt chaining",
    when: "The task decomposes into fixed steps, each consuming the last step's output. Add programmatic checks between links.",
    example: "Draft outline → verify section coverage → write post → translate.",
    tradeoff: "Maximum predictability; zero flexibility — the chain can't reorder itself.",
    svg: (
      <svg viewBox="0 0 420 60" className="w-full">
        <Box x={10} y={17} label="step 1" />
        <Arrow x1={88} y1={30} x2={115} y2={30} />
        <Box x={118} y={17} label="gate ✓" color="#9ca3af" />
        <Arrow x1={196} y1={30} x2={223} y2={30} />
        <Box x={226} y={17} label="step 2" />
        <Arrow x1={304} y1={30} x2={331} y2={30} />
        <Box x={334} y={17} label="step 3" />
      </svg>
    ),
  },
  {
    name: "Routing",
    when: "Inputs fall into distinct categories that deserve different prompts, tools, or models.",
    example: "Support triage: refunds → policy-laden prompt; bugs → repo tools; small talk → small cheap model.",
    tradeoff: "Specialization without one bloated do-everything prompt; needs a reliable classifier.",
    svg: (
      <svg viewBox="0 0 420 96" className="w-full">
        <Box x={10} y={35} label="router" color="#8b5cf6" />
        <Arrow x1={88} y1={48} x2={150} y2={16} />
        <Arrow x1={88} y1={48} x2={150} y2={48} />
        <Arrow x1={88} y1={48} x2={150} y2={81} />
        <Box x={153} y={3} label="refund flow" />
        <Box x={153} y={35} label="bug flow" />
        <Box x={153} y={68} label="chat flow" />
      </svg>
    ),
  },
  {
    name: "Parallelization",
    when: "Independent subtasks (sectioning) or independent attempts to aggregate (voting). No subtask needs another's output.",
    example: "Review one PR for security, performance, and style simultaneously; or 5 attempts + majority vote.",
    tradeoff: "Wall-clock wins and diverse perspectives; costs N× tokens.",
    svg: (
      <svg viewBox="0 0 420 96" className="w-full">
        <Box x={10} y={35} label="split" color="#8b5cf6" />
        <Arrow x1={88} y1={48} x2={150} y2={16} />
        <Arrow x1={88} y1={48} x2={150} y2={48} />
        <Arrow x1={88} y1={48} x2={150} y2={81} />
        <Box x={153} y={3} label="worker A" />
        <Box x={153} y={35} label="worker B" />
        <Box x={153} y={68} label="worker C" />
        <Arrow x1={231} y1={16} x2={295} y2={45} />
        <Arrow x1={231} y1={48} x2={295} y2={48} />
        <Arrow x1={231} y1={81} x2={295} y2={51} />
        <Box x={298} y={35} label="aggregate" color="#10b981" />
      </svg>
    ),
  },
  {
    name: "Orchestrator–workers",
    when: "Subtasks can't be predicted up front — a model must decide the decomposition at runtime, then delegate.",
    example: "Lead research agent spawns a subagent per promising source; lead synthesizes summaries.",
    tradeoff: "The agentic pattern: flexible decomposition + context isolation, at coordination cost. The backbone of Chapter 10.",
    svg: (
      <svg viewBox="0 0 420 96" className="w-full">
        <Box x={10} y={35} label="orchestrator" color="#f59e0b" />
        <Arrow x1={88} y1={48} x2={150} y2={16} />
        <Arrow x1={88} y1={48} x2={150} y2={48} />
        <Arrow x1={88} y1={48} x2={150} y2={81} />
        <Box x={153} y={3} label="subagent" dashed color="#3b82f6" />
        <Box x={153} y={35} label="subagent" dashed color="#3b82f6" />
        <Box x={153} y={68} label="subagent" dashed color="#3b82f6" />
        <Arrow x1={231} y1={16} x2={295} y2={45} />
        <Arrow x1={231} y1={48} x2={295} y2={48} />
        <Arrow x1={231} y1={81} x2={295} y2={51} />
        <Box x={298} y={35} label="synthesize" color="#10b981" />
      </svg>
    ),
  },
  {
    name: "Evaluator–optimizer",
    when: "Clear evaluation criteria exist and iteration demonstrably helps — one model generates, another critiques, loop.",
    example: "Translator drafts; critic flags tone and idiom misses; translator revises. Two rounds, much better output.",
    tradeoff: "Quality climbs while criteria are real; degenerates into a mutual-admiration loop when they're vague.",
    svg: (
      <svg viewBox="0 0 420 80" className="w-full">
        <Box x={40} y={27} label="generator" />
        <Arrow x1={118} y1={33} x2={235} y2={33} />
        <Box x={238} y={20} label="evaluator" color="#ec4899" />
        <path d="M 250 46 C 220 70, 130 70, 105 50" fill="none"
          stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
        <circle cx={105} cy={50} r="2.5" fill="currentColor" opacity="0.45" />
        <text x={180} y={74} fontSize="9" fill="currentColor" opacity="0.55">feedback → revise</text>
        <Arrow x1={316} y1={33} x2={360} y2={33} />
        <text x={385} y={36} fontSize="9.5" fill="#10b981" fontWeight="700">ship ✓</text>
      </svg>
    ),
  },
];

const PatternExplorerDemo = () => {
  const [i, setI] = useState(3);
  const p = PATTERNS[i];

  return (
    <DemoCard
      title="The five workflow patterns"
      caption="From Anthropic's 'Building Effective Agents': five composable shapes that cover most multi-LLM systems. Four are workflows — code owns the structure. Only orchestrator–workers hands structural decisions to a model."
    >
      <div className="flex gap-1.5 mb-3 flex-wrap">
        {PATTERNS.map((pat, j) => (
          <button
            key={j}
            onClick={() => setI(j)}
            className={`btn btn-xs ${j === i ? "btn-primary" : "btn-outline"}`}
          >
            {pat.name}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-base-300 bg-base-200/30 p-2 mb-3">
        {p.svg}
      </div>

      <div className="text-xs space-y-1.5">
        <p><span className="font-bold">Use when: </span>{p.when}</p>
        <p><span className="font-bold">Example: </span>{p.example}</p>
        <p className="text-base-content/60"><span className="font-bold">Trade-off: </span>{p.tradeoff}</p>
      </div>
    </DemoCard>
  );
};

export default PatternExplorerDemo;
