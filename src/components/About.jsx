import { GraduationCap, MapPin } from "lucide-react";
import SectionBackground from "./SectionBackground";
import SplitRevealText from "./SplitRevealText";

const technicalInterests = [
  "Artificial Intelligence & Machine Learning",
  "Generative AI and LLMs",
  "Full-Stack Development",
  "Backend Architecture",
  "Cybersecurity",
  "Hardware & IoT",
];

function About() {
  return (
    <section id="about" className="section about-editorial-section">
      <SectionBackground variant="about" />
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">02</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">ABOUT</span>
          </div>

          <h2 className="editorial-title">
            <SplitRevealText text="About Me." highlight="Me" />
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
                B.Tech CST — JIS College of Engineering, Kalyani (2025–Present · CGPA: 8.1/10)
              </span>
              <span>
                <MapPin size={14} className="meta-inline-icon" />
                Kolkata, India
              </span>
            </div>
          </div>

          {/* RIGHT: EDUCATION & FOCUS */}
          <div className="about-passions-col">
            <div className="passions-card">
              <div className="passions-header">
                <span className="passions-tag">EDUCATION &amp; APPROACH</span>
                <p className="passions-intro">
                  B.Tech in Computer Science &amp; Technology at JIS College of Engineering, Kalyani
                  (CGPA: 8.1/10). I learn actively by building practical software, shipping
                  full-stack tools, and collaborating in hackathons.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
