import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A "dreaming" pass: raw per-session memories → consolidated memory.
// Duplicates merge, contradictions resolve toward the newest evidence,
// one-offs get pruned, and recurring mistakes become rules.
const RAW = [
  { s: 2, text: "Ran migrations against staging; DB had been reset — lost test data.", kind: "incident" },
  { s: 3, text: "User asked for smaller PRs (this one was 1,400 lines).", kind: "preference" },
  { s: 4, text: "test_sync failed; retried 3× then passed. Probably flaky.", kind: "observation" },
  { s: 5, text: "Staging DB reset again (Monday). Re-seeded from fixtures.", kind: "incident" },
  { s: 5, text: "Used raw print() — user pointed to the logger convention.", kind: "correction" },
  { s: 6, text: "User: 'please keep PRs under ~300 lines'.", kind: "preference" },
  { s: 7, text: "test_sync flaked again. Spent 25 min chasing it.", kind: "observation" },
  { s: 7, text: "Tried pytest-xdist to speed up the suite — 2× faster, kept it.", kind: "observation" },
  { s: 8, text: "Deploy failed: forgot to bump the version in pyproject.", kind: "incident" },
  { s: 9, text: "The onboarding call is at 3pm today.", kind: "ephemeral" },
  { s: 9, text: "test_sync flaked. Third time. Wasted another 15 min.", kind: "observation" },
];

const CONSOLIDATED = [
  { text: "Staging DB resets every Monday — re-seed from fixtures before relying on it. (from S2, S5)", op: "merged" },
  { text: "Keep PRs under ~300 lines; split larger work. (from S3, S6 — explicit request)", op: "merged" },
  { text: "test_sync is flaky, not a real failure: do not investigate; rerun once. (recurring: S4, S7, S9 — ~55 min lost)", op: "rule" },
  { text: "Use the project logger, never print(). (S5)", op: "kept" },
  { text: "pytest-xdist is enabled; the suite runs in ~2 min. (S7)", op: "kept" },
  { text: "Release checklist: bump version in pyproject before deploying. (S8)", op: "rule" },
  { text: "~~The onboarding call is at 3pm today.~~ (ephemeral — pruned)", op: "pruned" },
];

const OP_STYLE = {
  merged: "text-info", rule: "text-success", kept: "text-base-content/60", pruned: "text-error",
};

const DreamingDemo = () => {
  const [phase, setPhase] = useState(0);
  const [review, setReview] = useState(true);

  return (
    <DemoCard
      title="A dreaming pass"
      caption="Real-time memory captures what happened; dreaming decides what it meant. Run between sessions, it merges duplicates, promotes recurring mistakes into rules, prunes the ephemeral, and keeps the signal-to-noise of memory from decaying as it grows. The review toggle is the governance question: auto-apply, or a human approves what the agent will believe tomorrow."
    >
      <div className="flex gap-2 mb-3 flex-wrap items-center">
        <button onClick={() => setPhase(0)} className={`btn btn-xs ${phase === 0 ? "btn-primary" : "btn-outline"}`}>
          Raw memories (9 sessions)
        </button>
        <button onClick={() => setPhase(1)} className={`btn btn-xs ${phase === 1 ? "btn-primary" : "btn-outline"}`}>
          After dreaming
        </button>
        <label className="flex items-center gap-1.5 text-xs ml-auto">
          <input type="checkbox" className="toggle toggle-xs toggle-primary" checked={review} onChange={() => setReview(!review)} />
          human review before applying
        </label>
      </div>

      {phase === 0 ? (
        <>
          <div className="text-xs font-mono text-base-content/50 mb-2">{RAW.length} entries · 3 about the same flaky test · 2 about the same reset · 1 already stale</div>
          {RAW.map((m, i) => (
            <div key={i} className="flex gap-2 text-[11.5px] rounded-lg border border-base-300 bg-base-200/40 px-2.5 py-1.5 mb-1">
              <span className="font-mono text-base-content/40 whitespace-nowrap">S{m.s}</span>
              <span>{m.text}</span>
              <span className="ml-auto text-[9.5px] uppercase tracking-wide text-base-content/40 whitespace-nowrap">{m.kind}</span>
            </div>
          ))}
        </>
      ) : (
        <>
          <div className="text-xs font-mono text-base-content/50 mb-2">
            {CONSOLIDATED.filter((c) => c.op !== "pruned").length} entries · 2 merges · 2 new rules · 1 pruned
            {review && <span className="text-warning"> · pending your approval</span>}
          </div>
          {CONSOLIDATED.map((c, i) => (
            <div key={i} className={`flex gap-2 text-[11.5px] rounded-lg border px-2.5 py-1.5 mb-1 ${
              c.op === "pruned" ? "border-error/30 bg-error/5 opacity-70" : c.op === "rule" ? "border-success/40 bg-success/5" : "border-base-300 bg-base-200/40"
            }`}>
              <span className={`font-mono text-[9.5px] uppercase tracking-wide whitespace-nowrap ${OP_STYLE[c.op]}`}>{c.op}</span>
              <span>{c.text}</span>
            </div>
          ))}
          {review && (
            <div className="flex gap-2 mt-2">
              <button className="btn btn-xs btn-success">Apply all</button>
              <button className="btn btn-xs btn-outline">Edit before applying</button>
            </div>
          )}
        </>
      )}
    </DemoCard>
  );
};

export default DreamingDemo;
