import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The finished Crab running a real-shaped task end to end, with each
// event annotated by which milestone/layer is responsible — proving the
// whole book shows up in a single run.
const EVENTS = [
  { who: "session", text: "$ crab \"add rate-limiting to the /login endpoint\" --rubric rubrics/api-change.md", layer: "Memory", note: "Boot: reads PROGRESS.md (empty — new task), the memory index (3 facts, one says test_sync is flaky), and git state.", cls: "text-success" },
  { who: "model", text: "● This touches auth. Let me check for a relevant skill and the current code.", layer: "Skill", note: "Skill index (level 1) lists 'auth-conventions' — description matches, so Crab will read it.", cls: "text-base-content" },
  { who: "tool", text: "⚙ read_file(skills/auth-conventions/SKILL.md)", layer: "Skill", note: "Level-2 load: 'use the shared RateLimiter, never roll your own; limits live in config/limits.yaml; document every new limit in docs/limits.md'.", cls: "text-info" },
  { who: "model", text: "● I'll explore how auth is wired before editing.", layer: "Subagent", note: "Spawns a fresh-context Explore subagent — read-only tools, empty window — so the survey doesn't bloat the main context.", cls: "text-base-content" },
  { who: "subagent", text: "⌕ [subagent] grep+read across 6 files → returns: 'login in auth/views.py:88; RateLimiter in auth/limits.py; pattern: @rate_limit decorator'", layer: "Subagent", note: "40k tokens of exploration happened in the subagent; only this 1-line summary returns — and it's treated as tool output, not gospel.", cls: "text-secondary" },
  { who: "tool", text: "⚙ edit_file(auth/views.py: add @rate_limit(\"login\") decorator)", layer: "Permission gate", note: "Mutating call → gate asks; user approves once. (With a classifier in the gate, this workspace edit inside the stated task would pass silently.)", cls: "text-warning" },
  { who: "tool", text: "⚙ edit_file(config/limits.yaml: login: 5/min)", layer: "Permission gate", note: "Second write, approved. Crab put the limit where the skill said it belongs.", cls: "text-warning" },
  { who: "tool", text: "⚙ run_tests() → 22 passed, 2 failed: test_login_lockout expects 429 after 5 tries; test_sync (timeout)", layer: "Tool design", note: "The error result is specific — Crab knows exactly what's wrong. Memory says test_sync is flaky: it will not chase it.", cls: "text-info" },
  { who: "model", text: "● The decorator returns 403; the test wants 429. Fixing the status code. Ignoring test_sync per memory (known flaky).", layer: "Agent loop", note: "Verify → diagnose → act: the loop recovering from its own near-miss, and memory saving ~25 minutes of chasing a ghost.", cls: "text-base-content" },
  { who: "tool", text: "⚙ edit_file(auth/limits.py: status 403 → 429)  then  run_tests() → 24 passed ✓", layer: "Ratchet", note: "Green tests are the gate for handoff (Ch 11) — Crab won't commit a broken state.", cls: "text-info" },
  { who: "model", text: "● Done: /login now rate-limited to 5/min, returns 429 when exceeded. All 24 tests pass.", layer: "Agent loop", note: "No tool call → the inner loop exits. But 'done' is not Crab's call to make anymore.", cls: "text-base-content" },
  { who: "grader", text: "⚖ [grader, own context] rubric api-change.md: limit configurable ✓ · returns 429 ✓ · tests green ✓ · docs/limits.md updated ✗ → NOT DONE: 'document the new login limit'", layer: "Grader", note: "A separate grader judges the snapshot against the rubric without seeing Crab's reasoning. It found the gap the skill warned about and Crab skipped.", cls: "text-error" },
  { who: "tool", text: "⚙ edit_file(docs/limits.md: + 'login: 5 requests/min → 429')  ·  ⚖ [grader] all criteria ✓ → DONE", layer: "Grader", note: "One more round, then the grader passes it. Subjective 'done' just got a ratchet.", cls: "text-info" },
  { who: "session", text: "⤓ PROGRESS.md updated · memory: +'api changes need docs/limits.md' · git commit 'crab: rate-limit login' · session ends", layer: "Memory", note: "Baton written for next time, a new fact learned, mistake-proof via the commit. Crab could resume tomorrow — or dream on it tonight.", cls: "text-success" },
];

const LAYERS = ["Agent loop", "Tool design", "Permission gate", "Skill", "Subagent", "Memory", "Ratchet", "Grader"];

const CrabRunDemo = () => {
  const [shown, setShown] = useState(2);
  const done = shown >= EVENTS.length;
  const touched = new Set(EVENTS.slice(0, shown).map((e) => e.layer));

  return (
    <DemoCard
      title="Crab, running the whole book at once"
      caption="One realistic task, end to end. Every event is tagged with the layer responsible — by the final line, the whole stack has fired: loop, tools, gate, skill, subagent, ratchet, grader, memory. Milestone 9, self-improvement, isn't shown: it runs the whole task several times over."
    >
      <div className="flex flex-wrap gap-1 mb-3">
        {LAYERS.map((l) => (
          <span
            key={l}
            className={`text-[9.5px] uppercase tracking-wide font-bold px-1.5 py-0.5 rounded-full border ${
              touched.has(l) ? "border-primary bg-primary/15 text-primary" : "border-base-300 text-base-content/30"
            }`}
          >
            {l}
          </span>
        ))}
      </div>

      <div className="rounded-lg bg-neutral text-neutral-content p-3 font-mono text-[11px] leading-relaxed min-h-[200px] mb-2">
        {EVENTS.slice(0, shown).map((e, i) => (
          <div key={i} className={`mb-1 ${e.cls}`}>{e.text}</div>
        ))}
        {!done && <span className="opacity-50 animate-pulse">▌</span>}
      </div>

      {shown > 0 && shown <= EVENTS.length && (
        <div className="rounded-lg border border-base-300 bg-base-200/40 px-3 py-2 mb-2 text-xs">
          <span className="text-[10px] uppercase tracking-wider font-bold text-primary">
            {EVENTS[shown - 1].layer}
          </span>
          <span className="text-base-content/70"> — {EVENTS[shown - 1].note}</span>
        </div>
      )}

      <div className="flex items-center gap-3">
        <button
          onClick={() => setShown(Math.min(EVENTS.length, shown + 1))}
          disabled={done}
          className="btn btn-xs btn-primary"
        >
          Next event
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">
          Reset
        </button>
        <span className="text-xs text-base-content/50">
          {done ? "task complete · all 8 layers fired" : `${EVENTS.length - shown} events to go`}
        </span>
      </div>
    </DemoCard>
  );
};

export default CrabRunDemo;
