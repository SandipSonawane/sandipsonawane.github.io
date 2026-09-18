import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Clickable anatomy of an agent harness: the model in the middle, the
// layers around it. Each layer shows its incarnation in two very different
// harnesses — Claude Code (integrated product) and DeepSeek Harness (the
// 2026 open-source runtime where every layer is a swappable plugin).
const LAYERS = [
  {
    id: "system",
    name: "System prompt & standing instructions",
    color: "#3b82f6",
    what: "Who the agent is, how it should behave, what the environment looks like. Loaded every session before any user input.",
    cc: "Built-in system prompt + your CLAUDE.md files (global, project, directory-level).",
    dsh: "A prompt-assembly plugin; runtime configs (Standard / Code / Minimal / Creator) swap the whole persona and toolset via YAML.",
  },
  {
    id: "loop",
    name: "The agent loop",
    color: "#f97316",
    what: "Send transcript → run requested tools → append results → repeat. Trivial in code, but the seam where verification loops, doom-loop detection, and budgets get wired in.",
    cc: "The REPL turn; /goal keeps looping until a completion condition holds; effort levels scale how hard each turn thinks.",
    dsh: "Literally a plugin. The loop is a swappable unit on the Cordis micro-kernel — replace it and every other layer keeps working.",
  },
  {
    id: "tools",
    name: "Tool layer",
    color: "#8b5cf6",
    what: "The implementations behind every tool definition — including validation, truncation, and timeouts the model never sees.",
    cc: "Read, Edit, Write, Bash, Grep, Glob, WebFetch, Agent, Monitor, computer use… each with its own guardrails.",
    dsh: "Tool registries and model adapters are plugins; swap the model endpoint or the tool set by editing config, not core code.",
  },
  {
    id: "permissions",
    name: "Permission gate",
    color: "#f59e0b",
    what: "Decides per tool call: allow, ask, or deny. Rules and modes in 2025; by 2026 a classifier that judges each action against the user's stated intent.",
    cc: "Auto mode (default since Aug 2026): two-stage classifier, natural-language allow/deny rules, hard denies; plan / acceptEdits / bypass modes remain.",
    dsh: "A permissions plugin — policy is a pluggable service, so a team can ship its own classifier or rule engine.",
  },
  {
    id: "hooks",
    name: "Hooks & middleware",
    color: "#ec4899",
    what: "User code at lifecycle points (before/after tool calls, on stop) that can approve, block, or modify — policy as code, deterministic, not model-dependent.",
    cc: "PreToolUse / PostToolUse / Stop hooks, conditional 'if' hooks; hooks see the active effort level.",
    dsh: "Event dispatchers: every lifecycle event is published on the bus, and plugins subscribe — hooks are just more plugins.",
  },
  {
    id: "sandbox",
    name: "Sandbox / containment",
    color: "#ef4444",
    what: "OS-level enforcement: filesystem writes confined to the workspace, network only via an approved proxy. Deterministic — catches what every probabilistic layer above misses.",
    cc: "Seatbelt / bubblewrap for Bash; sealed VMs for Cowork; gVisor containers for claude.ai code execution.",
    dsh: "Sandboxing environments are a plugin category — local shell, container, or remote SSH runner, chosen per deployment.",
  },
  {
    id: "session",
    name: "Session state & event log",
    color: "#10b981",
    what: "The transcript, checkpoints, undo — and increasingly an append-only event log that makes any run replayable and auditable.",
    cc: "Session resume, /rewind checkpoints, cross-session messaging, git as the ultimate undo.",
    dsh: "An append-only event log records every message, tool call, reasoning state, token metric, and sub-agent dispatch — state is reconstructed from it, and any run can be replayed.",
  },
  {
    id: "ui",
    name: "Interface",
    color: "#9ca3af",
    what: "Streaming output, progress display, interrupts, the ability to redirect the agent mid-task. Trust is mostly built here.",
    cc: "Terminal REPL, IDE extensions, Desktop app with live preview panes, web, Slack, and phone remote-control — same harness, different skins.",
    dsh: "User interfaces are plugins too: a web UI at localhost:3080, an SDK 'Code' surface, or none at all for headless runs.",
  },
];

const HarnessMapDemo = () => {
  const [sel, setSel] = useState("permissions");
  const layer = LAYERS.find((l) => l.id === sel);

  return (
    <DemoCard
      title="Anatomy of a harness"
      caption="The model is the only stochastic part; the harness is deterministic software you fully control. Two very different harnesses — an integrated product and an 'everything is a plugin' runtime — share the same anatomy, which is the point: these layers are the field's consensus, not one vendor's design."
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
        <p className="text-[11px] text-base-content/60 mb-1">
          <span className="font-bold uppercase tracking-wide text-[10px]">In Claude Code: </span>
          {layer.cc}
        </p>
        <p className="text-[11px] text-base-content/60">
          <span className="font-bold uppercase tracking-wide text-[10px]">In DeepSeek Harness: </span>
          {layer.dsh}
        </p>
      </div>
    </DemoCard>
  );
};

export default HarnessMapDemo;
