import React, { useState } from "react";
import DemoCard from "./DemoCard";

// What four frontier labs actually shipped for agent memory and retrieval,
// versus what this book has spent twelve chapters building. Click a lab to
// see its bet — and notice how few of them involve a graph.
const LABS = {
  anthropic: {
    name: "Anthropic",
    shipped: "Memory tool + Managed Agents memory stores + Dreaming (May 2026)",
    mechanism:
      "A filesystem. Memory stores mount into the agent's container at /mnt/memory/<store>/ and the agent reads and writes them with ordinary file tools — no dedicated memory API. Every mutation creates an immutable version record, giving an audit trail, rollback, and redaction. Then Dreaming: a scheduled pass between sessions that reads past sessions and memory stores, merges duplicates, resolves contradictions, and writes plain-text notes and structured \"playbooks\" for future runs.",
    plusContext:
      "Dreaming never touches model weights — it rewrites files. Harvey reported roughly 6x task-completion after adopting it. Paired with compaction and context editing for in-session context control.",
    graph: false,
    bet: "Files + version history + a consolidation loop",
  },
  openai: {
    name: "OpenAI",
    shipped: "file_search (vector store) + Agents SDK workspace memory",
    mechanism:
      "A vector store behind a retrieval tool, plus durable workspace information that can be distilled and reused across runs.",
    plusContext: "Memory is treated as workspace state, not as a queryable structure.",
    graph: false,
    bet: "Vector retrieval + a durable workspace",
  },
  google: {
    name: "Google (Memory Bank + ADK 2.0)",
    shipped: "Memory Bank, GA with ADK 2.0 on May 19, 2026",
    mechanism:
      "Identity-scoped memories, each an independent self-contained record with a name, a scope (agent and user), and a fact. New information is extracted from sessions and consolidated with existing memories so they evolve; retrieval is similarity search.",
    plusContext:
      "The documentation describes no entity-relationship or graph structure between memories — they are a flat, consolidating set of facts.",
    graph: false,
    bet: "Scoped fact records + consolidation + similarity search",
  },
  moonshot: {
    name: "Moonshot (Kimi K2.5 / K2.6)",
    shipped: "Agent Swarm, trained with Parallel-Agent RL (PARL)",
    mechanism:
      "A trainable orchestrator plus frozen subagents from fixed policy checkpoints. K2.6 scales to 300 subagents and 4,000 coordinated steps. Context is handled by \"context sharding\": long tasks decompose into semantically isolated subtasks, each with a bounded local context, and only task-relevant outputs route back to the orchestrator.",
    plusContext:
      "The K2.5 paper does not mention knowledge graphs, graph memory, or structured memory anywhere.",
    graph: false,
    bet: "Parallelism + hard context isolation",
  },
  alibaba: {
    name: "Alibaba (Tongyi DeepResearch)",
    shipped: "A 30B-A3B open-source agent trained end-to-end for search",
    mechanism:
      "Continual pretraining, supervised fine-tuning, and RL over synthesized agentic trajectories — the retrieval skill lives in the weights, not in an index. State of the art on BrowseComp, HLE, WebWalkerQA and friends.",
    plusContext: "Ships in production behind Gaode Mate and the Tongyi FaRui legal assistant.",
    graph: false,
    bet: "Train the model to search better",
  },
  book: {
    name: "This book (Ch. 1–11)",
    shipped: "Entity graphs, community hierarchies, temporal memory graphs",
    mechanism:
      "Extract structure from the corpus once, then retrieve along it — Local/Global/DRIFT search, Leiden communities, bi-temporal edges.",
    plusContext:
      "Championed mostly by Microsoft Research, academic labs (HKU, OSU, Stanford, Ant Group), and startups (Zep/Graphiti) — not by frontier-lab products.",
    graph: true,
    bet: "Structure the index, not the model",
  },
};

const FrontierBetsDemo = () => {
  const [sel, setSel] = useState("anthropic");
  const lab = LABS[sel];

  return (
    <DemoCard
      title="Six bets on the same problem"
      caption="Five frontier labs, one book. Every one of them is trying to get the right information in front of a model at the right moment — and only one of the six reaches for a graph to do it."
    >
      <div className="flex gap-1.5 flex-wrap mb-3">
        {Object.entries(LABS).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setSel(k)}
            className={`btn btn-xs ${sel === k ? "btn-primary" : "btn-outline"}`}
          >
            {l.name}
          </button>
        ))}
      </div>

      <div
        className={`rounded-lg border p-3 ${
          lab.graph ? "border-success/50 bg-success/10" : "border-base-300 bg-base-200/40"
        }`}
      >
        <div className="flex items-baseline justify-between mb-1.5">
          <span className="font-bold text-sm">{lab.name}</span>
          <span
            className={`text-[10px] uppercase tracking-wider font-bold ${
              lab.graph ? "text-success" : "text-base-content/40"
            }`}
          >
            {lab.graph ? "uses a graph" : "no knowledge graph"}
          </span>
        </div>
        <div className="font-mono text-[11px] mb-2 text-base-content/70">{lab.shipped}</div>
        <p className="text-xs text-base-content/80 mb-1.5">{lab.mechanism}</p>
        <p className="text-[11px] text-base-content/60 mb-2">{lab.plusContext}</p>
        <div className="text-xs">
          <span className="font-bold uppercase tracking-wide text-[10px]">The bet: </span>
          {lab.bet}
        </div>
      </div>

      <p className="text-xs text-base-content/60 mt-3">
        Click through all six. The frontier labs bet on making the <em>model</em> better at
        finding things — more parallelism, better-trained search, stricter context hygiene,
        and now consolidation loops that rewrite memory between sessions. This book bets on
        making the <em>index</em> better structured. Those are different answers to the same
        question, and the next demo shows what the benchmarks say about which one wins.
      </p>
    </DemoCard>
  );
};

export default FrontierBetsDemo;
