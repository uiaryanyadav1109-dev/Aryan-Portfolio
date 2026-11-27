export const labExperiments = [
  {
    id: "edge-llm-bench",
    title: "Edge LLM Latency & Token Profiler",
    category: "AI & Systems",
    status: "Active Probe",
    date: "Late 2026",
    summary:
      "Benchmarking token-per-second generation speeds, time-to-first-token (TTFT), and memory pressure of quantized small language models running locally across consumer silicon.",
    tags: ["Python", "Transformers", "Quantization", "Benchmarking"],
    link: "https://github.com/uiaryanyadav1109-dev",
    metric: "4-bit quantized • < 35ms TTFT",
  },
  {
    id: "esp32-sensor-mesh",
    title: "ESP32 Sensor Telemetry Hub",
    category: "Hardware & IoT",
    status: "Bench Prototype",
    date: "Mid 2026",
    summary:
      "Microcontroller telemetry prototype streaming ambient temperature, humidity, and analog sensor metrics over lightweight WebSocket connections to a local dashboard.",
    tags: ["ESP32", "C++", "WebSockets", "IoT", "Sensors"],
    link: "https://github.com/uiaryanyadav1109-dev",
    metric: "Sub-100ms packet rate",
  },
  {
    id: "rag-chunking-evaluator",
    title: "Semantic Chunking vs. Fixed Window RAG",
    category: "Generative AI",
    status: "Research Note",
    date: "Oct 2026",
    summary:
      "Comparing retrieval recall across recursive text chunking and semantic sentence-window splitters on dense technical documentation and government policy deeds.",
    tags: ["RAG", "Embeddings", "Cosine Similarity", "Python"],
    link: "https://github.com/uiaryanyadav1109-dev",
    metric: "+18% precision on legal texts",
  },
  {
    id: "async-task-pipeline",
    title: "FastAPI Async Event Bus & Worker",
    category: "Backend Architecture",
    status: "Completed Prototype",
    date: "2026",
    summary:
      "Testing asynchronous concurrency, worker backpressure, and graceful degradation during simulated traffic spikes in microservice request pipelines.",
    tags: ["FastAPI", "Asyncio", "Python", "System Design"],
    link: "https://github.com/uiaryanyadav1109-dev",
    metric: "Non-blocking event loop",
  },
];
