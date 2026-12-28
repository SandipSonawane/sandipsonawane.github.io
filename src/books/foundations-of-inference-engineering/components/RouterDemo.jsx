import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Cache-aware routing: 12 requests from three conversations land on three
// replicas under round-robin vs prefix-affinity routing. Each replica's
// prefix cache only helps if the same conversation keeps coming back.
const USERS = ["A", "B", "C"];
const COLORS = {
  A: "bg-primary/70 border-primary",
  B: "bg-amber-500/70 border-amber-500",
  C: "bg-emerald-500/70 border-emerald-500",
};
// arrival order: interleaved turns of three conversations
const ARRIVALS = ["A", "B", "C", "A", "B", "A", "C", "B", "A", "C", "B", "A"];

const RouterDemo = () => {
  const [policy, setPolicy] = useState("rr");

  const replicas = [[], [], []];
  const seen = [new Set(), new Set(), new Set()];
  let hits = 0;
  ARRIVALS.forEach((u, i) => {
    const r =
      policy === "rr"
        ? i % 3
        : USERS.indexOf(u); // affinity: hash(conversation) → replica
    const hit = seen[r].has(u);
    if (hit) hits++;
    seen[r].add(u);
    replicas[r].push({ u, hit, i });
  });
  const hitRate = (hits / ARRIVALS.length) * 100;

  return (
    <DemoCard
      title="Cache-aware routing"
      caption="Twelve requests from three multi-turn conversations (colors) hit a three-replica fleet. Round-robin scatters each conversation across all replicas, so its prefix is cached nowhere (✗ = full prefill). Affinity routing sends each conversation back to the same replica — after turn one, every arrival is a cache hit (✓)."
    >
      <div className="flex gap-2 mb-4">
        {[
          { id: "rr", label: "round-robin" },
          { id: "affinity", label: "cache-aware (prefix affinity)" },
        ].map((p) => (
          <button key={p.id} onClick={() => setPolicy(p.id)}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              policy === p.id
                ? "bg-primary text-primary-content"
                : "bg-base-200 hover:bg-base-300 text-base-content"
            }`}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {replicas.map((reqs, r) => (
          <div key={r} className="rounded-lg bg-base-200 p-2 min-h-[7rem]">
            <div className="text-[10px] font-bold text-base-content/50 mb-2 text-center">
              replica {r}
              <span className="block font-mono font-normal">
                caches: {[...seen[r]].map((u) => `${u}`).join(" ") || "—"}
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {reqs.map((q) => (
                <div key={q.i}
                  className={`w-9 h-7 rounded border flex items-center justify-center font-mono text-[10px] text-white ${COLORS[q.u]}`}>
                  {q.u}
                  {q.hit ? "✓" : "✗"}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 rounded-lg bg-base-200 text-center font-mono text-sm">
        prefix cache hit rate:{" "}
        <span className={`font-bold ${hitRate > 50 ? "text-emerald-600" : "text-rose-600"}`}>
          {hitRate.toFixed(0)}%
        </span>
        <span className="block text-[10px] text-base-content/60 font-sans mt-1">
          {policy === "rr"
            ? "each conversation's KV blocks get rebuilt on whichever replica it lands on next"
            : "turn n always finds turns 1..n−1 already cached — TTFT collapses for the whole fleet"}
        </span>
      </div>
    </DemoCard>
  );
};

export default RouterDemo;
