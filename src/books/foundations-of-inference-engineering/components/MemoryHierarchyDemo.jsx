import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Memory hierarchy explorer for an H100: capacity vs bandwidth at each
// level, with log-scale bars. Click a level for its story.
const LEVELS = [
  {
    name: "Registers",
    cap: 256 * 132 * 1024, // ~33 MB across SMs (256KB/SM × 132 SMs)
    capLabel: "~33 MB",
    bw: 600e12,
    bwLabel: "~600 TB/s",
    note:
      "Private to each thread, allocated per-kernel. The tensor cores eat directly from here. Effectively free to access — and tiny.",
  },
  {
    name: "Shared memory / L1",
    cap: 228 * 1024 * 132, // 228KB per SM × 132
    capLabel: "~30 MB",
    bw: 33e12,
    bwLabel: "~33 TB/s",
    note:
      "Programmer-managed scratchpad inside each SM. FlashAttention's entire trick (Chapter 6) is doing attention here instead of in HBM. ~30× faster than HBM, ~10⁵× smaller than what a 70B model needs.",
  },
  {
    name: "L2 cache",
    cap: 50 * 1024 * 1024,
    capLabel: "50 MB",
    bw: 12e12,
    bwLabel: "~12 TB/s",
    note:
      "Shared by all SMs, hardware-managed. Helps small hot data (norm weights, router tables); useless for streaming 140 GB of weights that can never fit.",
  },
  {
    name: "HBM3 (VRAM)",
    cap: 80e9,
    capLabel: "80 GB",
    bw: 3.35e12,
    bwLabel: "3.35 TB/s",
    note:
      "Where weights and KV cache live. The 'memory' in memory-bound. Every roofline number in Chapter 3 is about this level.",
  },
  {
    name: "NVLink (to peer GPU)",
    cap: null,
    capLabel: "—",
    bw: 0.9e12,
    bwLabel: "900 GB/s",
    note:
      "Bandwidth to the GPU next door. ~4× slower than local HBM — the reason tensor parallelism (Chapter 9) pays an interconnect tax on every layer.",
  },
  {
    name: "Host / PCIe",
    cap: 2e12,
    capLabel: "TBs (CPU RAM)",
    bw: 0.064e12,
    bwLabel: "64 GB/s",
    note:
      "CPU RAM over PCIe Gen5. 50× slower than HBM. Offloading weights here makes a 70B model 'fit' — at roughly one token per several seconds. Capacity is cheap; bandwidth is the product.",
  },
];

const logScale = (v, min, max) =>
  Math.max(3, ((Math.log10(v) - Math.log10(min)) / (Math.log10(max) - Math.log10(min))) * 100);

const MemoryHierarchyDemo = () => {
  const [sel, setSel] = useState(3);
  const l = LEVELS[sel];

  return (
    <DemoCard
      title="The memory mountain"
      caption="Bars are log-scale — each level is roughly an order of magnitude bigger and an order of magnitude slower than the one above. Inference lives at the HBM level; FlashAttention's whole job is hoisting attention one level up."
    >
      <div className="space-y-1.5">
        {LEVELS.map((lv, i) => (
          <button
            key={lv.name}
            onClick={() => setSel(i)}
            className={`w-full text-left p-2 rounded-lg transition-colors ${
              sel === i ? "bg-primary/10 border border-primary/40" : "bg-base-200 border border-transparent hover:bg-base-300"
            }`}
          >
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-xs font-bold">{lv.name}</span>
              <span className="font-mono text-[10px] text-base-content/60">
                {lv.capLabel} · {lv.bwLabel}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] w-14 text-right text-base-content/50 font-mono">bandwidth</span>
              <div className="flex-1 h-2 rounded bg-base-100">
                <div
                  className="h-2 rounded bg-primary/70"
                  style={{ width: `${logScale(lv.bw, 0.05e12, 700e12)}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[9px] w-14 text-right text-base-content/50 font-mono">capacity</span>
              <div className="flex-1 h-2 rounded bg-base-100">
                {lv.cap ? (
                  <div
                    className="h-2 rounded bg-amber-500/70"
                    style={{ width: `${logScale(lv.cap, 1e7, 3e12)}%` }}
                  />
                ) : (
                  <div className="h-2" />
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
      <div className="mt-3 p-3 rounded-lg bg-base-200 text-xs text-base-content/80 leading-5">
        <span className="font-bold text-primary">{l.name}: </span>
        {l.note}
      </div>
    </DemoCard>
  );
};

export default MemoryHierarchyDemo;
