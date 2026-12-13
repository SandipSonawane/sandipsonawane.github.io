import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Interactive roofline: pick a GPU, slide the decode batch size, and watch
// the operating point walk up the memory slope toward the ridge. Prefill
// sits far to the right on the flat compute roof.
const GPUS = [
  { name: "A100", peak: 312, bw: 2.0 }, // TFLOPS BF16 dense, TB/s
  { name: "H100", peak: 989, bw: 3.35 },
  { name: "B200", peak: 2250, bw: 8.0 },
  { name: "TPU v7", peak: 2307, bw: 7.37 }, // Ironwood, BF16 dense
  // Groq 3 LPU: no HBM — 500 MB SRAM per chip at 150 TB/s, 1.2 PFLOPS FP8.
  // The chart shows its SHAPE; it cannot hold the 70B model alone.
  { name: "Groq 3 LPU", peak: 1200, bw: 150, fmt: "FP8 · SRAM" },
];

const W = 560;
const H = 300;
const PAD = { l: 56, r: 16, t: 16, b: 40 };

// log-log mapping: x in [10^0, 10^4] intensity, y in [10^0, 10^4] TFLOPS
const xMin = 0, xMax = 4, yMin = 0, yMax = 3.6;
const px = (logI) =>
  PAD.l + ((logI - xMin) / (xMax - xMin)) * (W - PAD.l - PAD.r);
const py = (logF) =>
  H - PAD.b - ((logF - yMin) / (yMax - yMin)) * (H - PAD.t - PAD.b);

const RooflineDemo = () => {
  const [gpu, setGpu] = useState(GPUS[1]);
  const [B, setB] = useState(8); // decode batch size
  const S = 2048; // prefill chunk ≈ its arithmetic intensity

  // FP16 weights: arithmetic intensity of the weight stream ≈ batch size.
  const ridge = gpu.peak / gpu.bw; // FLOPs per byte at the ridge point
  const attain = (I) => Math.min(gpu.peak, I * gpu.bw);

  const decodeI = B;
  const prefillI = S;
  const P = 70e9; // fixed: Llama-3-70B FP16
  const decodeTflops = attain(decodeI);
  const tokS = (decodeTflops * 1e12) / (2 * P); // total tokens/s across batch

  // roofline path: memory slope from I=1 to ridge, then flat to I=10^4
  const path = `M ${px(0)} ${py(Math.log10(attain(1)))} L ${px(
    Math.log10(ridge)
  )} ${py(Math.log10(gpu.peak))} L ${px(4)} ${py(Math.log10(gpu.peak))}`;

  return (
    <DemoCard
      title="The roofline, live"
      caption="Model fixed at 70B FP16; decode intensity ≈ batch size. Slide the batch from 1 toward the ridge: every doubling doubles total tokens/sec almost for free — until the slope meets the roof and the free lunch ends. Prefill (S = 2048) lives on the flat roof from the start. The Groq 3 LPU is drawn per chip for shape only: its ridge sits at 8, but 500 MB of SRAM holds none of the model — a rack of 256 does."
    >
      <div className="flex gap-2 flex-wrap mb-3">
        {GPUS.map((g) => (
          <button
            key={g.name}
            onClick={() => setGpu(g)}
            className={`px-3 py-1 rounded-full text-xs font-mono ${
              gpu.name === g.name
                ? "bg-primary text-primary-content"
                : "bg-base-200 hover:bg-base-300 text-base-content"
            }`}
          >
            {g.name} · {g.peak.toLocaleString()} TF{g.fmt ? ` ${g.fmt}` : ""} · {g.bw} TB/s
          </button>
        ))}
      </div>

      <div className="mb-3">
        <label className="block text-xs font-semibold text-base-content mb-1">
          decode batch size B ={" "}
          <span className="font-mono text-primary">{B}</span>
          {"  "}
          <span className="text-base-content/50">
            (ridge at {ridge.toFixed(0)})
          </span>
        </label>
        <input
          type="range"
          min="0"
          max="9"
          step="1"
          value={Math.log2(B)}
          onChange={(e) => setB(2 ** Number(e.target.value))}
          className="range range-xs range-primary w-full"
        />
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {/* grid + axis labels */}
        {[0, 1, 2, 3, 4].map((d) => (
          <g key={`x${d}`}>
            <line
              x1={px(d)} y1={py(yMin)} x2={px(d)} y2={py(yMax)}
              stroke="currentColor" strokeOpacity="0.08"
            />
            <text x={px(d)} y={H - PAD.b + 16} textAnchor="middle"
              className="fill-current" fontSize="10" opacity="0.6">
              {d === 0 ? "1" : `10${"⁰¹²³⁴"[d]}`}
            </text>
          </g>
        ))}
        {[0, 1, 2, 3].map((d) => (
          <g key={`y${d}`}>
            <line
              x1={px(xMin)} y1={py(d)} x2={px(xMax)} y2={py(d)}
              stroke="currentColor" strokeOpacity="0.08"
            />
            <text x={PAD.l - 6} y={py(d) + 3} textAnchor="end"
              className="fill-current" fontSize="10" opacity="0.6">
              {d === 0 ? "1" : `10${"⁰¹²³"[d]}`}
            </text>
          </g>
        ))}
        <text x={(W + PAD.l) / 2} y={H - 6} textAnchor="middle"
          className="fill-current" fontSize="11" opacity="0.75">
          arithmetic intensity (FLOPs per byte, log)
        </text>
        <text x={14} y={(H - PAD.b) / 2} textAnchor="middle"
          className="fill-current" fontSize="11" opacity="0.75"
          transform={`rotate(-90 14 ${(H - PAD.b) / 2})`}>
          attainable TFLOPS (log)
        </text>

        {/* roofline */}
        <path d={path} fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.8" />

        {/* ridge point */}
        <line
          x1={px(Math.log10(ridge))} y1={py(yMin)}
          x2={px(Math.log10(ridge))} y2={py(Math.log10(gpu.peak))}
          stroke="currentColor" strokeOpacity="0.3" strokeDasharray="4 4"
        />
        <text x={px(Math.log10(ridge))} y={py(yMin) - 6} textAnchor="middle"
          fontSize="10" className="fill-current" opacity="0.7">
          ridge ≈ {ridge.toFixed(0)}
        </text>

        {/* memory-bound / compute-bound regions */}
        <text x={px(0.7)} y={py(3.4)} fontSize="10" className="fill-rose-500" fontWeight="bold">
          memory-bound
        </text>
        <text x={px(3.2)} y={py(3.4)} fontSize="10" className="fill-emerald-600" fontWeight="bold">
          compute-bound
        </text>

        {/* prefill point */}
        <circle cx={px(Math.log10(prefillI))} cy={py(Math.log10(attain(prefillI)))}
          r="6" className="fill-emerald-500" />
        <text x={px(Math.log10(prefillI))} y={py(Math.log10(attain(prefillI))) - 10}
          textAnchor="middle" fontSize="10" className="fill-emerald-600" fontWeight="bold">
          prefill
        </text>

        {/* decode point */}
        <circle cx={px(Math.log10(decodeI))} cy={py(Math.log10(attain(decodeI)))}
          r="7" className="fill-primary" />
        <text x={px(Math.log10(decodeI)) + 10} y={py(Math.log10(attain(decodeI))) + 4}
          fontSize="10" className="fill-primary" fontWeight="bold">
          decode B={B}
        </text>
      </svg>

      <div className="mt-2 grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">attainable</div>
          <div className="text-primary font-bold text-sm">
            {decodeTflops.toFixed(decodeTflops < 10 ? 1 : 0)} TFLOPS
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">total throughput</div>
          <div className="text-primary font-bold text-sm">
            {tokS.toFixed(0)} tok/s
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">per user</div>
          <div className="text-primary font-bold text-sm">
            {(tokS / B).toFixed(1)} tok/s
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default RooflineDemo;
