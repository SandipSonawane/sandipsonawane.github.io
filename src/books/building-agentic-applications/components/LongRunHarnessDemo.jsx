import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Simulate the initializer + worker harness across sessions building an
// app from a feature list. Disable harness elements and watch progress
// stall — the structure, not the model, carries the project.
const FULL = [
  { s: 1, feat: "Scaffold app + auth", note: "init.sh created; features.json: 8 features; PROGRESS.md started", pass: true },
  { s: 2, feat: "User profiles", note: "boots via init.sh, reads progress, implements, tests green, commit", pass: true },
  { s: 3, feat: "Posting & feed", note: "one feature, tests green, commit, progress updated", pass: true },
  { s: 4, feat: "Search", note: "hits a flaky test; logs it in PROGRESS.md as known-flaky; commit", pass: true },
  { s: 5, feat: "Notifications", note: "reads the flaky-test note — doesn't chase it; tests green, commit", pass: true },
  { s: 6, feat: "Export (CSV/PDF)", note: "PDF blocked on font bug; documents blocker, moves to next feature", pass: true },
  { s: 7, feat: "Admin dashboard", note: "tests green, commit; 7/8 features done", pass: true },
  { s: 8, feat: "Fix export blocker", note: "fresh session solves font bug with blocker note as the lead; 8/8 ✓", pass: true },
];

const BROKEN = [
  { s: 1, feat: "Scaffold app + auth", note: "writes everything into one giant session; no commit, no notes", pass: true },
  { s: 2, feat: "Rebuild understanding", note: "no progress file: spends most of the window re-reading its own code", pass: false },
  { s: 3, feat: "User profiles (attempt)", note: "implements profiles AND refactors auth 'while at it'; tests break", pass: false },
  { s: 4, feat: "Debug", note: "no checkpoint to roll back to; debugging its own sprawling diff", pass: false },
  { s: 5, feat: "Profiles again", note: "re-implements a helper that already exists under another name", pass: false },
  { s: 6, feat: "Search (attempt)", note: "chases the flaky test for half the session — no note says it's flaky", pass: false },
  { s: 7, feat: "Search again", note: "context fills mid-feature; compaction loses the half-built state", pass: false },
  { s: 8, feat: "—", note: "8 sessions in: ~2 features actually work; no reliable record of which", pass: false },
];

const LongRunHarnessDemo = () => {
  const [structured, setStructured] = useState(true);
  const [shown, setShown] = useState(3);
  const rows = (structured ? FULL : BROKEN).slice(0, shown);
  const done = structured ? Math.min(shown, 8) : [1, 1, 1, 1, 1, 1, 2, 2][shown - 1];

  return (
    <DemoCard
      title="Eight sessions, one project"
      caption="Same model, same task, same number of sessions. The structured harness — one feature per session, tests as the gate, commit + progress note before exit — turns amnesia into a relay race. Without it, each session pays an archaeology tax and the project random-walks."
    >
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <label className="flex items-center gap-2 text-xs font-semibold">
          <input
            type="checkbox"
            className="toggle toggle-xs toggle-success"
            checked={structured}
            onChange={() => { setStructured(!structured); setShown(3); }}
          />
          Long-running harness (features.json · init.sh · PROGRESS.md · commit-per-feature)
        </label>
        <span className="text-xs font-mono">
          features shipped:{" "}
          <span className={structured ? "text-success font-bold" : "text-error font-bold"}>
            {structured ? `${done}/8` : `${done}/8`}
          </span>
        </span>
      </div>

      {rows.map((r, i) => (
        <div
          key={i}
          className={`flex gap-2 items-start text-[11.5px] rounded-lg border px-2.5 py-1.5 mb-1 ${
            r.pass ? "border-success/40 bg-success/5" : "border-error/40 bg-error/5"
          }`}
        >
          <span className="font-mono font-bold whitespace-nowrap">S{r.s}</span>
          <span className="font-semibold whitespace-nowrap">{r.feat}</span>
          <span className="text-base-content/60">{r.note}</span>
          <span className="ml-auto">{r.pass ? "✓" : "✗"}</span>
        </div>
      ))}

      <div className="flex items-center gap-3 mt-2">
        <button
          onClick={() => setShown(Math.min(8, shown + 1))}
          disabled={shown >= 8}
          className="btn btn-xs btn-primary"
        >
          Run next session
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">
          Reset
        </button>
        <span className="text-xs text-base-content/50">
          each session = a fresh context window with zero memory of the last
        </span>
      </div>
    </DemoCard>
  );
};

export default LongRunHarnessDemo;
