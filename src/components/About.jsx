import { GraduationCap, MapPin } from "lucide-react";

const technicalInterests = [
  "Software engineering & full-stack development",
  "AI/ML & applied LLM workflows",
  "Infrastructure monitoring & systems",
  "Hardware & ESP32 / IoT experiments",
  "Hackathons & practical problem-solving",
];

const personalInterests = [
  {
    title: "Music & Instruments",
    note: "Listening to music and playing instruments to unwind.",
  },
  {
    title: "Sketching",
    note: "Freehand drawing and visual sketches on paper.",
  },
  {
    title: "Reading & Writing",
    note: "Books, essays, and writing down ideas away from a screen.",
  },
  {
    title: "Travelling",
    note: "Getting outdoors, exploring new places, and stepping away from the desk.",
  },
];

function About() {
  return (
    <section id="about" className="section about-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">05</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">ABOUT</span>
          </div>

          <h2 className="editorial-title">
            About <span className="highlight-text">Me</span>.
          </h2>
        </div>

        {/* TWO-COLUMN EDITORIAL LAYOUT */}
        <div className="about-editorial-grid">
          {/* LEFT: NATURAL PERSONAL BIO & TECHNICAL INTERESTS */}
          <div className="about-story-col">
            <p className="story-paragraph lead-p">
              I am <strong>Aryan Yadav</strong>, a Computer Science &amp; Technology
              undergraduate who enjoys building software, experimenting with AI,
              and understanding how systems work.
            </p>

            <p className="story-paragraph">
              Most of my learning happens by building practical tools and
              participating in hackathons—from writing a host telemetry collector
              in GreenOps and full-stack workflows in CampusFixIt to deploying
              MedicalAI and competing in the Smart India Hackathon.
            </p>

            <div className="about-interests-block">
              <span className="about-block-label">TECHNICAL INTERESTS</span>
              <ul className="about-interests-list">
                {technicalInterests.map((item) => (
                  <li key={item}>
                    <span className="interest-bullet" aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-quick-meta">
              <span>
                <GraduationCap size={14} className="meta-inline-icon" />
                B.Tech CST — JIS College of Engineering (2023 — Present)
              </span>
              <span>
                <MapPin size={14} className="meta-inline-icon" />
                Kolkata, India
              </span>
            </div>
          </div>

          {/* RIGHT: OUTSIDE TECHNOLOGY */}
          <div className="about-passions-col">
            <div className="passions-card">
              <div className="passions-header">
                <span className="passions-tag">OUTSIDE TECHNOLOGY</span>
                <p className="passions-intro">
                  Outside tech, I enjoy music, playing musical instruments,
                  sketching, reading, writing, and travelling.
                </p>
              </div>

              <div className="passions-list">
                {personalInterests.map((item) => (
                  <div key={item.title} className="passion-entry">
                    <h3 className="passion-heading">{item.title}</h3>
                    <p className="passion-desc">{item.note}</p>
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
