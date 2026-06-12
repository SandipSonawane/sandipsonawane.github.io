import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Clickable anatomy of an agent harness: the model in the middle, the
// layers around it. Click a layer to read what it does and its Claude
// Code incarnation.
const LAYERS = [
  {
    id: "system",
    name: "System prompt & standing instructions",
    color: "#3b82f6",
    what: "Who the agent is, how it should behave, what the environment looks like. Loaded every session before any user input.",
    cc: "Claude Code's built-in system prompt + your CLAUDE.md files (global, project, directory-level).",
  },
  {
    id: "tools",
    name: "Tool layer",
    color: "#8b5cf6",
    what: "The implementations behind every tool definition — including validation, truncation, and timeouts the model never sees.",
    cc: "Read, Edit, Write, Bash, Grep, Glob, WebFetch, Task… each with its own guardrails.",
  },
  {
    id: "permissions",
    name: "Permission gate",
    color: "#f59e0b",
    what: "Decides per tool call: allow silently, ask the human, or deny. Driven by rules (allow/deny lists) plus the current permission mode.",
    cc: "The 'Allow this command?' prompt; settings.json allow/deny rules; modes from default to plan to bypassPermissions.",
  },
  {
    id: "hooks",
    name: "Hooks",
    color: "#ec4899",
    what: "User-defined code that runs at lifecycle points (before/after tool calls, on stop) and can approve, block, or modify — policy as code, deterministic, not model-dependent.",
    cc: "PreToolUse / PostToolUse / Stop hooks: shell commands that run your linter, block prod credentials, or auto-format every edit.",
  },
  {
    id: "sandbox",
    name: "Sandbox",
    color: "#ef4444",
    what: "OS-level enforcement: filesystem writes confined to the workspace, network only via an approved proxy. Catches what every layer above misses — including subprocesses.",
    cc: "macOS Seatbelt / Linux bubblewrap isolation for Bash; sandboxed agents can safely run with fewer prompts.",
  },
  {
    id: "session",
    name: "Session & recovery",
    color: "#10b981",
    what: "Transcripts, checkpoints, undo. Makes mistakes cheap: any action the agent takes can be inspected and rolled back.",
    cc: "Session resume, /rewind checkpoints, git as the ultimate undo; full transcript logs.",
  },
  {
    id: "ui",
    name: "Interface",
    color: "#9ca3af",
    what: "Streaming output, progress display, interrupts, the ability to redirect the agent mid-task. Trust is mostly built here.",
    cc: "The terminal REPL, IDE extensions, and the web/desktop app — same harness, different skins.",
  },
];

const HarnessMapDemo = () => {
  const [sel, setSel] = useState("permissions");
  const layer = LAYERS.find((l) => l.id === sel);

  return (
    <DemoCard
      title="Anatomy of a harness"
      caption="The model is the only stochastic part; the harness is deterministic software you fully control. Click each layer — note how many of them exist to manage the gap between 'the model requested it' and 'it happened'."
    >
      <div className="flex flex-col gap-1.5 mb-3">
        <div className="text-center text-xs font-bold rounded-lg border-2 border-dashed border-base-300 py-2 bg-base-200/50">
          user ⇅
        </div>
        {LAYERS.map((l) => (
          <button
            key={l.id}
            onClick={() => setSel(l.id)}
            className={`text-left text-xs font-semibold rounded-lg px-3 py-1.5 border transition-all ${
              sel === l.id ? "text-white shadow" : "bg-base-200/60 hover:bg-base-200 border-base-300"
            }`}
            style={sel === l.id ? { background: l.color, borderColor: l.color } : {}}
          >
            {l.name}
          </button>
        ))}
        <div className="text-center text-xs font-bold rounded-lg border-2 py-2 bg-neutral text-neutral-content">
          the model (emits text & tool calls — nothing else)
        </div>
      </div>

      <div className="rounded-lg border border-base-300 p-3" style={{ borderLeft: `4px solid ${layer.color}` }}>
        <div className="font-bold text-sm mb-1">{layer.name}</div>
        <p className="text-xs text-base-content/80 mb-2">{layer.what}</p>
        <p className="text-[11px] text-base-content/60">
          <span className="font-bold uppercase tracking-wide text-[10px]">In Claude Code: </span>
          {layer.cc}
        </p>
      </div>
    </DemoCard>
  );
};

export default HarnessMapDemo;
