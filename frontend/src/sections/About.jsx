import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight, Download, GraduationCap } from "lucide-react";
import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="about-section page-section">
      <div className="container-main">
        <div className="about-layout">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="section-label">A LITTLE ABOUT ME</div>
            <h1 className="editorial-heading">
              Engineering ideas
              <br />
              into <span className="hero-italic accent-text">reality.</span>
            </h1>

            <div className="education-block">
              <div className="education-heading">
                <GraduationCap size={16} />
                <span>EDUCATION</span>
              </div>

              <div className="education-list">
                {profile.education.map((edu) => (
                  <div key={edu.degree} className="education-item">
                    <span className="education-period">{edu.period}</span>
                    <div>
                      <strong>{edu.degree}</strong>
                      <p>{edu.institution}</p>
                      <span className="education-score">{edu.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <p>{profile.summary}</p>
            <p>{profile.communitySummary}</p>

            <div className="about-highlights">
              {profile.highlights.map((item) => (
                <div key={item.label} className="highlight-card">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <Link to="/work" className="primary-button">
                VIEW 20+ PROJECTS <ArrowUpRight size={16} />
              </Link>
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="outline-button"
              >
                DOWNLOAD RESUME <Download size={15} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
