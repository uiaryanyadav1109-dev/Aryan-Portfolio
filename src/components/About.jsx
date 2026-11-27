import { GraduationCap, BrainCircuit, Code2, Cpu, Compass, Sparkles } from "lucide-react";

const personalChapters = [
  {
    num: "01",
    tag: "SOUND & COMPOSITION",
    title: "Music & Instruments",
    desc: "Playing instruments, studying chord progressions, and exploring analog and synthwave textures. Music demands the same structural discipline as clean code — harmony, timing, and elimination of noise.",
  },
  {
    num: "02",
    tag: "VISUAL THINKING",
    title: "Drawing & Concepts",
    desc: "Freehand sketching and perspective study. Sketching by hand forces clear spatial visualization before writing a single CSS rule or system diagram.",
  },
  {
    num: "03",
    tag: "INQUIRY",
    title: "Reading & Writing",
    desc: "Digging through engineering whitepapers, systems architecture essays, and speculative literature. Writing forces clear articulation of complex technical trade-offs.",
  },
  {
    num: "04",
    tag: "ENDURANCE",
    title: "Trekking & Exploration",
    desc: "Long-distance trekking and navigating mountain trails. Spending days outside in rugged environments resets perspective and builds mental endurance for intense engineering sprints.",
  },
];

function About() {
  return (
    <section id="about" className="section about-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">03</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">BACKGROUND &amp; PHILOSOPHY</span>
          </div>

          <h2 className="editorial-title">
            About <span className="highlight-text">Aryan Yadav</span>.
          </h2>

          <p className="editorial-lead">
            An undergraduate computer science student exploring where computational
            reasoning meets tangible software.
          </p>
        </div>

        {/* TWO-COLUMN EDITORIAL STORY */}
        <div className="about-editorial-grid">
          {/* LEFT: ESSAY & PHILOSOPHY */}
          <div className="about-story-col">
            <div className="story-paragraph lead-p">
              I am currently pursuing my <strong>B.Tech in Computer Science &amp; Technology</strong> at
              JIS College of Engineering (Kolkata). Rather than confining myself to a single layer of the
              stack, I find the greatest satisfaction in understanding how disparate computational pieces
              interlock — from raw microcontroller telemetry and Linux daemons to browser rendering engines
              and generative AI reasoning.
            </div>

            <div className="story-paragraph">
              My engineering approach centers around building useful tools. Whether architecting a decentralized
              campus issue resolution platform (CampusFixIt), building a cloud resource monitoring agent (GreenOps), or
              shortlisting 11th nationwide in the Smart India Hackathon with cadastral GIS automation, I treat
              every challenge as an empirical laboratory to test assumptions against real-world constraints.
            </div>

            <div className="story-paragraph">
              I do not claim decades of legacy architecture experience; I am an energetic undergraduate builder
              who reads source code, learns relentlessly, respects clean modularity, and genuinely loves the
              craft of engineering software that people rely on.
            </div>

            {/* MINIMAL ANCHORS SPEC */}
            <div className="about-anchors-grid">
              <div className="anchor-item">
                <GraduationCap size={15} className="anchor-icon" />
                <div>
                  <strong>EDUCATION:</strong>
                  <span>B.Tech in CST (2023 — Present)</span>
                </div>
              </div>

              <div className="anchor-item">
                <BrainCircuit size={15} className="anchor-icon" />
                <div>
                  <strong>CORE FASCINATION:</strong>
                  <span>Reasoning Systems &amp; LLM Context</span>
                </div>
              </div>

              <div className="anchor-item">
                <Code2 size={15} className="anchor-icon" />
                <div>
                  <strong>DAILY STACK:</strong>
                  <span>FastAPI, React, Python, TypeScript</span>
                </div>
              </div>

              <div className="anchor-item">
                <Cpu size={15} className="anchor-icon" />
                <div>
                  <strong>TANGIBLE TECH:</strong>
                  <span>ESP32 Microcontrollers &amp; IoT</span>
                </div>
              </div>
            </div>

            {/* GENUINE CURRENTLY EXPLORING CARD */}
            <div className="currently-exploring-card">
              <div className="exploring-header">
                <Compass size={15} className="exploring-icon" />
                <span className="exploring-tag">CURRENTLY EXPLORING // ACTIVE LEARNING</span>
              </div>
              <ul className="exploring-list">
                <li>
                  <span className="exploring-bullet">•</span>
                  <span>
                    <strong>Agentic Tool-Calling Loops</strong> — Multi-step task decomposition and stateful graph agents using LangGraph &amp; FastAPI.
                  </span>
                </li>
                <li>
                  <span className="exploring-bullet">•</span>
                  <span>
                    <strong>Edge Model Inference</strong> — Testing quantified Llama 3.2 3B &amp; WebGPU ONNX runtimes for zero-cloud client processing.
                  </span>
                </li>
                <li>
                  <span className="exploring-bullet">•</span>
                  <span>
                    <strong>Low-Latency Audio Telemetry</strong> — WebSocket streaming and FFT audio spectral anomaly scoring for voice security.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT: BEYOND THE TERMINAL */}
          <div className="about-passions-col">
            <div className="passions-card">
              <div className="passions-header">
                <span className="passions-tag">DISCIPLINES • BEYOND THE KEYBOARD</span>
                <span className="passions-subline">Perspective gained away from the keyboard.</span>
              </div>

              <div className="passions-list">
                {personalChapters.map((ch) => (
                  <div key={ch.num} className="passion-entry">
                    <div className="passion-top">
                      <span className="passion-num">{ch.num}</span>
                      <span className="passion-tag-micro">{ch.tag}</span>
                    </div>
                    <h4 className="passion-heading">{ch.title}</h4>
                    <p className="passion-desc">{ch.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
