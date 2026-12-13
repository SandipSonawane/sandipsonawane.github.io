import React, { useMemo, useState } from "react";
import DemoCard from "./DemoCard";

// PagedAttention visualizer: the same requests' KV caches laid out with
// contiguous max-length reservation vs on-demand 16-token pages.
const PAGE = 16; // tokens per block
const TOTAL_BLOCKS = 96; // GPU KV pool, in blocks
const MAX_LEN = 8 * PAGE; // reservation size under contiguous allocation

const REQS = [
  { id: 0, used: 35 },
  { id: 1, used: 100 },
  { id: 2, used: 19 },
  { id: 3, used: 56 },
  { id: 4, used: 88 },
  { id: 5, used: 24 },
  { id: 6, used: 70 },
  { id: 7, used: 41 },
];

const COLORS = [
  "bg-primary/70",
  "bg-amber-500/70",
  "bg-emerald-500/70",
  "bg-rose-500/70",
  "bg-violet-500/70",
  "bg-cyan-500/70",
  "bg-orange-500/70",
  "bg-lime-500/70",
];

const PagedKvDemo = () => {
  const [mode, setMode] = useState("contig");

  const { cells, served, usedTokens, reservedTokens } = useMemo(() => {
    const cells = new Array(TOTAL_BLOCKS).fill(null); // {req, waste}
    let cursor = 0;
    let served = 0;
    let used = 0;
    let reserved = 0;
    for (const r of REQS) {
      const needBlocks =
        mode === "contig" ? MAX_LEN / PAGE : Math.ceil(r.used / PAGE);
      if (cursor + needBlocks > TOTAL_BLOCKS) break;
      for (let b = 0; b < needBlocks; b++) {
        const tokensInBlock = Math.max(
          0,
          Math.min(PAGE, r.used - b * PAGE)
        );
        cells[cursor + b] = { req: r.id, fill: tokensInBlock / PAGE };
      }
      cursor += needBlocks;
      served++;
      used += r.used;
      reserved += needBlocks * PAGE;
    }
    return { cells, served, usedTokens: used, reservedTokens: reserved };
  }, [mode]);

  const waste = reservedTokens - usedTokens;
  const wastePct = ((waste / (TOTAL_BLOCKS * PAGE)) * 100).toFixed(0);

  return (
    <DemoCard
      title="PagedAttention: virtual memory for the KV cache"
      caption="One pool of KV memory, 96 blocks of 16 tokens. Contiguous allocation must reserve each request's MAXIMUM possible length up front — the pale area is paid-for, empty memory. Paged allocation grants blocks as tokens are actually generated, wasting at most one partial block per request."
    >
      <div className="flex gap-2 mb-4">
        {[
          { id: "contig", label: "contiguous (reserve max)" },
          { id: "paged", label: "paged (allocate on demand)" },
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              mode === m.id
                ? "bg-primary text-primary-content"
                : "bg-base-200 hover:bg-base-300 text-base-content"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-1">
        {cells.map((c, i) => (
          <div
            key={i}
            className={`h-5 rounded relative overflow-hidden ${
              c ? "bg-base-300" : "bg-base-200 border border-dashed border-base-300"
            }`}
          >
            {c && (
              <div
                className={`absolute inset-y-0 left-0 ${COLORS[c.req]}`}
                style={{ width: `${c.fill * 100}%` }}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">requests fitting</div>
          <div className={`font-bold text-sm ${served === REQS.length ? "text-emerald-600" : "text-rose-600"}`}>
            {served} / {REQS.length}
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">tokens stored</div>
          <div className="font-bold text-sm text-primary">{usedTokens}</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">pool wasted</div>
          <div className="font-bold text-sm text-amber-600">{wastePct}%</div>
        </div>
      </div>
    </DemoCard>
  );
};

export default PagedKvDemo;
