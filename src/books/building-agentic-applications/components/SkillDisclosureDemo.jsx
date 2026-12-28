import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Progressive disclosure, animated: five skills installed, a task arrives,
// and context fills only as deeper levels actually load.
const SKILLS = [
  { name: "pdf-processing", desc: "Extract text/tables from PDFs, fill forms, merge", match: false },
  { name: "brand-guidelines", desc: "Apply Acme brand voice, colors, and legal footers", match: false },
  { name: "quarterly-report", desc: "Build the quarterly finance report from the data warehouse", match: true },
  { name: "code-review", desc: "Run Acme's code review checklist on a diff", match: false },
  { name: "customer-email", desc: "Draft customer emails in approved templates", match: false },
];

const LEVELS = [
  {
    name: "Level 1 · Metadata (always in context)",
    tokens: 5 * 22,
    detail: "Five skills installed; only name + description loaded — ~22 tokens each. This is the whole standing cost of having a skill library.",
  },
  {
    name: "Level 2 · SKILL.md body (loaded on match)",
    tokens: 5 * 22 + 1400,
    detail: "The task mentions the quarterly report, so the agent reads that one skill's SKILL.md: the procedure, the warehouse tables to use, formatting rules. The other four stay dormant.",
  },
  {
    name: "Level 3 · Bundled files & scripts (on demand)",
    tokens: 5 * 22 + 1400 + 900,
    detail: "Step 4 of the procedure says 'for chart styling, read charts.md; generate via make_report.py'. The agent reads the reference file and runs the script — executable code, not tokens, does the deterministic part.",
  },
];

const SkillDisclosureDemo = () => {
  const [lvl, setLvl] = useState(0);
  const L = LEVELS[lvl];
  const pct = (L.tokens / 1000000) * 100;

  return (
    <DemoCard
      title="Progressive disclosure, level by level"
      caption="A skill library scales because depth is paid for only when used: dozens of skills can sit installed for the price of a paragraph, and even an activated skill loads only the layers the task touches."
    >
      <div className="text-sm font-mono p-3 rounded-lg bg-base-200 mb-3">
        <span className="font-bold">Task:</span> "Put together the Q2 finance
        report for the board meeting."
      </div>

      <div className="flex gap-2 mb-3 flex-wrap">
        {LEVELS.map((l, i) => (
          <button
            key={i}
            onClick={() => setLvl(i)}
            className={`btn btn-xs ${lvl === i ? "btn-primary" : "btn-outline"}`}
          >
            Level {i + 1}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-3">
        {SKILLS.map((s, i) => {
          const activated = s.match && lvl >= 1;
          return (
            <div
              key={i}
              className={`rounded-lg border px-2.5 py-1.5 text-[11.5px] ${
                activated
                  ? "border-success/60 bg-success/10"
                  : "border-base-300 bg-base-200/40 opacity-80"
              }`}
            >
              <div className="font-mono font-bold">
                {s.name}
                {activated && (
                  <span className="ml-1 text-[9px] uppercase tracking-wide text-success">
                    ● active{lvl >= 2 ? " +files +script" : ""}
                  </span>
                )}
              </div>
              <div className="text-base-content/60">{s.desc}</div>
            </div>
          );
        })}
      </div>

      <div className="rounded-lg border border-base-300 p-3 mb-2">
        <div className="font-bold text-xs mb-1">{L.name}</div>
        <p className="text-xs text-base-content/70">{L.detail}</p>
      </div>

      <div className="flex justify-between text-xs font-semibold mb-0.5">
        <span>Context spent on skills</span>
        <span className="font-mono">
          ~{L.tokens.toLocaleString()} tokens ({pct < 0.1 ? "<0.1" : pct.toFixed(1)}% of window)
        </span>
      </div>
      <div className="h-2.5 rounded-full bg-base-200 overflow-hidden">
        <div
          className="h-full bg-success transition-all duration-500"
          style={{ width: `${Math.max(0.5, pct * 150)}%` }}
        />
      </div>
      <p className="text-[10px] text-base-content/40 mt-1">
        (bar scale exaggerated 150× — at true scale all three levels would be invisible)
      </p>
    </DemoCard>
  );
};

export default SkillDisclosureDemo;
