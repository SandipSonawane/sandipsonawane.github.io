import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Quiz: for each capability need, pick the right home — tool, MCP server,
// skill, or system prompt/CLAUDE.md. Feedback explains the boundary.
const QUESTIONS = [
  {
    need: "The agent must be able to query our Postgres analytics database.",
    answer: "MCP server",
    why: "It's connectivity to an external system — new actions the agent literally couldn't take before. That's tool territory, and MCP is how tools for standard systems arrive prepackaged.",
  },
  {
    need: "Our quarterly report has a 14-step build process with specific tables, formats, and sign-offs.",
    answer: "Skill",
    why: "The agent already has the tools (SQL, files); what's missing is procedural knowledge used only sometimes. Package it as a skill: discovered when relevant, dormant otherwise.",
  },
  {
    need: "Every response in this repo should use our logger, never print(), and reference issues as ACME-123.",
    answer: "CLAUDE.md",
    why: "Small, universally applicable, needed every session in this project — that's standing instructions. A skill would add a discovery step for something that should simply always hold.",
  },
  {
    need: "Convert any uploaded PDF bank statement into normalized CSV rows, reliably, the same way every time.",
    answer: "Skill",
    why: "A skill — specifically one bundling a script. The parsing should be deterministic code the skill ships; the SKILL.md tells the agent when and how to run it. Token-cheap and far more reliable than re-deriving parsing logic each session.",
  },
  {
    need: "The agent needs to take screenshots of the app it's building so it can check its own UI work.",
    answer: "Tool",
    why: "A new I/O capability of the harness itself — there's nothing to know, just something it must be able to do. Build it as a first-party tool (or adopt an existing browser MCP server if one fits).",
  },
  {
    need: "Support agents must follow our refund-approval decision tree, which references three policy docs.",
    answer: "Skill",
    why: "Procedure + reference docs + occasional use = a skill with bundled files. Level 1 costs a sentence; the decision tree and policies load only when a refund case appears.",
  },
];

const OPTIONS = ["Tool", "MCP server", "Skill", "CLAUDE.md"];

const CapabilityRouterDemo = () => {
  const [picks, setPicks] = useState({});
  const score = QUESTIONS.filter((q, i) => picks[i] === q.answer).length;
  const answered = Object.keys(picks).length;

  return (
    <DemoCard
      title="Where does this capability live?"
      caption="The boundaries in one line each: tools grant actions, MCP connects systems, skills package know-how, CLAUDE.md states what always holds. Most architecture mistakes are capabilities homed one layer too eager (always loaded) or too lazy (never found)."
    >
      {QUESTIONS.map((q, i) => (
        <div key={i} className="mb-2.5 p-2.5 rounded-lg border border-base-300 bg-base-200/40">
          <div className="text-[12.5px] mb-1.5">{q.need}</div>
          <div className="flex gap-1.5 flex-wrap">
            {OPTIONS.map((o) => {
              const picked = picks[i] === o;
              const isAnswer = q.answer === o;
              return (
                <button
                  key={o}
                  onClick={() => setPicks({ ...picks, [i]: o })}
                  className={`btn btn-xs ${
                    picked ? (isAnswer ? "btn-success" : "btn-error") : "btn-outline"
                  }`}
                >
                  {o}
                </button>
              );
            })}
          </div>
          {picks[i] && (
            <p className="text-[11px] text-base-content/60 mt-1.5">
              {picks[i] === q.answer ? "✓ " : `✗ Better home: ${q.answer}. `}
              {q.why}
            </p>
          )}
        </div>
      ))}
      <div className="text-sm font-bold mt-2">
        {answered === QUESTIONS.length
          ? `Score: ${score}/${QUESTIONS.length}${score === QUESTIONS.length ? " — perfect routing 🧭" : ""}`
          : `${answered}/${QUESTIONS.length} answered`}
      </div>
    </DemoCard>
  );
};

export default CapabilityRouterDemo;
