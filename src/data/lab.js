export const labExperiments = [
  {
    id: "edge-llm-bench",
    title: "Local Quantized LLM Latency Profiler",
    category: "AI & Systems",
    status: "Exploratory Benchmark",
    date: "2026",
    question:
      "How do 4-bit quantized small language models behave on local consumer hardware in terms of memory footprint and token generation?",
    implemented:
      "Python profiling script using Transformers to log time-to-first-token, tokens/sec, and peak RAM across repeated local prompts.",
    tags: ["Python", "Transformers", "Quantization", "Profiling"],
    link: null,
  },
  {
    id: "esp32-sensor-mesh",
    title: "ESP32 Sensor Telemetry Hub",
    category: "Hardware & IoT",
    status: "Bench Prototype",
    date: "2026",
    question:
      "How can microcontroller sensor readings be streamed reliably to a local browser dashboard without heavy broker setup?",
    implemented:
      "Embedded C++ firmware on ESP32 reading ambient temperature, humidity, and analog inputs and pushing JSON payloads over WebSockets.",
    tags: ["ESP32", "Embedded C++", "WebSockets", "IoT"],
    link: null,
  },
  {
    id: "rag-chunking-evaluator",
    title: "Semantic Chunking vs. Fixed-Window RAG",
    category: "Generative AI",
    status: "Active Experiment",
    date: "Oct 2026",
    question:
      "Does sentence-boundary semantic chunking preserve context better than fixed-size token windows on dense legal and technical documents?",
    implemented:
      "Python embedding comparison pipeline testing cosine similarity retrieval across recursive fixed splits and semantic sentence windows.",
    tags: ["RAG", "Embeddings", "Cosine Similarity", "Python"],
    link: "https://github.com/uiaryanyadav1109-dev/NLAMS-1",
    linkLabel: "Related: NLAMS-1 Repo",
  },
  {
    id: "async-task-pipeline",
    title: "FastAPI Async Event Bus & Worker",
    category: "Backend Architecture",
    status: "Prototype",
    date: "2026",
    question:
      "How do asyncio worker queues handle burst request backpressure without blocking telemetry ingestion endpoints?",
    implemented:
      "Non-blocking FastAPI ingestion prototype with bounded asyncio queues and graceful backpressure handling.",
    tags: ["FastAPI", "Asyncio", "Python", "System Design"],
    link: null,
  },
];
