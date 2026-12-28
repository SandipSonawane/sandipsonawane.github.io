import React, { useState } from "react";
import DemoCard from "./DemoCard";

// One anatomy, three harnesses. Claude Code from its documentation, Codex
// from the July 2026 source study (arXiv 2609.00006), DeepSeek Harness from
// its architecture docs.
const LAYERS = [
  {
    id: "system", name: "System prompt & standing instructions", color: "#3b82f6",
    what: "Who the agent is, what done means, and facts about the environment. Assembled before any user input.",
    cc: "A system prompt cut by over 80% for the Claude 5 models, plus your CLAUDE.md or AGENTS.md files.",
    cx: "Prompts written per model generation and delivered with the model catalog, plus AGENTS.md.",
    ds: "Plugins contribute prompt sections and tool schemas, which are assembled and then logged for every request.",
  },
  {
    id: "loop", name: "The agent loop", color: "#f97316",
    what: "Send the transcript, run the requested tools, append the results, repeat. Simple in code, and the place where limits and stop conditions attach.",
    cc: "One turn of the terminal session. /goal keeps it going until a completion condition holds.",
    cx: "Written in Rust and exposed through an app server, so other products can start turns and receive events.",
    ds: "A plugin like any other. Changing the loop is a configuration choice.",
  },
  {
    id: "tools", name: "Tool layer", color: "#8b5cf6",
    what: "The code behind each tool definition, including the validation, truncation and timeouts the model never sees.",
    cc: "Dozens of typed tools, most loaded only when the agent searches for them.",
    cx: "A core set plus a mode where the model writes code that calls the tools.",
    ds: "A scoped registry. Listeners can intercept a call before, during and after it runs.",
  },
  {
    id: "permissions", name: "Permission gate", color: "#f59e0b",
    what: "Decides whether each call runs, asks or stops.",
    cc: "Deny rules first, then auto mode's classifier. Auto mode became the default in August 2026.",
    cx: "Policy rules, then an approval policy, with an optional reviewer model.",
    ds: "Sandbox and approval policy ship as replaceable plugins.",
  },
  {
    id: "hooks", name: "Hooks", color: "#ec4899",
    what: "Your code, run at fixed points, able to block or change what happens. Deterministic, whatever the model thinks.",
    cc: "Events such as PreToolUse, PostToolUse, Stop and Interrupt.",
    cx: "Uses the same event names as Claude Code, so many hooks carry over.",
    ds: "Typed events for the session, the agent and each capability. Listeners must pass control on explicitly.",
  },
  {
    id: "sandbox", name: "Sandbox", color: "#ef4444",
    what: "Operating system limits on what a command can touch, including everything it starts.",
    cc: "Seatbelt on macOS and bubblewrap on Linux, turned on with /sandbox.",
    cx: "Native sandboxing on macOS, Linux and Windows, built into the harness.",
    ds: "Local sandbox backends or a remote one. An early version let the agent reach the API that controlled its own sandbox (Chapter 13).",
  },
  {
    id: "session", name: "Session & recovery", color: "#10b981",
    what: "The transcript, checkpoints and undo. This is what makes a run auditable and a mistake cheap.",
    cc: "Resume, fork, and /rewind for the agent's own file edits.",
    cx: "Threads you can resume, and memories consolidated across sessions by a sandboxed subagent.",
    ds: "An append-only log is the single source of truth. Resume, fork and telemetry are all derived from it.",
  },
  {
    id: "ui", name: "Interface", color: "#6b7280",
    what: "Streaming, interrupts, approvals and redirection. Most of the user's trust is won or lost here.",
    cc: "Terminal, desktop, web, IDE, Slack and phone, all on one harness.",
    cx: "Terminal, IDE and desktop, or your own product through the app server.",
    ds: "A local web app, a desktop app and SDKs, each a different bundle of plugins.",
  },
];

const HarnessMapDemo = () => {
  const [sel, setSel] = useState("permissions");
  const layer = LAYERS.find((l) => l.id === sel);

  return (
    <DemoCard
      title="Anatomy of a harness"
      caption="Three harnesses from three companies, built separately, with the same eight layers. Codex and DeepSeek Harness are open source, so you can check. Claude Code's column comes from its documentation."
    >
      <div className="flex flex-col gap-1.5 mb-3">
        <div className="text-center text-xs font-bold rounded-lg border-2 border-dashed border-base-300 py-2 bg-base-200/50">
          user
        </div>
        {LAYERS.map((l) => (
          <button
            key={l.id}
            onClick={() => setSel(l.id)}
            aria-pressed={sel === l.id}
            className={`text-left text-xs font-semibold rounded-lg px-3 py-1.5 border transition-all ${
              sel === l.id ? "text-white shadow" : "bg-base-200/60 hover:bg-base-200 border-base-300"
            }`}
            style={sel === l.id ? { background: l.color, borderColor: l.color } : {}}
          >
            {l.name}
          </button>
        ))}
        <div className="text-center text-xs font-bold rounded-lg border-2 py-2 bg-neutral text-neutral-content">
          the model (emits text and tool calls, nothing else)
        </div>
      </div>

      <div className="rounded-lg border border-base-300 p-3" style={{ borderLeft: `4px solid ${layer.color}` }}>
        <div className="font-bold text-sm mb-1">{layer.name}</div>
        <p className="text-[12.5px] text-base-content/80 mb-2">{layer.what}</p>
        {[["Claude Code", layer.cc], ["Codex", layer.cx], ["DeepSeek Harness", layer.ds]].map(([n, t]) => (
          <p key={n} className="text-[12px] text-base-content/70 mb-1">
            <span className="font-bold text-base-content">{n}: </span>{t}
          </p>
        ))}
      </div>
    </DemoCard>
  );
};

export default HarnessMapDemo;
