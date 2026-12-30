import { useEffect, useRef, useState } from "react";
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  MapPin,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { PROFILE_LINKS } from "../data/navigation";
import { submitContactForm } from "../services/contact";
import SplitRevealText from "./SplitRevealText";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    botcheck: "",
  });

  const [feedback, setFeedback] = useState({ type: null, message: "" });
  const [sending, setSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef(null);

  const directEmail = PROFILE_LINKS.email;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    let copied = false;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(directEmail);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied && typeof document !== "undefined") {
      try {
        const el = document.createElement("textarea");
        el.value = directEmail;
        el.setAttribute("readonly", "");
        el.style.position = "absolute";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        copied = document.execCommand("copy");
        document.body.removeChild(el);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2400);
    } else {
      setFeedback({
        type: "error",
        message: `Clipboard access was blocked. You can email ${directEmail} directly.`,
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (feedback.type === "error") {
      setFeedback({ type: null, message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setFeedback({ type: null, message: "" });

    try {
      const result = await submitContactForm(formData);
      setFeedback({
        type: "success",
        message: result.message || "Thank you! Your message has been sent.",
      });
      setFormData({
        name: "",
        email: "",
        message: "",
        botcheck: "",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Something went wrong. Please reach out via email directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section contact-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">10</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">LET'S CONNECT</span>
          </div>

          <h2 className="editorial-title">
            <SplitRevealText text="Have an interesting problem to solve?" highlight="problem" />
          </h2>

          <p className="editorial-lead">
            Whether you want to discuss potential internship opportunities, collaborate on
            a hackathon project, exchange technical ideas, or just talk systems and AI, my
            inbox is always open.
          </p>
        </div>

        {/* TWO-COLUMN CONTACT GRID */}
        <div className="contact-editorial-grid">
          {/* LEFT: DIRECT INFO & SOCIALS */}
          <div className="contact-direct-panel">
            <div className="direct-email-card">
              <span className="direct-label">DIRECT EMAIL INBOX</span>
              <a
                href={`mailto:${directEmail}`}
                className="direct-email-address"
                title="Send email"
              >
                {directEmail}
              </a>

              <div className="direct-email-actions">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-outline btn-sm"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? "Copied to clipboard!" : "Copy Email"}</span>
                </button>

                <a
                  href={`mailto:${directEmail}`}
                  className="btn btn-lime btn-sm"
                >
                  <Mail size={14} />
                  <span>Open Mail App</span>
                </a>
              </div>
            </div>

            {/* LOCATION & AVAILABILITY */}
            <div className="contact-specs-card">
              <div className="spec-row">
                <span className="spec-label">LOCATION:</span>
                <span className="spec-value">
                  <MapPin size={13} className="inline-icon" /> Kolkata, West Bengal, India
                </span>
              </div>

              <div className="spec-row">
                <span className="spec-label">STATUS:</span>
                <span className="spec-value accent-lime">
                  Open to Software Engineering &amp; AI Internships
                </span>
              </div>

              <div className="spec-row">
                <span className="spec-label">RESPONSE TIME:</span>
                <span className="spec-value">Usually within 24 hours</span>
              </div>
            </div>

            {/* SOCIAL REACH */}
            <div className="contact-social-links-grid">
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-reach-card"
              >
                <div className="reach-icon-wrap">
                  <FaGithub size={20} />
                </div>
                <div>
                  <div className="reach-title">GitHub</div>
                  <div className="reach-handle">@uiaryanyadav1109-dev</div>
                </div>
                <ArrowUpRight size={15} className="reach-arrow" />
              </a>

              <a
                href={PROFILE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-reach-card"
              >
                <div className="reach-icon-wrap">
                  <FaLinkedin size={20} />
                </div>
                <div>
                  <div className="reach-title">LinkedIn</div>
                  <div className="reach-handle">Aryan Yadav</div>
                </div>
                <ArrowUpRight size={15} className="reach-arrow" />
              </a>

              <a
                href={PROFILE_LINKS.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="social-reach-card"
              >
                <div className="reach-icon-wrap">
                  <SiLeetcode size={19} />
                </div>
                <div>
                  <div className="reach-title">LeetCode</div>
                  <div className="reach-handle">@aryanyadav_11</div>
                </div>
                <ArrowUpRight size={15} className="reach-arrow" />
              </a>
            </div>
          </div>

          {/* RIGHT: WORKING CONTACT FORM */}
          <div className="contact-form-panel">
            <form onSubmit={handleSubmit} className="editorial-form" noValidate>
              <div className="form-header">
                <h3>Send a Message</h3>
                <p>Send a message directly or email {directEmail}.</p>
              </div>

              {/* FEEDBACK ALERT */}
              {feedback.type && (
                <div
                  className={`form-feedback-alert ${
                    feedback.type === "success" ? "alert-success" : "alert-error"
                  }`}
                  role="alert"
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <AlertCircle size={16} />
                  )}
                  <span>
                    {feedback.message}
                    {feedback.type === "error" && (
                      <>
                        {" "}
                        <a
                          href={`mailto:${directEmail}`}
                          style={{ textDecoration: "underline", color: "inherit" }}
                        >
                          Open Mail App
                        </a>
                      </>
                    )}
                  </span>
                </div>
              )}

              {/* HONEYPOT SPAM TRAP */}
              <input
                type="text"
                name="botcheck"
                value={formData.botcheck}
                onChange={handleChange}
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="form-group">
                <label htmlFor="contact-name">
                  YOUR NAME <span className="required-star">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Alex Chen"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={sending}
                  className="editorial-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">
                  YOUR EMAIL <span className="required-star">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="e.g. alex@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={sending}
                  className="editorial-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  YOUR MESSAGE <span className="required-star">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about the problem, project, or role you'd like to discuss..."
                  value={formData.message}
                  onChange={handleChange}
                  disabled={sending}
                  className="editorial-textarea"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="btn btn-lime btn-submit"
              >
                {sending ? (
                  <span>Transmitting...</span>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
