import React, { useState } from "react";
import DemoCard from "./DemoCard";

// ReLU vs GELU vs Swish, plotted live, with a movable input point.
const sigmoid = (x) => 1 / (1 + Math.exp(-x));
const FNS = {
  ReLU: { f: (x) => Math.max(0, x), color: "#94a3b8" },
  GELU: {
    f: (x) => 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * x ** 3))),
    color: "#3b82f6",
  },
  Swish: { f: (x) => x * sigmoid(x), color: "#10b981" },
};

const X_MIN = -4, X_MAX = 4, Y_MIN = -1, Y_MAX = 4;
const W = 320, H = 200;
const px = (x) => ((x - X_MIN) / (X_MAX - X_MIN)) * (W - 20) + 10;
const py = (y) => H - 15 - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * (H - 30);

const path = (f) => {
  const pts = [];
  for (let x = X_MIN; x <= X_MAX; x += 0.1) {
    pts.push(`${px(x).toFixed(1)},${py(f(x)).toFixed(1)}`);
  }
  return `M ${pts.join(" L ")}`;
};

const ActivationsDemo = () => {
  const [visible, setVisible] = useState({ ReLU: true, GELU: true, Swish: true });
  const [x, setX] = useState(-0.8);

  return (
    <DemoCard
      title="The nonlinearity zoo"
      caption="All three keep positive inputs and suppress negatives — the difference is the corner. ReLU kills negatives outright (and their gradients with them); GELU and Swish bend smoothly, letting slightly-negative signals through faintly. Slide the input through the corner region to feel why smooth won."
    >
      <div className="flex gap-2 flex-wrap mb-3">
        {Object.entries(FNS).map(([name, { color }]) => (
          <button key={name}
            onClick={() => setVisible({ ...visible, [name]: !visible[name] })}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
              visible[name]
                ? "text-white border-transparent"
                : "text-base-content/50 border-base-300 bg-base-200"
            }`}
            style={visible[name] ? { backgroundColor: color } : {}}>
            {name}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <line x1={px(X_MIN)} y1={py(0)} x2={px(X_MAX)} y2={py(0)} stroke="currentColor" strokeOpacity="0.2" />
        <line x1={px(0)} y1={py(Y_MIN)} x2={px(0)} y2={py(Y_MAX)} stroke="currentColor" strokeOpacity="0.2" />
        {Object.entries(FNS).map(([name, { f, color }]) =>
          visible[name] ? (
            <path key={name} d={path(f)} fill="none" stroke={color} strokeWidth="2.5" />
          ) : null
        )}
        {/* input marker */}
        <line x1={px(x)} y1={py(Y_MIN)} x2={px(x)} y2={py(Y_MAX)} stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 3" />
        {Object.entries(FNS).map(([name, { f, color }]) =>
          visible[name] ? (
            <circle key={name} cx={px(x)} cy={py(f(x))} r="4" fill={color} />
          ) : null
        )}
      </svg>

      <label className="block text-xs font-semibold text-base-content mt-2 mb-1">
        input x = <span className="font-mono text-primary">{x.toFixed(1)}</span>
      </label>
      <input type="range" min={X_MIN} max={X_MAX} step="0.1" value={x}
        onChange={(e) => setX(Number(e.target.value))}
        className="range range-xs range-warning w-full" />

      <div className="mt-2 flex gap-4 flex-wrap font-mono text-xs text-base-content/80">
        {Object.entries(FNS).map(([name, { f, color }]) =>
          visible[name] ? (
            <span key={name}>
              <span style={{ color }} className="font-bold">{name}</span>({x.toFixed(1)}) = {f(x).toFixed(3)}
            </span>
          ) : null
        )}
      </div>
    </DemoCard>
  );
};

export default ActivationsDemo;
