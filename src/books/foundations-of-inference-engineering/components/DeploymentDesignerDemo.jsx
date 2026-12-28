import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The capstone: design a full 70B serving deployment and watch every number
// derive itself — fit, batch size, ITL, throughput, and $/M tokens.
const MODEL = { P: 70e9, L: 80, Hkv: 8, dh: 128, d: 8192 };

const GPUS = [
  { name: "H100", mem: 80e9, bw: 3.35e12, price: 2.5 },
  { name: "H200", mem: 141e9, bw: 4.8e12, price: 3.2 },
  { name: "B200", mem: 192e9, bw: 8.0e12, price: 5.0 },
];
const PRECS = [
  { id: "FP16", b: 2 },
  { id: "FP8", b: 1 },
  { id: "4-bit", b: 0.5 },
];
const NVLINK = 450e9;
const RING_LAT = 6e-6;

const DeploymentDesignerDemo = () => {
  const [gpu, setGpu] = useState(GPUS[0]);
  const [wPrec, setWPrec] = useState(PRECS[1]);
  const [kvPrec, setKvPrec] = useState(PRECS[1]);
  const [N, setN] = useState(2);
  const [ctx, setCtx] = useState(8192);
  const [slo, setSlo] = useState(50); // ms ITL

  // 1. memory
  const weights = MODEL.P * wPrec.b;
  const totalMem = N * gpu.mem;
  const reserved = weights * 1.08 + 2e9 * N;
  const kvPool = totalMem - reserved;
  const fits = kvPool > 0;

  // 2. KV per token & per-conversation
  const kvTok = 2 * MODEL.L * MODEL.Hkv * MODEL.dh * kvPrec.b;
  const bMem = fits ? Math.floor(kvPool / (kvTok * ctx)) : 0;

  // 3. step time t(B) = weights/(N·bw) + B·ctx·kvTok/(N·bw) + comm(N)
  const a0 = weights / (N * gpu.bw);
  const cB = (ctx * kvTok) / (N * gpu.bw);
  const comm =
    N === 1
      ? 0
      : MODEL.L * 2 * (RING_LAT + ((2 * (N - 1)) / N) * MODEL.d * 2 / NVLINK);
  const bSlo = Math.max(0, Math.floor((slo / 1000 - a0 - comm) / cB));
  const B = Math.max(0, Math.min(bMem, bSlo));
  const limit = bMem <= bSlo ? "memory" : "SLO";

  const t = a0 + comm + cB * B; // seconds per step
  const itl = t * 1000;
  const perUser = B > 0 ? 1 / t : 0;
  const thru = B > 0 ? B / t : 0;
  const cost = thru > 0 ? ((N * gpu.price) / (thru * 3600)) * 1e6 : 0;

  const gb = (x) => (x / 1e9).toFixed(0);
  const Chip = ({ on, onClick, children }) => (
    <button onClick={onClick}
      className={`px-3 py-1 rounded-full text-xs font-mono ${
        on ? "bg-primary text-primary-content" : "bg-base-200 hover:bg-base-300 text-base-content"
      }`}>
      {children}
    </button>
  );

  return (
    <DemoCard
      title="Design the deployment"
      caption="Llama-3-70B, decode replica. Every output is derived live from the chapters' formulas: fit from the memory budget (Ch. 4), batch from the KV pool and the SLO (Ch. 5), step time from bytes ÷ bandwidth + the all-reduce tax (Ch. 2, 9), dollars from the utilization formula (Ch. 11). Find a config under $1/M tokens that still honors a 50 ms ITL."
    >
      <div className="space-y-2 mb-4">
        <div className="flex gap-2 flex-wrap items-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-base-content/40 w-20">GPU</span>
          {GPUS.map((g) => (
            <Chip key={g.name} on={gpu.name === g.name} onClick={() => setGpu(g)}>
              {g.name} · {g.mem / 1e9}G · ${g.price}/hr
            </Chip>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-base-content/40 w-20">weights</span>
          {PRECS.map((p) => (
            <Chip key={p.id} on={wPrec.id === p.id} onClick={() => setWPrec(p)}>{p.id}</Chip>
          ))}
          <span className="text-[10px] font-bold uppercase tracking-widest text-base-content/40 ml-3">KV</span>
          {PRECS.map((p) => (
            <Chip key={p.id} on={kvPrec.id === p.id} onClick={() => setKvPrec(p)}>{p.id}</Chip>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-base-content/40 w-20">TP degree</span>
          {[1, 2, 4, 8].map((n) => (
            <Chip key={n} on={N === n} onClick={() => setN(n)}>TP={n}</Chip>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-base-content/40 w-20">context</span>
          {[4096, 8192, 16384, 32768].map((c) => (
            <Chip key={c} on={ctx === c} onClick={() => setCtx(c)}>{c / 1024}k</Chip>
          ))}
          <span className="text-[10px] font-bold uppercase tracking-widest text-base-content/40 ml-3">ITL SLO</span>
          {[30, 50, 100].map((s) => (
            <Chip key={s} on={slo === s} onClick={() => setSlo(s)}>{s} ms</Chip>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-lg bg-base-200 font-mono text-[11px] leading-5 text-base-content/80">
        <div>
          weights: 70B × {wPrec.b} B = <b>{gb(weights)} GB</b>{" "}
          {fits ? (
            <span className="text-emerald-600">
              → fits in {N}×{gpu.name} ({gb(totalMem)} GB); KV pool = {gb(kvPool)} GB
            </span>
          ) : (
            <span className="text-rose-600">→ does NOT fit in {N}×{gpu.name} ({gb(totalMem)} GB)</span>
          )}
        </div>
        {fits && (
          <>
            <div>
              KV: {(kvTok / 1024).toFixed(0)} KB/token × {ctx / 1024}k ctx ={" "}
              {((kvTok * ctx) / 1e9).toFixed(1)} GB/user → max batch{" "}
              <b>{bMem}</b> (memory) vs <b>{bSlo}</b> (SLO) → B ={" "}
              <b className="text-primary">{B}</b>{" "}
              <span className="text-base-content/50">[{limit}-limited]</span>
            </div>
            <div>
              step: {gb(weights)}GB ÷ ({N} × {(gpu.bw / 1e12).toFixed(2)} TB/s) +
              KV reads + {N > 1 ? `${(comm * 1000).toFixed(1)} ms all-reduce` : "no comm"} ={" "}
              <b>{itl.toFixed(1)} ms</b>
            </div>
          </>
        )}
      </div>

      {fits && B > 0 ? (
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono text-xs">
          <div className="p-2 rounded-lg bg-base-200">
            <div className="text-base-content/60">ITL (per user)</div>
            <div className={`font-bold text-sm ${itl <= slo ? "text-emerald-600" : "text-rose-600"}`}>
              {itl.toFixed(0)} ms · {perUser.toFixed(0)} tok/s
            </div>
          </div>
          <div className="p-2 rounded-lg bg-base-200">
            <div className="text-base-content/60">concurrent users</div>
            <div className="font-bold text-sm text-primary">{B}</div>
          </div>
          <div className="p-2 rounded-lg bg-base-200">
            <div className="text-base-content/60">throughput</div>
            <div className="font-bold text-sm text-primary">{thru.toFixed(0)} tok/s</div>
          </div>
          <div className="p-2 rounded-lg bg-base-200">
            <div className="text-base-content/60">cost @100% util</div>
            <div className={`font-bold text-sm ${cost < 1 ? "text-emerald-600" : cost < 5 ? "text-amber-600" : "text-rose-600"}`}>
              ${cost.toFixed(2)}/M
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-3 p-3 rounded-lg bg-rose-500/10 text-rose-600 text-center font-mono text-sm">
          {fits
            ? "SLO unreachable: even batch 1 exceeds the ITL budget — add TP, shrink precision, or relax the SLO"
            : "add GPUs (TP) or shrink the weights to proceed"}
        </div>
      )}
    </DemoCard>
  );
};

export default DeploymentDesignerDemo;
