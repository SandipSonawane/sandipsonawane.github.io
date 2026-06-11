import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Answer three questions, get a defensible fine-tuning recommendation —
// the chapter's decision logic, executable.
const GOALS = [
  { id: "format", label: "Teach behavior / format / style" },
  { id: "classify", label: "Classify or score text" },
  { id: "knowledge", label: "Add new knowledge" },
  { id: "prefs", label: "Align to preferences" },
];
const HW = [
  { id: "small", label: "One 24 GB GPU" },
  { id: "big", label: "One 80 GB GPU" },
  { id: "cluster", label: "Multi-GPU cluster" },
];
const DATA = [
  { id: "tiny", label: "< 1k examples" },
  { id: "mid", label: "1k – 100k" },
  { id: "huge", label: "Millions+" },
];

const recommend = (goal, hw, data) => {
  if (goal === "knowledge") {
    return {
      method: "RAG first — then continued pretraining",
      why: "Fine-tuning is poor at injecting facts: a few thousand gradient steps can't compete with retrieval that puts the facts directly in context (Ch. 8). If the domain language itself is foreign to the model (clinical notes, legalese), continued pretraining on raw domain text — full fine-tuning with the original objective — is the heavyweight fix.",
      tools: "vector DB + embeddings (Ch. 10); axolotl/torchtune for CPT",
    };
  }
  if (goal === "classify") {
    return {
      method: data === "tiny" ? "Frozen backbone + linear head" : "Head + LoRA on a small model",
      why: data === "tiny"
        ? "With under 1k labels, training anything but the head overfits. A linear probe on frozen features trains in minutes, can't forget anything, and is fully reversible."
        : "With real label volume, letting LoRA adapt the backbone's upper layers under the head buys accuracy; an encoder (Ch. 10) or a small decoder is usually the right backbone — you need one label, not an essay.",
      tools: "HF AutoModelForSequenceClassification + PEFT",
    };
  }
  if (goal === "prefs") {
    return {
      method: "SFT, then DPO (or ORPO/SimPO) with LoRA",
      why: "Preference data wants the DPO family: no reward model to train, stable, and it runs fine through LoRA adapters. ORPO folds the SFT step into one pass; SimPO drops the reference model for cheaper training. Reserve full RLHF/GRPO for verifiable-reward tasks at scale.",
      tools: "TRL's DPOTrainer / ORPOTrainer",
    };
  }
  // format/behavior
  if (hw === "small") {
    return {
      method: data === "huge" ? "QLoRA (consider a smaller base model)" : "QLoRA",
      why: "On 24 GB, a 4-bit frozen base with LoRA adapters is the only way to touch 7B+ models — and per LoRA-Without-Regret, adapters on all layers (MLP included) at moderate rank match full fine-tuning for typical post-training data sizes.",
      tools: "unsloth / axolotl, r=16–32, lr ≈ 10× full-FT",
    };
  }
  if (hw === "big") {
    return {
      method: "LoRA in BF16",
      why: "An 80 GB card holds a 7–8B base in BF16 with room for adapters and long sequences — no quantization compromise needed. Same LoRA-Without-Regret recipe: all layers, sufficient rank for your data size.",
      tools: "PEFT/TRL, r=16–64, merge adapters for serving",
    };
  }
  return {
    method: data === "huge" ? "Full fine-tuning" : "LoRA (full FT only if evals demand it)",
    why: data === "huge"
      ? "With millions of examples, you may exceed LoRA's capacity (its one real failure mode) — and a cluster removes the memory excuse. Full FT with a low learning rate, early stopping, and held-out general evals to watch forgetting."
      : "Even with a cluster, LoRA matches full FT at this data scale while training faster, forgetting less, and giving you hot-swappable adapters. Spend the saved compute on better data.",
    tools: data === "huge" ? "FSDP/DeepSpeed + torchtune" : "PEFT/TRL across GPUs",
  };
};

const Group = ({ title, options, value, onPick }) => (
  <div>
    <p className="text-xs font-semibold text-base-content mb-1.5">{title}</p>
    <div className="flex gap-1.5 flex-wrap">
      {options.map((o) => (
        <button key={o.id} onClick={() => onPick(o.id)}
          className={`px-3 py-1 rounded-full text-xs ${
            value === o.id ? "bg-primary text-primary-content font-semibold" : "bg-base-200 text-base-content hover:bg-base-300"
          }`}>
          {o.label}
        </button>
      ))}
    </div>
  </div>
);

const MethodPickerDemo = () => {
  const [goal, setGoal] = useState("format");
  const [hw, setHw] = useState("small");
  const [data, setData] = useState("mid");

  const rec = recommend(goal, hw, data);

  return (
    <DemoCard
      title="Which fine-tune? A decision helper"
      caption="The chapter's decision logic, executable. Every recommendation is a defensible default, not a law — but if you deviate, you should be able to say why."
    >
      <div className="flex flex-col gap-3 mb-4">
        <Group title="1 · What are you trying to change?" options={GOALS} value={goal} onPick={setGoal} />
        <Group title="2 · What hardware do you have?" options={HW} value={hw} onPick={setHw} />
        <Group title="3 · How much training data?" options={DATA} value={data} onPick={setData} />
      </div>

      <div className="p-4 rounded-xl border-2 border-primary bg-primary/5">
        <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">recommendation</p>
        <p className="font-mulish font-bold text-base-content text-lg">{rec.method}</p>
        <p className="text-sm text-base-content/80 mt-1.5">{rec.why}</p>
        <p className="font-mono text-[11px] text-base-content/60 mt-2">⚙ {rec.tools}</p>
      </div>
    </DemoCard>
  );
};

export default MethodPickerDemo;
