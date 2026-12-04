import { Component, lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import ResumeModal from "../components/ResumeModal";
import { profile } from "../data/profile";

const HeroScene = lazy(() => import("../components/HeroScene"));

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }

    return this.props.children;
  }
}

const introVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="home" className="hero-section grid-background">
      <div className="hero-glow" aria-hidden="true" />

      <div className="container-main">
        <div className="hero-layout">
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={introVariants}
          >
            <div className="section-label">
              FULL-STACK DEVELOPER / SAMBHAL, INDIA
            </div>

            <h1 className="editorial-heading hero-title">
              I build digital
              <br />
              products with
              <br />
              <span className="hero-italic accent-text">intelligence.</span>
            </h1>

            <p className="hero-description">
              I&apos;m {profile.name} — crafting scalable MERN applications,
              real-time platforms, and AI-integrated products backed by 500+
              LeetCode solutions.
            </p>

            <div className="hero-buttons">
              <Link to="/about" className="primary-button">
                EXPLORE ME
                <ArrowRight size={16} />
              </Link>

              <Link to="/work" className="outline-button">
                SELECTED WORK
                <ArrowUpRight size={16} />
              </Link>

              <button
                type="button"
                className="outline-button"
                onClick={() => setResumeOpen(true)}
              >
                VIEW RESUME
                <FileText size={16} />
              </button>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-orbit" aria-hidden="true" />

            <SceneErrorBoundary>
              <Suspense
                fallback={
                  <div className="hero-fallback">
                    Loading 3D experience...
                  </div>
                }
              >
                <HeroScene />
              </Suspense>
            </SceneErrorBoundary>

            <motion.div
              className="hero-code-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
            >
              <div className="terminal-header">
                <span className="terminal-dot red" />
                <span className="terminal-dot yellow" />
                <span className="terminal-dot green" />
                <span>developer@tushar: ~</span>
                <span className="terminal-badge">ONLINE</span>
              </div>

              <div className="terminal-content">
                <p>
                  <span className="code-lime">const</span> builder = {"{"}
                </p>
                <p className="code-indent">
                  stack: <span className="code-muted">["MERN", "Java", "AI"]</span>,
                </p>
                <p className="code-indent">
                  leetcode: <span className="code-muted">"500+ solved"</span>,
                </p>
                <p className="code-indent">
                  shipping: <span className="code-lime">true</span>
                </p>
                <p>
                  {"};"}
                  <span className="terminal-cursor" />
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="hero-stats">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
