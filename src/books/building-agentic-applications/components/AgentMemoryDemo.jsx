import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Four memory mechanisms, toggleable; replay session 12 of a long project
// and see what the agent knows at boot, given the enabled mechanisms.
const MECHANISMS = [
  {
    key: "env",
    name: "The environment (code + git history)",
    always: true,
    gives: "What the project IS: 41 commits, passing tests, a feature half-built on the current branch.",
  },
  {
    key: "standing",
    name: "Standing instructions (CLAUDE.md)",
    gives: "How to work here: build commands, conventions, 'never touch the legacy/ directory'.",
  },
  {
    key: "progress",
    name: "Progress file (PROGRESS.md, updated each session)",
    gives: "Where work stands: 'features 1–6 done; 7 (export) half-done — CSV works, PDF blocked on a font bug; do feature 8 next if blocked.'",
  },
  {
    key: "facts",
    name: "Memory directory (facts learned across sessions)",
    gives: "What was learned the hard way: 'staging DB resets Mondays', 'the flaky test is test_sync, ignore it', 'user prefers small PRs'.",
  },
];

const BOOT = {
  none: {
    verdict: "Session 12 boots blind",
    cls: "border-error/50 bg-error/10",
    text: "The agent sees code and history but no intent: it re-derives the plan from scratch, guesses at conventions, re-investigates the font bug it already solved in session 9, and may 'fix' the flaky test for the third time. Typical first hour: archaeology.",
  },
  some: {
    verdict: "Session 12 boots oriented",
    cls: "border-warning/50 bg-warning/10",
    text: "The agent knows how to work or where work stands — but not both. It still burns early turns rediscovering the missing half, and hard-won facts (the Monday DB reset) get relearned by tripping over them.",
  },
  all: {
    verdict: "Session 12 boots like a colleague back from lunch",
    cls: "border-success/50 bg-success/10",
    text: "Boot sequence: read CLAUDE.md (10s), read PROGRESS.md (20s), check memory for relevant facts, git log to confirm state — then straight to the font bug with the session-9 finding in hand. First useful action within a minute.",
  },
};

const AgentMemoryDemo = () => {
  const [on, setOn] = useState({ standing: false, progress: false, facts: false });
  const nOn = Object.values(on).filter(Boolean).length;
  const state = nOn === 3 ? BOOT.all : nOn === 0 ? BOOT.none : BOOT.some;

  return (
    <DemoCard
      title="What does session 12 know?"
      caption="Each mechanism answers a different question — what the project is, how to work, where work stands, what's been learned. Agents need all four answered; the environment only ever answers the first."
    >
      {MECHANISMS.map((m) => (
        <div
          key={m.key}
          className={`mb-2 p-2.5 rounded-lg border ${
            m.always || on[m.key]
              ? "border-primary/40 bg-primary/5"
              : "border-base-300 bg-base-200/40 opacity-70"
          }`}
        >
          <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
            {m.always ? (
              <span className="badge badge-xs badge-primary badge-outline">always on</span>
            ) : (
              <input
                type="checkbox"
                className="toggle toggle-xs toggle-primary"
                checked={!!on[m.key]}
                onChange={() => setOn({ ...on, [m.key]: !on[m.key] })}
              />
            )}
            {m.name}
          </label>
          {(m.always || on[m.key]) && (
            <p className="text-[11.5px] text-base-content/70 mt-1 ml-1">{m.gives}</p>
          )}
        </div>
      ))}

      <div className={`mt-3 p-3 rounded-lg border ${state.cls}`}>
        <div className="font-bold text-sm mb-1">{state.verdict}</div>
        <p className="text-xs text-base-content/75">{state.text}</p>
      </div>
    </DemoCard>
  );
};

export default AgentMemoryDemo;
