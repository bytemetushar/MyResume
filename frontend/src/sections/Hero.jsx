import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import ResumeModal from "../components/ResumeModal";
import { profile } from "../data/profile";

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
              FULL-STACK DEVELOPER / MORADABAD, INDIA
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
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-portrait-glow" aria-hidden="true" />

            <img
              src="/Tushar-cutout.png"
              alt={profile.name}
              className="hero-portrait-img"
            />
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
