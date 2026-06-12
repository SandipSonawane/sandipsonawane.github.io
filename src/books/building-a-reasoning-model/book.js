export default {
  id: "building-a-reasoning-model",
  title: "Building a Reasoning Model",
  subtitle:
    "How a next-word predictor learns to think: chain-of-thought, inference-time scaling, verifiers, reinforcement learning with GRPO, and distillation — the complete recipe behind o1, DeepSeek-R1, and today's thinking models.",
  author: "Sandip Sonawane",
  publishDate: "June 2026",
  tags: "AI / LLM / Reasoning",
  description:
    "In late 2024 something strange happened: language models started pausing before they answered. OpenAI's o1, and then DeepSeek-R1, would produce thousands of words of private deliberation — trying approaches, catching their own mistakes, backtracking — before committing to a final answer. And on hard math, code, and science problems, that pause changed everything. This book explains, end to end, how that capability is built. It starts with the engine underneath — how a base LLM generates text token by token, and why sampling settings matter for reasoning — then climbs the full ladder: chain-of-thought prompting and why simply writing out steps buys real computational power; inference-time scaling with self-consistency, best-of-N, and majority voting; process reward models and tree search over reasoning steps; how to evaluate a reasoning model honestly with verifiers, symbolic math checking, and pass@k; reinforcement learning from first principles (REINFORCE, baselines, PPO) and the GRPO algorithm that made DeepSeek-R1's training tractable; reinforcement learning with verifiable rewards and the famous 'aha moment' where reflection emerges on its own; distillation and budget forcing, where a 1,000-example dataset taught a small model to think; and the modern hybrid-thinking recipe that powers Qwen3, Claude's extended thinking, and GPT-5's effort routing. It closes with the failure modes — overthinking, unfaithful chains of thought, reward hacking — and a practical guide to using reasoning models in agents and production systems. Every idea is explained in plain English, with the actual math kept to high-school algebra, and with interactive demos on nearly every page: vote with a majority-vote simulator, score a reasoning tree with a process reward model, compute GRPO advantages by hand, run a simulated R1-Zero training run, and watch budget forcing stretch a model's thinking in real time.",
  audience:
    "For readers who know what an LLM is and want to understand — mechanically, not magically — how reasoning models work. No reinforcement learning background required; every algorithm is built up from scratch.",
};
