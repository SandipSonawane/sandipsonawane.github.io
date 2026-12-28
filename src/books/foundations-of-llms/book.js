export default {
  id: "foundations-of-llms",
  title: "Foundations of Large Language Models",
  subtitle:
    "From next-word prediction to attention, mixture-of-experts, and alignment — the complete story of how modern LLMs work, from first principles to the techniques inside today's frontier models.",
  author: "Sandip Sonawane",
  publishDate: "June 2026",
  tags: "AI / LLM",
  description:
    "Large language models can feel like magic: type a question, get an essay. This book removes the magic without removing the wonder. Starting from a single idea — predicting the next word — it builds up the entire modern LLM stack piece by piece: how text becomes tokens, how tokens become vectors that carry meaning, how attention lets every word look at every other word, and how a stack of identical blocks turns statistics into something that writes, reasons, and converses. It then goes where most introductions stop: the techniques running inside today's production models — rotary position embeddings (RoPE), grouped-query attention and the KV cache, sliding-window attention, mixture-of-experts blocks, FlashAttention, speculative decoding, modern optimizers like AdamW and Muon, scaling laws, RLHF and DPO — plus a full chapter on fine-tuning (classification heads, LoRA and QLoRA, DoRA, GaLore, ReFT, and the ORPO/SimPO preference family), full chapters on BERT and the encoder family that powers search, retrieval, and RAG, and on encoder-decoders — cross-attention, T5, and Whisper, with the production applications of each, a chapter on explainability: tracing which input tokens caused each prediction, from integrated gradients and Shapley values to the logit lens and 2025's attribution graphs, and a chapter on evaluation — loss and perplexity with their fine print, precision/recall, pass@k, the benchmark exam culture, LLM-as-judge, and arena Elo ratings. It closes with a capstone: an interactive, stage-by-stage walkthrough of one complete forward pass through the Qwen3 architecture — tokens to embeddings to queries, keys, values, attention, softmax, and the next word. Every concept is explained three ways: in plain English, with the actual math (nothing beyond high-school algebra), and with interactive demos you can play with right on the page.",
  audience:
    "Written for readers who know basic math and algebra — no machine learning background required. Goes from first principles to the advanced techniques in current model cards.",
};
