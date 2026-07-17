import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Scenario quiz over the AI services shelf.
const SCENARIOS = [
  {
    text: "Automatically extract key-value pairs and tables from thousands of scanned invoices.",
    options: ["Amazon Rekognition", "Amazon Textract", "Amazon Comprehend", "SageMaker Object Detection"],
    answer: 1,
    why: "Structured documents — forms and tables — are Textract's specialty. Rekognition only reads incidental text in photos; Comprehend analyzes text it's given, it doesn't OCR.",
  },
  {
    text: "A call center wants transcripts of support calls with each speaker identified, including company-specific product names.",
    options: ["Amazon Polly", "Amazon Transcribe with custom vocabulary", "Amazon Comprehend", "Amazon Lex"],
    answer: 1,
    why: "Speech → text is Transcribe; speaker diarization identifies who spoke, and custom vocabulary handles the product jargon. Polly is the reverse direction (text → speech).",
  },
  {
    text: "Determine whether incoming tweets about a product launch are positive or negative — the team has no ML experience.",
    options: ["SageMaker BlazingText", "Amazon Comprehend sentiment analysis", "Amazon Kendra", "Amazon Translate"],
    answer: 1,
    why: "‘No ML experience’ + sentiment → Comprehend's sentiment API. BlazingText would work but requires labeled training data and model management — the trap option.",
  },
  {
    text: "Employees should ask natural-language questions and get answers from the company's internal wikis and SharePoint.",
    options: ["Amazon OpenSearch", "Amazon Kendra", "Amazon Comprehend", "Amazon Lex"],
    answer: 1,
    why: "Semantic Q&A over enterprise document repositories → Kendra. OpenSearch is keyword search and log analytics; Lex is a bot framework without built-in document search.",
  },
  {
    text: "An e-commerce site wants ‘customers also bought’ recommendations that update with real-time click events, without building a recommender.",
    options: ["SageMaker Factorization Machines", "Amazon Personalize", "Amazon Forecast", "Amazon Kendra"],
    answer: 1,
    why: "Managed recommendations with real-time events → Personalize. Factorization Machines is the SageMaker DIY route — wrong when the scenario says ‘without building’.",
  },
  {
    text: "Flag images uploaded by users that contain a competitor's logo. The logo is obviously not in any standard model.",
    options: ["Rekognition (standard labels)", "Rekognition Custom Labels", "SageMaker Semantic Segmentation", "Amazon Textract"],
    answer: 1,
    why: "A custom object with a small labeled set and no infrastructure appetite → Rekognition Custom Labels — the escape hatch before you build on SageMaker.",
  },
  {
    text: "Textract processes loan applications, but low-confidence extractions must be checked by the company's own staff before use.",
    options: ["SageMaker Ground Truth", "Amazon A2I with a private workforce", "Amazon Mechanical Turk directly", "SageMaker Model Monitor"],
    answer: 1,
    why: "Human review of production predictions below a confidence threshold → A2I; sensitive financial docs → private workforce. Ground Truth is for labeling training data.",
  },
  {
    text: "Business analysts want to build a churn prediction model from a CSV — clicking, not coding.",
    options: ["SageMaker Canvas", "SageMaker Studio notebooks", "Amazon Comprehend", "AWS Glue DataBrew"],
    answer: 0,
    why: "No-code custom model building → Canvas. DataBrew cleans data but doesn't train models; Studio notebooks are code-first.",
  },
];

const AiServicePickerDemo = () => {
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const q = SCENARIOS[qi];

  const choose = (i) => {
    if (picked !== null) return;
    setPicked(i);
    setScore((s) => ({ right: s.right + (i === q.answer ? 1 : 0), total: s.total + 1 }));
  };

  return (
    <DemoCard
      title="Pick the AI service"
      caption="Eight buy-vs-build scenarios. The trap option is usually a SageMaker build for a job the shelf already does."
    >
      <div className="flex justify-between items-center mb-2 text-xs text-base-content/60">
        <span>
          Scenario {qi + 1} of {SCENARIOS.length}
        </span>
        <span className="font-mono">
          {score.right}/{score.total} correct
        </span>
      </div>

      <p className="text-sm mb-3 p-3 rounded-lg bg-base-200/60 border border-base-300">
        {q.text}
      </p>

      <div className="grid gap-1.5 mb-3">
        {q.options.map((opt, i) => {
          let cls = "btn-ghost border border-base-300";
          if (picked !== null) {
            if (i === q.answer) cls = "btn-success";
            else if (i === picked) cls = "btn-error";
            else cls = "btn-ghost border border-base-300 opacity-50";
          }
          return (
            <button
              key={opt}
              onClick={() => choose(i)}
              className={`btn btn-sm justify-start normal-case font-normal ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 text-xs text-base-content/80 mb-2">
          {q.why}
        </div>
      )}

      <button
        className="btn btn-primary btn-sm"
        onClick={() => {
          setQi((qi + 1) % SCENARIOS.length);
          setPicked(null);
        }}
        disabled={picked === null}
      >
        Next scenario →
      </button>
    </DemoCard>
  );
};

export default AiServicePickerDemo;
