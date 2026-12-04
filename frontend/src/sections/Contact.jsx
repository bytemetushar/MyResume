import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  GithubIcon,
  LeetcodeIcon,
  LinkedinIcon,
} from "../components/SocialIcons";
import { profile } from "../data/profile";
import { submitContactMessage } from "../services/api";

const initialForm = {
  name: "",
  email: "",
  topic: "Full-Stack Role / Internship",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains directly usable.
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (feedback) setFeedback(null);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio] ${form.topic} — from ${form.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const result = await submitContactMessage(form);
      setFeedback({
        type: "success",
        text:
          result?.message ||
          "Thanks for reaching out — your message has been received.",
      });
      setForm(initialForm);
    } catch (error) {
      const apiMessage = error?.response?.data?.message;
      setFeedback({
        type: "error",
        text:
          apiMessage ||
          "Could not reach the API server right now. You can send this directly via your email client below.",
        showMailto: !apiMessage,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section page-section">
      <div className="container-main contact-layout">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="section-label">GET IN TOUCH</div>

          <h1 className="editorial-heading">
            Let&apos;s build
            <br />
            something{" "}
            <span className="hero-italic accent-text">great.</span>
          </h1>

          <p className="contact-intro" style={{ marginTop: "16px" }}>
            Open to Full-Stack / MERN engineering roles, internships,
            freelance product builds, and hackathon collaborations.
          </p>

          <div className="contact-meta-list">
            <div>
              <Mail size={15} />
              <span>{profile.email}</span>
            </div>
            <div>
              <Phone size={15} />
              <span>{profile.phone}</span>
            </div>
            <div>
              <MapPin size={15} />
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="primary-button">
              EMAIL ME <ArrowUpRight size={16} />
            </a>

            <button
              type="button"
              className="outline-button"
              onClick={handleCopyEmail}
            >
              {copied ? (
                <>
                  COPIED EMAIL <Check size={15} />
                </>
              ) : (
                <>
                  COPY EMAIL <Copy size={15} />
                </>
              )}
            </button>
          </div>

          <div className="social-links">
            <a href={profile.socials.github} target="_blank" rel="noreferrer">
              <GithubIcon size={17} /> GitHub
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
              <LinkedinIcon size={17} /> LinkedIn
            </a>
            <a href={profile.socials.leetcode} target="_blank" rel="noreferrer">
              <LeetcodeIcon size={17} /> LeetCode
            </a>
            <a href={`mailto:${profile.email}`}>
              <Mail size={17} /> Email
            </a>
          </div>
        </motion.div>

        <motion.div
          className="contact-form-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <h3>Send a message</h3>
          <p className="contact-form-subtitle">
            Share a brief about your project, role, or timeline.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">NAME</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">EMAIL</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@domain.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-topic">TOPIC</label>
              <select
                id="contact-topic"
                name="topic"
                value={form.topic}
                onChange={handleChange}
              >
                <option value="Full-Stack Role / Internship">
                  Full-Stack Role / Internship
                </option>
                <option value="MERN / Product Build">
                  MERN / Product Build
                </option>
                <option value="AI Integration / Prototype">
                  AI Integration / Prototype
                </option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                maxLength={2000}
                placeholder="Tell me what you're building or hiring for..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            {feedback && (
              <div className={`form-feedback ${feedback.type}`} role="status">
                <div>{feedback.text}</div>
                {feedback.showMailto && (
                  <a href={buildMailtoHref()} className="form-fallback-link">
                    OPEN IN EMAIL CLIENT <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              className="primary-button"
              disabled={submitting}
              style={{ alignSelf: "flex-start" }}
            >
              {submitting ? "SENDING..." : "SEND MESSAGE"}
              <Send size={15} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
