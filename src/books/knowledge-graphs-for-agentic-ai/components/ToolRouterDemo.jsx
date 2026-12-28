import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Quiz: for each question, pick the retrieval tool an agent should reach
// for. Every option is a real technique from earlier in the book —
// routing is the one decision none of those chapters made for you.
const QUESTIONS = [
  {
    q: "What's our refund policy for digital goods?",
    answer: "Vector search",
    why: "A specific fact, likely stated near-verbatim in one document. Graph machinery adds nothing a plain similarity search doesn't already give you (Chapter 1).",
  },
  {
    q: "How is Acme Robotics connected to NimbleParts?",
    answer: "Local search",
    why: "Entity-shaped: the question names a starting node and wants its neighborhood (Chapter 4).",
  },
  {
    q: "What are the recurring root causes across all our postmortems this year?",
    answer: "Global search",
    why: "No entity to start from — the answer is a property of the whole corpus (Chapters 1 and 4).",
  },
  {
    q: "Which team leads report to the VP of Engineering, ranked by team size?",
    answer: "Text2Cypher",
    why: "A structured filter-and-sort over graph data, not a summarization task. This is a database query wearing a question mark, best answered by generating one directly.",
  },
  {
    q: "What did the user tell us about their role last month, and has it changed since?",
    answer: "Temporal memory query",
    why: "Needs an \"as of\" comparison across time — exactly what bi-temporal edges (Chapter 9) exist to answer, and something a plain entity graph has no way to express.",
  },
];

const OPTIONS = ["Vector search", "Local search", "Global search", "Text2Cypher", "Temporal memory query"];

const ToolRouterDemo = () => {
  const [picks, setPicks] = useState({});
  const score = QUESTIONS.filter((q, i) => picks[i] === q.answer).length;
  const answered = Object.keys(picks).length;

  return (
    <DemoCard
      title="Which tool does this question need?"
      caption="This is exactly the decision Chapters 1–9 kept deferring to 'the human picks.' An agent that can read a question and route it correctly turns nine chapters of retrieval techniques into one coherent system instead of five separate tools nobody chooses between. This heuristic version is the starting point — GraphRAG-Router and RouteRAG train this same decision with reinforcement learning once you have logged outcomes to learn from."
    >
      {QUESTIONS.map((item, i) => (
        <div key={i} className="mb-2.5 p-2.5 rounded-lg border border-base-300 bg-base-200/40">
          <div className="text-[12.5px] mb-1.5">{item.q}</div>
          <div className="flex gap-1.5 flex-wrap">
            {OPTIONS.map((o) => {
              const picked = picks[i] === o;
              const isAnswer = item.answer === o;
              return (
                <button
                  key={o}
                  onClick={() => setPicks({ ...picks, [i]: o })}
                  className={`btn btn-xs ${picked ? (isAnswer ? "btn-success" : "btn-error") : "btn-outline"}`}
                >
                  {o}
                </button>
              );
            })}
          </div>
          {picks[i] && (
            <p className="text-[11px] text-base-content/60 mt-1.5">
              {picks[i] === item.answer ? "✓ " : `✗ Better fit: ${item.answer}. `}
              {item.why}
            </p>
          )}
        </div>
      ))}
      <div className="text-sm font-bold mt-2">
        {answered === QUESTIONS.length ? `Score: ${score}/${QUESTIONS.length}` : `${answered}/${QUESTIONS.length} answered`}
      </div>
    </DemoCard>
  );
};

export default ToolRouterDemo;
