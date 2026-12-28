import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Simulate a session hitting the context limit, then compact. Each item
// in the transcript is tagged with whether a good compaction keeps it —
// step through and see what survives, what's summarized, what's dropped.
const ITEMS = [
  { label: "Task: migrate auth from sessions to JWT", t: 1, fate: "keep", kind: "task" },
  { label: "grep results: 9 files touch auth (4k tokens)", t: 4, fate: "drop", kind: "result" },
  { label: "Read auth/session.py — full file (6k tokens)", t: 6, fate: "drop", kind: "result" },
  { label: "Decision: keep refresh tokens server-side", t: 9, fate: "keep", kind: "decision" },
  { label: "Edited 4 files; diffs (8k tokens)", t: 13, fate: "summarize", kind: "action" },
  { label: "Test run #1: 6 failures, full output (11k tokens)", t: 17, fate: "summarize", kind: "result" },
  { label: "Bug found: token expiry compared in local time — must use UTC", t: 21, fate: "keep", kind: "decision" },
  { label: "Re-read 3 files while debugging (9k tokens)", t: 24, fate: "drop", kind: "result" },
  { label: "Test run #2: 2 failures remain (5k tokens)", t: 28, fate: "summarize", kind: "result" },
  { label: "Current state: middleware done; 2 failing tests in test_refresh.py", t: 31, fate: "keep", kind: "state" },
];

const FATE_STYLE = {
  keep: { cls: "border-success/50 bg-success/10", label: "keep verbatim" },
  summarize: { cls: "border-warning/50 bg-warning/10", label: "compress to 1 line" },
  drop: { cls: "border-error/40 bg-error/5 opacity-70", label: "drop (re-readable)" },
};

const CompactionDemo = () => {
  const [phase, setPhase] = useState(0); // 0 full, 1 tagged, 2 compacted

  const before = 152000;
  const after = 9000;

  return (
    <DemoCard
      title="Compaction: the session reborn"
      caption="Compaction is a bet: that a good summary preserves the decisions and current state while shedding the bulk. The art is in the fates — drop what the agent can re-read from disk, keep verbatim what it can never re-derive (like why a decision was made)."
    >
      <div className="flex gap-2 mb-3 flex-wrap">
        {["1 · Window nearly full", "2 · Tag each item's fate", "3 · After compaction"].map((s, i) => (
          <button
            key={i}
            onClick={() => setPhase(i)}
            className={`btn btn-xs ${phase === i ? "btn-primary" : "btn-outline"}`}
          >
            {s}
          </button>
        ))}
      </div>

      {phase < 2 ? (
        <>
          <div className="flex justify-between text-xs font-mono mb-2">
            <span>transcript: {before.toLocaleString()} tokens</span>
            <span className="text-error font-bold">96% of window — compaction imminent</span>
          </div>
          {ITEMS.map((it, i) => (
            <div
              key={i}
              className={`flex justify-between items-center text-[11.5px] rounded-lg border px-2.5 py-1.5 mb-1 ${
                phase === 1 ? FATE_STYLE[it.fate].cls : "border-base-300 bg-base-200/40"
              }`}
            >
              <span>
                <span className="font-mono text-base-content/40">t{it.t} </span>
                {it.label}
              </span>
              {phase === 1 && (
                <span className="text-[10px] uppercase tracking-wide font-bold ml-2 whitespace-nowrap">
                  {FATE_STYLE[it.fate].label}
                </span>
              )}
            </div>
          ))}
        </>
      ) : (
        <>
          <div className="flex justify-between text-xs font-mono mb-2">
            <span>
              new context: ~{after.toLocaleString()} tokens{" "}
              <span className="text-success font-bold">(−94%)</span>
            </span>
            <span>fresh window, same mission</span>
          </div>
          <div className="rounded-lg border border-base-300 bg-base-200/50 p-3 font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap">
{`## Session summary (auto-compacted)
TASK  Migrate auth from sessions to JWT.
DECISIONS
- Refresh tokens stay server-side (security review)
- Token expiry must compare in UTC (caused 6 test failures)
WORK SO FAR
- Middleware + 4 files edited; tests run twice
CURRENT STATE
- 2 failing tests in test_refresh.py — fix these next
NOTES
- Full file contents re-readable from disk; don't trust
  remembered line numbers, re-read before editing.`}
          </div>
          <p className="text-[11px] text-base-content/60 mt-2">
            What was lost: the exact diffs, full test logs, file contents — all
            re-derivable from the environment. What survived: intent, decisions
            <em> with reasons</em>, and the precise next step. The danger zone:
            a bad summary that drops the UTC decision would send the agent into
            re-fixing a solved bug.
          </p>
        </>
      )}
    </DemoCard>
  );
};

export default CompactionDemo;
