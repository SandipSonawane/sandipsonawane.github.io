import React, { useState } from "react";
import DemoCard from "./DemoCard";

// One Harness² step at k = 1, following the paper's JobBench case study
// (Figure 9): 43.1 before, 77.8 after. The four edits are the paper's; the
// wording of the runs is paraphrased.
const FILES = ["system prompt", "guardrails", "memory", "skills", "tool guidance", "scripts", "subagents", "plugin"];

const STAGES = [
  {
    name: "Reference",
    edits: {},
    head: "Run the task once with the standard harness",
    body: [
      "The agent writes a planning memo from four files: schedule, venue, labor and budget.",
      "It never reconciles the numbers across those files.",
      "It never reopens the files it wrote, so missing sections go unnoticed.",
    ],
    note: "The trace shows how the harness behaves. It can't show whether the memo is right, because nobody has an answer key.",
  },
  {
    name: "Propose",
    edits: { guardrails: "habit", scripts: "habit", skills: "domain", "tool guidance": "domain" },
    head: "Draft two candidate harnesses",
    body: [
      "Habit candidate: a guardrail to list every input and trace each figure to its source, plus a script that reopens and checks the output files.",
      "Domain candidate: a skill for reconciling schedule, venue, labor and budget files, plus guidance on their number formats.",
    ],
    note: "Splitting the two scopes matters. In the paper's ablation, replacing them with two generic editors cost 2.9 points on one benchmark and 3.7 on the other.",
  },
  {
    name: "Probe",
    edits: { guardrails: "habit", scripts: "habit", skills: "domain", "tool guidance": "domain" },
    head: "Run each candidate on the same task and compare behavior",
    body: [
      "Did the habit candidate trace figures and reopen its files? The reference didn't.",
      "Did the domain candidate reconcile across all four files? The reference didn't.",
      "Did either one break something that used to work?",
    ],
    note: "This is evidence about behavior, not correctness. A run can change for the better by luck, which is why conclusions stay modest.",
  },
  {
    name: "Compose",
    edits: { guardrails: "kept", scripts: "kept", skills: "kept", "tool guidance": "kept" },
    head: "Build the final harness from edits with a visible effect",
    body: [
      "Here all four edits are kept. On other tasks the composer merges, rewrites or drops them, or keeps the original harness.",
      "The final run cross-references the figures and restores the missing sections.",
    ],
    note: "Scored afterwards for the paper, this task went from 43.1 to 77.8. The system itself never saw either number.",
  },
  {
    name: "Reflect",
    edits: {},
    head: "Teach the improver, then reset",
    body: [
      "Save the adopted harness to a library with a note on when it applies and what evidence supports it.",
      "Start the next task from the standard harness again.",
      "When proposing edits next time, consult the library.",
    ],
    note: "Without the library, scores fell by 3.1 points on one benchmark and 1.8 on the other. Experience carries over. The specialized harness doesn't.",
  },
];

const TONE = {
  habit: "border-info bg-info/15",
  domain: "border-warning bg-warning/15",
  kept: "border-success bg-success/15",
};

const ProposeProbeComposeDemo = () => {
  const [i, setI] = useState(0);
  const s = STAGES[i];

  return (
    <DemoCard
      title="One Harness² improvement step"
      caption="Based on a case study in the Harness² paper (arXiv 2610.14224, Figure 9). One step means four full runs of the task plus the editing sessions, so it suits work where quality is worth several times the cost."
    >
      <div className="flex gap-1.5 mb-3 flex-wrap">
        {STAGES.map((x, j) => (
          <button key={x.name} onClick={() => setI(j)} aria-pressed={i === j}
            className={`btn btn-xs ${i === j ? "btn-primary" : "btn-outline"}`}>{j + 1}. {x.name}</button>
        ))}
      </div>

      <div className="text-[11px] text-base-content/60 mb-1.5">The eight files that make up the harness</div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-3">
        {FILES.map((f) => {
          const e = s.edits[f];
          return (
            <div key={f} className={`rounded-lg border px-2 py-1.5 transition-colors ${e ? TONE[e] : "border-base-300 bg-base-200/40"}`}>
              <div className={`text-xs ${e ? "font-bold" : "text-base-content/60"}`}>{f}</div>
              <div className="text-[10.5px] text-base-content/60">
                {e === "habit" ? "habit edit" : e === "domain" ? "domain edit" : e === "kept" ? "edit kept" : "standard"}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-lg border border-base-300 p-3 mb-3 min-h-[150px]">
        <div className="font-bold text-sm mb-1.5">{s.head}</div>
        <ul className="list-disc pl-5 text-[12.5px] space-y-1 mb-2">
          {s.body.map((b) => <li key={b}>{b}</li>)}
        </ul>
        <p className="text-[12px] text-base-content/70">{s.note}</p>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={() => setI(Math.min(STAGES.length - 1, i + 1))} disabled={i === STAGES.length - 1}
          className="btn btn-xs btn-primary">Next step</button>
        <button onClick={() => setI(0)} className="btn btn-xs btn-ghost">Start over</button>
      </div>
    </DemoCard>
  );
};

export default ProposeProbeComposeDemo;
