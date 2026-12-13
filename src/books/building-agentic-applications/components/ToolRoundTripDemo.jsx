import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Step through the four messages of one tool-use round trip, showing the
// (lightly simplified) JSON that actually crosses the API boundary.
const STAGES = [
  {
    who: "app → model",
    title: "1 · Your app sends the request",
    color: "border-info/50 bg-info/10",
    code: `{
  "messages": [{ "role": "user",
    "content": "What's the weather in Pune?" }],
  "tools": [{
    "name": "get_weather",
    "description": "Get current weather for a city.",
    "input_schema": {
      "type": "object",
      "properties": { "city": { "type": "string" } },
      "required": ["city"]
    }
  }]
}`,
    note: "Tool definitions ride along with every request. They are read as text by the model — a tool definition is a tiny prompt, not a registration step.",
  },
  {
    who: "model → app",
    title: "2 · The model replies with a tool call",
    color: "border-warning/50 bg-warning/10",
    code: `{
  "stop_reason": "tool_use",
  "content": [
    { "type": "text",
      "text": "I'll check the current weather." },
    { "type": "tool_use",
      "id": "toolu_01A",
      "name": "get_weather",
      "input": { "city": "Pune" } }
  ]
}`,
    note: "This is the whole trick: the model didn't DO anything. It emitted structured text saying what it wants done, then stopped and handed control back to you.",
  },
  {
    who: "your code",
    title: "3 · Your code executes the tool",
    color: "border-error/40 bg-error/5",
    code: `# This runs in YOUR process, on YOUR machine.
result = get_weather(city="Pune")
# → {"temp_c": 31, "sky": "partly cloudy"}

# You could also refuse, ask the user first,
# log it, rate-limit it, or rewrite the args.`,
    note: "The execution gap is where all safety lives. Permission systems, sandboxes, and hooks (Chapter 5) all fit in this one step — because the model can only request, never act.",
  },
  {
    who: "app → model",
    title: "4 · You send the result back; the model continues",
    color: "border-success/50 bg-success/10",
    code: `{ "role": "user", "content": [
    { "type": "tool_result",
      "tool_use_id": "toolu_01A",
      "content": "31°C, partly cloudy" }
] }

// model's next reply:
"It's 31°C and partly cloudy in Pune."`,
    note: "The result is matched to the call by id and appended to the conversation. To the model it's just more context — which is why result formatting matters so much (Chapter 4).",
  },
];

const ToolRoundTripDemo = () => {
  const [stage, setStage] = useState(0);
  const s = STAGES[stage];

  return (
    <DemoCard
      title="Anatomy of a tool call"
      caption="One round trip, four messages. The model emits a request as structured text, your code does the deed, and the result comes back as context. Loop step 2–4 and you have an agent."
    >
      <div className="flex gap-1 mb-3 flex-wrap">
        {STAGES.map((st, i) => (
          <button
            key={i}
            onClick={() => setStage(i)}
            className={`btn btn-xs ${i === stage ? "btn-primary" : "btn-outline"}`}
          >
            {i + 1}
          </button>
        ))}
        <span className="text-xs text-base-content/50 self-center ml-2">
          {s.who}
        </span>
      </div>

      <div className={`rounded-lg border p-3 ${s.color}`}>
        <div className="font-bold text-sm mb-2">{s.title}</div>
        <pre className="text-[11.5px] leading-snug font-mono bg-base-200 rounded p-2.5 overflow-x-auto whitespace-pre">
          {s.code}
        </pre>
        <p className="text-xs text-base-content/70 mt-2">{s.note}</p>
      </div>

      <div className="flex items-center gap-3 mt-3">
        <button
          onClick={() => setStage(Math.min(STAGES.length - 1, stage + 1))}
          disabled={stage >= STAGES.length - 1}
          className="btn btn-xs btn-primary"
        >
          Next message
        </button>
        <button onClick={() => setStage(0)} className="btn btn-xs btn-ghost">
          Restart
        </button>
      </div>
    </DemoCard>
  );
};

export default ToolRoundTripDemo;
