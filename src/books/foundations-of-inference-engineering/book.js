export default {
  id: "foundations-of-inference-engineering",
  title: "Foundations of Inference Engineering",
  subtitle:
    "Training builds the model; inference pays for it. From the physics of a forward pass to the roofline model, KV caches, quantization, speculative decoding, and planet-scale serving — how modern AI actually runs in production.",
  author: "Sandip Sonawane",
  publishDate: "June 2026",
  tags: "AI / Inference / Systems",
  description:
    "Every token you've ever received from an AI model was produced by an inference system — and inference, not training, is where the AI industry now spends most of its compute and earns nearly all of its revenue. Yet the discipline behind it is rarely taught from first principles. This book fixes that. It starts with the one asymmetry that explains almost everything — reading a prompt is compute-bound, generating a reply is memory-bound — and builds the entire modern serving stack on top of it: the metrics that matter (time-to-first-token, inter-token latency, goodput), the arithmetic of a forward pass, the roofline model that predicts performance before you ever touch a GPU, and the hardware itself, from tensor cores and HBM to NVLink and Blackwell. Then come the techniques running inside today's production systems: continuous batching and PagedAttention, prefix caching, FlashAttention 1 through 4, multi-head latent attention and DeepSeek's sparse attention, quantization from FP8 down to NVFP4 and Google's TurboQuant for KV caches, speculative decoding from the lossless-verification proof through Medusa and EAGLE-3, tensor and expert parallelism, and prefill/decode disaggregation with cache-aware routing à la Mooncake and NVIDIA Dynamo. It closes with the economics — autoscaling, cold starts, cost per million tokens — and a capstone where you design a complete serving stack for a 70B model, with every number derived on the page. Every concept is explained three ways: in plain English, with the actual math (nothing beyond high-school algebra), and with interactive calculators and simulators you can play with right on the page.",
  audience:
    "Written for engineers and curious readers who want to understand how LLMs are served in production — no GPU programming background required. Pairs well with Foundations of Large Language Models, but stands alone.",
};
