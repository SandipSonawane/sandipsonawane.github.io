import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The seven milestones of building "Loom", this book's capstone. Each
// milestone reuses one idea from an earlier chapter, made concrete.
const MILESTONES = [
  {
    n: 1,
    name: "Extraction, with gleaning",
    ch: "Ch 3",
    adds: "Chunk the corpus; an LLM extracts (subject, predicate, object) triples per chunk, re-asking \"did you miss anything?\" for a bounded number of extra passes.",
    gains: "Loom turns raw documents into a first, unresolved graph.",
    code: `def extract(chunk):
    triples = llm_extract(chunk)
    for _ in range(MAX_GLEAN):
        if llm_check("missed anything?") != "YES":
            break
        triples += llm_extract(chunk, prior=triples)
    return triples`,
  },
  {
    n: 2,
    name: "Entity resolution",
    ch: "Ch 3",
    adds: "Merge mentions of the same real-world entity extracted under different names, using embedding similarity plus an LLM tiebreaker for close calls.",
    gains: "One canonical \"Elena Vasquez\" node instead of three fragments.",
    code: `def resolve(nodes):
    for a, b in candidate_pairs(nodes):
        sim = embed_sim(a, b)
        if sim >= THRESHOLD or llm_same_entity(a, b):
            merge(a, b)
    return canonical_graph(nodes)`,
  },
  {
    n: 3,
    name: "Community detection + summaries",
    ch: "Ch 4–5",
    adds: "Leiden community detection, hierarchical, with a refinement pass — then one LLM-written summary per community.",
    gains: "Loom can now answer thematic, corpus-wide questions from a precomputed map instead of a search.",
    code: `def index(graph):
    communities = leiden(graph, levels=3)
    for c in communities:
        c.summary = llm_summarize(
            c.entities, c.source_chunks)
    return communities`,
  },
  {
    n: 4,
    name: "Retrieval tools",
    ch: "Ch 4, 7, 10",
    adds: "Vector search, Local search, Global search, and Text2Cypher, each wrapped as a callable tool with a clear description.",
    gains: "Loom has a toolbox instead of one hard-coded pipeline.",
    code: `TOOLS = [vector_search, local_search,
         global_search, text2cypher]

def local_search(entity):
    hop1 = graph.neighbors(entity)
    return bundle(hop1, community_report(entity))`,
  },
  {
    n: 5,
    name: "Temporal memory",
    ch: "Ch 9",
    adds: "Bi-temporal edges: new facts close off old ones with t_invalid instead of overwriting them; episodes stay stored verbatim.",
    gains: "Loom can answer \"what's true now\" and \"what was true then\" from the same store.",
    code: `def remember(episode):
    graph.add_episode(episode)          # verbatim
    for f in extract(episode):
        old = graph.find_conflicting(f)
        if old:
            old.t_invalid = now()       # not deleted
        graph.add_edge(f, t_valid=now())`,
  },
  {
    n: 6,
    name: "The routing agent",
    ch: "Ch 10",
    adds: "A tool-use loop that reads the question, picks a tool (or several), calls it, and can iterate before answering.",
    gains: "Loom decides which retrieval technique a question needs, instead of a human choosing per query.",
    code: `def loom(question):
    messages = [{"role": "user", "content": question}]
    while True:
        reply = model(messages, tools=TOOLS)
        if reply.stop_reason != "tool_use":
            return reply
        messages += [route_and_run(c)
                     for c in reply.tool_calls]`,
  },
  {
    n: 7,
    name: "Cited answers",
    ch: "Ch 3, 8, 11",
    adds: "Every edge the agent used to build an answer carries a pointer back to its source chunk; the final response attaches those sources.",
    gains: "A wrong answer can be traced to the exact sentence that produced it — and fixed there.",
    code: `def cite(answer, used_edges):
    return {
        "answer": answer,
        "sources": [e.source_chunk
                    for e in used_edges],
    }`,
  },
];

const GraphAgentBuildDemo = () => {
  const [sel, setSel] = useState(1);
  const m = MILESTONES[sel - 1];
  const capability = Math.round((sel / 7) * 100);

  return (
    <DemoCard
      title="Building Loom, milestone by milestone"
      caption="Seven milestones, each one a chapter of this book made concrete. Milestones 1–3 build the graph once, offline; 4–7 are what make it agentic — a toolbox, a memory that changes over time, a router, and traceable answers."
    >
      <div className="flex gap-1 mb-3 flex-wrap">
        {MILESTONES.map((mil) => (
          <button key={mil.n} onClick={() => setSel(mil.n)} className={`btn btn-xs ${sel === mil.n ? "btn-primary" : "btn-outline"}`}>
            {mil.n}
          </button>
        ))}
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Loom's capability (milestones wired in)</span>
          <span className="font-mono">{sel}/7 milestones</span>
        </div>
        <div className="h-2.5 rounded-full bg-base-200 overflow-hidden">
          <div className="h-full bg-primary transition-all duration-500" style={{ width: `${capability}%` }} />
        </div>
      </div>

      <div className="rounded-lg border border-base-300 p-3" style={{ borderLeft: "4px solid var(--fallback-p, oklch(var(--p)))" }}>
        <div className="flex items-baseline justify-between mb-1">
          <span className="font-bold text-sm">Milestone {m.n} · {m.name}</span>
          <span className="text-[10px] uppercase tracking-wider font-bold text-primary">{m.ch}</span>
        </div>
        <p className="text-xs text-base-content/80 mb-1"><span className="font-bold">Adds: </span>{m.adds}</p>
        <p className="text-xs text-base-content/80 mb-2"><span className="font-bold">Loom can now: </span>{m.gains}</p>
        <pre className="text-[10.5px] leading-snug font-mono bg-base-200 rounded p-2.5 overflow-x-auto whitespace-pre">{m.code}</pre>
      </div>

      <div className="flex items-center gap-3 mt-3">
        <button onClick={() => setSel(Math.min(7, sel + 1))} disabled={sel >= 7} className="btn btn-xs btn-primary">
          Next milestone
        </button>
        <button onClick={() => setSel(1)} className="btn btn-xs btn-ghost">Back to start</button>
        <span className="text-xs text-base-content/50">
          {sel === 7 ? "Loom is complete — a small agentic GraphRAG system" : `${7 - sel} milestones to a complete system`}
        </span>
      </div>
    </DemoCard>
  );
};

export default GraphAgentBuildDemo;
