import React, { useMemo, useState } from "react";
import DemoCard from "./DemoCard";

// Number format explorer: how each format spends its bits, and where its
// representable values actually sit on the number line.
const FORMATS = [
  { id: "fp16", name: "FP16", s: 1, e: 5, m: 10, bias: 15, max: "65,504" },
  { id: "bf16", name: "BF16", s: 1, e: 8, m: 7, bias: 127, max: "3.4e38" },
  { id: "e4m3", name: "FP8 E4M3", s: 1, e: 4, m: 3, bias: 7, max: "448" },
  { id: "e5m2", name: "FP8 E5M2", s: 1, e: 5, m: 2, bias: 15, max: "57,344" },
  { id: "int8", name: "INT8", s: 1, e: 0, m: 7, bias: 0, max: "127 × scale" },
  { id: "e2m1", name: "FP4 E2M1 (NVFP4)", s: 1, e: 2, m: 1, bias: 1, max: "6 × scale" },
];

// positive representable values of a small float format, up to `limit`
const floatValues = (e, m, bias, limit) => {
  const vals = [];
  // subnormals
  for (let f = 1; f < 2 ** m; f++) vals.push((f / 2 ** m) * 2 ** (1 - bias));
  // normals
  for (let exp = 1; exp < 2 ** e - (m >= 3 ? 1 : 0); exp++) {
    for (let f = 0; f < 2 ** m; f++) {
      const v = (1 + f / 2 ** m) * 2 ** (exp - bias);
      if (v <= limit) vals.push(v);
    }
  }
  return vals.filter((v) => v <= limit);
};

const NumberFormatDemo = () => {
  const [fmt, setFmt] = useState(FORMATS[5]);
  const LIMIT = 8;

  const values = useMemo(() => {
    if (fmt.id === "int8") {
      // uniform grid, scale chosen so max = 8
      const scale = LIMIT / 127;
      return Array.from({ length: 127 }, (_, i) => (i + 1) * scale);
    }
    if (fmt.id === "fp16" || fmt.id === "bf16") return null; // ~continuous
    return floatValues(fmt.e, fmt.m, fmt.bias, LIMIT);
  }, [fmt]);

  const below1 = values ? values.filter((v) => v <= 1).length : null;
  const above1 = values ? values.filter((v) => v > 1).length : null;

  const bitBoxes = [
    ...Array(fmt.s).fill("S"),
    ...Array(fmt.e).fill("E"),
    ...Array(fmt.m).fill("M"),
  ];

  return (
    <DemoCard
      title="How a format spends its bits"
      caption="The strip shows every positive value the format can represent between 0 and 8. Floating-point formats crowd their values near zero (where weights live); INT8 spaces them evenly. FP4 E2M1 has just SEVEN positive values (eight counting zero) — the entire art of 4-bit quantization is choosing each block's scale so they land where your numbers are."
    >
      <div className="flex gap-2 flex-wrap mb-4">
        {FORMATS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFmt(f)}
            className={`px-3 py-1 rounded-full text-xs font-mono ${
              fmt.id === f.id
                ? "bg-primary text-primary-content"
                : "bg-base-200 hover:bg-base-300 text-base-content"
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>

      <div className="flex gap-0.5 mb-1 flex-wrap">
        {bitBoxes.map((b, i) => (
          <div
            key={i}
            className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold font-mono ${
              b === "S"
                ? "bg-rose-500/70 text-white"
                : b === "E"
                ? "bg-amber-500/70 text-white"
                : "bg-primary/70 text-white"
            }`}
          >
            {b}
          </div>
        ))}
      </div>
      <div className="text-[10px] font-mono text-base-content/60 mb-4">
        <span className="text-rose-500 font-bold">S</span> sign ·{" "}
        <span className="text-amber-600 font-bold">E</span> exponent ({fmt.e}) —
        dynamic range ·{" "}
        <span className="text-primary font-bold">M</span> mantissa ({fmt.m}) —
        precision · max ≈ {fmt.max}
      </div>

      <div className="relative h-12 rounded-lg bg-base-200 overflow-hidden">
        {values ? (
          values.map((v, i) => (
            <div
              key={i}
              className="absolute top-1 bottom-1 w-px bg-primary"
              style={{ left: `${(v / LIMIT) * 100}%` }}
            />
          ))
        ) : (
          <div
            className="absolute inset-1 rounded"
            style={{
              background:
                "linear-gradient(to right, oklch(var(--p)) 0%, oklch(var(--p)/0.35) 40%, oklch(var(--p)/0.12) 100%)",
            }}
          />
        )}
      </div>
      <div className="flex justify-between text-[10px] font-mono text-base-content/50 mt-1">
        <span>0</span><span>2</span><span>4</span><span>6</span><span>8</span>
      </div>

      <div className="mt-3 p-2 rounded-lg bg-base-200 text-center font-mono text-xs">
        {values ? (
          <>
            <span className="text-primary font-bold">{values.length}</span>{" "}
            representable positives in [0, 8] —{" "}
            <span className="text-primary font-bold">{below1}</span> of them ≤ 1,{" "}
            <span className="text-primary font-bold">{above1}</span> above
          </>
        ) : (
          <>effectively continuous at this zoom ({fmt.name} has thousands of values in [0, 8])</>
        )}
      </div>
    </DemoCard>
  );
};

export default NumberFormatDemo;
