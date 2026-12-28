import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Stars and licenses read from the GitHub API on 2026-12-28; descriptions
// from each project's README. "open" records what is published, because an
// open repository does not always contain the engine.
const LAYERS = {
  runtime: { name: "Runtime", color: "#ef4444", what: "Contains the agent" },
  harness: { name: "Harness", color: "#3b82f6", what: "Runs the loop" },
  sdk: { name: "SDK", color: "#8b5cf6", what: "Embeds a loop in your code" },
  meta: { name: "Meta-harness", color: "#f59e0b", what: "Coordinates whole harnesses" },
  opt: { name: "Optimizer", color: "#10b981", what: "Improves a harness" },
};
const OPEN = {
  full: { label: "source open", cls: "badge-success" },
  partial: { label: "SDK open, engine closed", cls: "badge-warning" },
  research: { label: "research code", cls: "badge-info" },
};

const PROJECTS = [
  { name: "Codex CLI", by: "OpenAI", layer: "harness", open: "full", lic: "Apache-2.0", stars: "140k", lang: "Rust",
    about: "The harness behind OpenAI's coding products, usable from the terminal, an SDK, or an app server your product talks to.",
    read: "The approval and sandbox stack, and the app-server protocol for embedding an agent in your own interface.",
    care: "Model access and the cloud service are separate, paid products." },
  { name: "DeepSeek Harness", by: "DeepSeek", layer: "harness", open: "full", lic: "MIT", stars: "302k", lang: "TypeScript",
    about: "Every part is a replaceable plugin, including the agent loop.",
    read: "docs/architecture.md: the turn flow, capability seams, and the log-first session design.",
    care: "Developer preview with no security audit. Run nothing older than 0.1.2-alpha.1, which fixed a critical sandbox escape." },
  { name: "Grok Build", by: "SpaceXAI", layer: "harness", open: "full", lic: "Apache-2.0", stars: "28k", lang: "Rust",
    about: "Terminal coding agent, published in July 2026 after launching as a closed binary in May.",
    read: "A full-screen terminal interface and an ACP mode for embedding in editors.",
    care: "Synced from an internal repository now and then. The public tree last changed in September." },
  { name: "OpenCode", by: "Anomaly", layer: "harness", open: "full", lic: "MIT", stars: "237k", lang: "TypeScript, Rust",
    about: "Client and server coding agent. Every interface, including the terminal, is a client of one HTTP server.",
    read: "Permissioning that parses shell commands instead of matching text, and swapping the edit tool per model.",
    care: "Policy only. There is no operating system sandbox, and the defaults are permissive inside the project." },
  { name: "Pi", by: "Earendil", layer: "harness", open: "full", lic: "MIT", stars: "130k", lang: "TypeScript",
    about: "A deliberately small core that you extend. No built-in subagents, plan mode or permission system.",
    read: "The best codebase here for learning how little a good harness needs, and how to extend the rest.",
    care: "It runs with your full permissions by design. Put it in a container." },
  { name: "Mini-SWE-Agent", by: "SWE-agent team", layer: "harness", open: "full", lic: "MIT", stars: "11k", lang: "Python",
    about: "About 100 lines around a single bash tool. Its README reports over 74% on SWE-bench Verified.",
    read: "All of it, over coffee. It is the closest published relative of Chapter 3's loop.",
    care: "Safety is limited to step, cost and time caps." },
  { name: "Gemini CLI", by: "Google", layer: "harness", open: "full", lic: "Apache-2.0", stars: "110k", lang: "TypeScript",
    about: "Google's open terminal agent. Consumer plans moved to the closed Antigravity CLI in June 2026.",
    read: "Routing each request to the cheapest model that can handle it, and memories that wait for your approval.",
    care: "Still maintained, but the product focus is on its closed successor." },
  { name: "OpenHands", by: "OpenHands", layer: "harness", open: "full", lic: "MIT core", stars: "97k", lang: "Python, TypeScript",
    about: "Event-sourced agent platform that can also host rival harnesses as backends.",
    read: "Stuck detection and parallel tool batches over a persistent event log.",
    care: "Enterprise code sits under a separate license." },
  { name: "Strands", by: "AWS", layer: "sdk", open: "full", lic: "Apache-2.0", stars: "10k", lang: "Python, TS, Rust",
    about: "An SDK that now ships an assembled agent through create_harness().",
    read: "A good example of a framework turning into a harness.",
    care: "The Rust version is a developer preview." },
  { name: "Deep Agents", by: "LangChain", layer: "sdk", open: "full", lic: "MIT", stars: "32k", lang: "Python",
    about: "A batteries-included harness on LangGraph with planning, a virtual file system, subagents and skills.",
    read: "Middleware of the kind LangChain used in its Terminal-Bench climb.",
    care: "Its February verification prompts predate the models you are probably running." },
  { name: "Claude Agent SDK", by: "Anthropic", layer: "sdk", open: "partial", lic: "MIT (SDK)", stars: "9k", lang: "Python, TS",
    about: "Claude Code's loop, tools, hooks and subagents as a library.",
    read: "The hook and permission interfaces. The engine itself is documented rather than published.",
    care: "The Claude Code engine is under commercial terms, not an open license." },
  { name: "Antigravity SDK", by: "Google", layer: "sdk", open: "partial", lic: "Apache-2.0 (SDK)", stars: "5k", lang: "Python",
    about: "Python library over the same harness as Google's Antigravity products.",
    read: "The examples folder, for security policies and hooks.",
    care: "Depends on a compiled binary shipped only in the PyPI wheels." },
  { name: "OpenShell", by: "NVIDIA, now CNCF", layer: "runtime", open: "full", lic: "Apache-2.0", stars: "23k", lang: "Rust",
    about: "Runs each agent in a kernel-enforced sandbox and checks every connection against policy.",
    read: "How credentials are added only to requests for approved endpoints, so the agent never holds them.",
    care: "It contains agents. It doesn't make them any better at the task." },
  { name: "Omnigent", by: "Databricks", layer: "meta", open: "full", lic: "Apache-2.0", stars: "12k", lang: "Python",
    about: "One API over Claude Code, Codex, Cursor, Pi and others, with shared policy and sandboxing.",
    read: "The adapters, which show how differently each vendor exposes the same ideas.",
    care: "You inherit the quirks of every harness you plug in." },
  { name: "Agensh", by: "Microsoft Research", layer: "meta", open: "research", lic: "MIT", stars: "2k", lang: "Python",
    about: "Up to 1,024 agents organize themselves through a shared repository, chat and notes, with no orchestrator.",
    read: "The claim, act, verify, merge loop (Chapter 10).",
    care: "Tested on five very large software tasks. Most work isn't shaped like that." },
  { name: "Harness²", by: "Google Research", layer: "opt", open: "research", lic: "Apache-2.0", stars: "34k", lang: "Python",
    about: "Improves a harness for each task without an answer key, and learns how to improve the next one.",
    read: "The stage prompts and the library format (Chapter 14).",
    care: "Not a supported Google product. Agents run with unrestricted network access unless you change it." },
  { name: "RRSI", by: "Google Research", layer: "opt", open: "research", lic: "Apache-2.0", stars: "2k", lang: "Python",
    about: "Evolves a harness against a benchmark while guarding against overfitting to it.",
    read: "The edit budget, critic and pruning rules. Each candidate lives in its own git worktree.",
    care: "Needs a benchmark with scores, and the budget to run it many times." },
  { name: "Meta-Harness", by: "Stanford", layer: "opt", open: "research", lic: "MIT", stars: "2k", lang: "Python",
    about: "Searches over harness code using the full history of earlier attempts.",
    read: "The template folder: a dependency-free propose, validate, evaluate loop you can copy.",
    care: "The authors say the release has only been checked to run." },
];

const OpenHarnessMapDemo = () => {
  const [layer, setLayer] = useState("all");
  const [sel, setSel] = useState("Codex CLI");
  const shown = PROJECTS.filter((p) => layer === "all" || p.layer === layer);
  const p = shown.find((x) => x.name === sel) || shown[0];

  return (
    <DemoCard
      title="The open harness map"
      caption="Eighteen projects, chosen because their code teaches something different. Stars rounded, from GitHub on December 28, 2026. Stars measure attention, not quality."
    >
      <div className="flex gap-1.5 mb-3 flex-wrap">
        <button onClick={() => setLayer("all")} aria-pressed={layer === "all"}
          className={`btn btn-xs ${layer === "all" ? "btn-primary" : "btn-outline"}`}>All</button>
        {Object.entries(LAYERS).map(([k, l]) => (
          <button key={k} onClick={() => setLayer(k)} aria-pressed={layer === k}
            className={`btn btn-xs ${layer === k ? "btn-primary" : "btn-outline"}`}>{l.name}</button>
        ))}
      </div>
      <div className="text-xs text-base-content/60 mb-2">
        {layer === "all" ? "Every layer of the open stack." : `${LAYERS[layer].what}.`}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 mb-3">
        {shown.map((x) => (
          <button key={x.name} onClick={() => setSel(x.name)} aria-pressed={x.name === p.name}
            style={{ borderLeft: `4px solid ${LAYERS[x.layer].color}` }}
            className={`text-left rounded-lg border px-2 py-1.5 ${
              x.name === p.name ? "border-primary bg-primary/10" : "border-base-300 bg-base-200/40 hover:bg-base-200"
            }`}>
            <span className="block text-xs font-bold leading-tight">{x.name}</span>
            <span className="block text-[10.5px] text-base-content/60">{x.by} · ★ {x.stars}</span>
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-base-300 p-3" style={{ borderLeft: `4px solid ${LAYERS[p.layer].color}` }}>
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span className="font-bold text-sm">{p.name}</span>
          <span className={`badge badge-xs ${OPEN[p.open].cls}`}>{OPEN[p.open].label}</span>
          <span className="text-[11px] text-base-content/60">{LAYERS[p.layer].name} · {p.lang} · {p.lic}</span>
        </div>
        <p className="text-[12.5px] mb-1.5">{p.about}</p>
        <p className="text-[12.5px] mb-1.5"><span className="font-bold">Read it for: </span>{p.read}</p>
        <p className="text-[12.5px] text-base-content/70"><span className="font-bold">Before you build on it: </span>{p.care}</p>
      </div>
    </DemoCard>
  );
};

export default OpenHarnessMapDemo;
