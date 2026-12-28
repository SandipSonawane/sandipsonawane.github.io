import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Score an application's agent-readiness. Each item is one property that
// separates "has an AI feature" from "agents can operate this".
const ITEMS = [
  { key: "actions", label: "Every UI capability exists as a callable action (no UI-only logic)", w: 3,
    why: "Without this, agents can only do the subset someone remembered to expose. Parity by construction, not by policy." },
  { key: "cli", label: "A CLI or API with structured (JSON) output", w: 2,
    why: "Agents call software; they shouldn't have to emulate mouse clicks or parse prose. Structured output is what makes results composable." },
  { key: "discover", label: "An autodiscovery file at the root (SKILL.md / AGENTS.md)", w: 2,
    why: "An agent landing in the repo — or a user's harness — learns what the app can do and how, without a human explaining it." },
  { key: "mcp", label: "A headless surface: MCP server (and/or A2A endpoint)", w: 2,
    why: "External agents connect by configuration. Your app becomes a capability in someone else's harness." },
  { key: "perms", label: "One permission model shared by humans and agents", w: 2,
    why: "An agent acting for a viewer is a viewer. Separate 'agent permissions' are how exfiltration bugs are born." },
  { key: "memory", label: "Durable learnings the agent can read and write (LEARNINGS.md, memory store)", w: 1,
    why: "Agent operation improves over time only if what it learns about your app survives the session." },
  { key: "jobs", label: "Scheduled / event-triggered agent jobs are first-class", w: 1,
    why: "Agent-native apps do work when no one is looking: nightly reconciliations, triage on new tickets." },
  { key: "evals", label: "Evals of agents operating the app (not just unit tests)", w: 1,
    why: "If you can't measure agent task success on your own app, you'll find out from users." },
];

const TIERS = [
  { max: 3, name: "Has an AI feature", cls: "border-error/50 bg-error/10 text-error",
    text: "A chat box bolted onto a human app. Agents can converse about it, not operate it." },
  { max: 8, name: "Agent-operable", cls: "border-warning/50 bg-warning/10 text-warning",
    text: "Agents can drive parts of it, with gaps. Usually the actions layer or discovery is missing — the big-ticket items." },
  { max: 12, name: "Agent-ready", cls: "border-info/50 bg-info/10 text-info",
    text: "Agents get parity with humans and can find their way in. What's left is operational: memory, jobs, evals." },
  { max: 99, name: "Agent-native", cls: "border-success/50 bg-success/10 text-success",
    text: "Agents are a first-class user. The UI is one view onto an app that agents can fully run — and improve at running." },
];

const AgentReadinessDemo = () => {
  const [on, setOn] = useState({});
  const score = ITEMS.reduce((a, it) => a + (on[it.key] ? it.w : 0), 0);
  const max = ITEMS.reduce((a, it) => a + it.w, 0);
  const tier = TIERS.find((t) => score <= t.max);

  return (
    <DemoCard
      title="How agent-ready is your app?"
      caption="Weighted by leverage: the actions layer and structured interfaces are worth more than scheduled jobs because everything else depends on them. Score an app you own — the missing high-weight items are your roadmap."
    >
      {ITEMS.map((it) => (
        <label key={it.key}
          className={`flex items-start gap-2 p-2 mb-1.5 rounded-lg border cursor-pointer ${on[it.key] ? "border-primary/40 bg-primary/5" : "border-base-300 bg-base-200/30"}`}>
          <input type="checkbox" className="checkbox checkbox-xs checkbox-primary mt-0.5"
            checked={!!on[it.key]} onChange={() => setOn({ ...on, [it.key]: !on[it.key] })} />
          <span className="text-xs">
            <span className="font-semibold">{it.label}</span>
            <span className="text-base-content/40 font-mono"> +{it.w}</span>
            {on[it.key] && <span className="block text-[11px] text-base-content/60 mt-0.5">{it.why}</span>}
          </span>
        </label>
      ))}

      <div className="mt-3">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Agent-readiness</span>
          <span className="font-mono">{score}/{max}</span>
        </div>
        <div className="h-2.5 rounded-full bg-base-200 overflow-hidden">
          <div className="h-full bg-primary transition-all duration-500" style={{ width: `${(score / max) * 100}%` }} />
        </div>
      </div>
      <div className={`mt-2 p-3 rounded-lg border ${tier.cls}`}>
        <div className="font-bold text-sm">{tier.name}</div>
        <p className="text-xs text-base-content/75 mt-0.5">{tier.text}</p>
      </div>
    </DemoCard>
  );
};

export default AgentReadinessDemo;
