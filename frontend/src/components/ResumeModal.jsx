import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, Download, ArrowUpRight, ExternalLink } from "lucide-react";
import { profile } from "../data/profile";

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Tushar Varshney Resume Summary"
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <div className="section-label">CURRICULUM VITAE</div>
                <h3>{profile.name}</h3>
                <p
                  style={{
                    margin: "6px 0 0",
                    color: "var(--muted)",
                    fontSize: "13px",
                  }}
                >
                  {profile.role} · {profile.location} · {profile.email}
                </p>
              </div>

              <button
                type="button"
                className="icon-button"
                onClick={onClose}
                aria-label="Close resume preview"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-grid">
              <div className="modal-box">
                <span>TECHNICAL SKILLS</span>
                <p>
                  Java, C, TypeScript (Basic), React.js, Tailwind CSS, Node.js,
                  Express.js, MongoDB, PostgreSQL (Basic), Git &amp; GitHub.
                </p>
              </div>

              <div className="modal-box">
                <span>EDUCATION (2023 – 2027)</span>
                <p>
                  B.Tech CSE — MIT Moradabad (AKTU). GPA: 8.12 (1st Yr), 7.95
                  (2nd Yr), 8.91 (3rd Yr).
                </p>
              </div>
            </div>

            <div className="modal-box" style={{ marginBottom: "20px" }}>
              <span>EXPERIENCE &amp; KEY ACHIEVEMENTS</span>
              <ul className="highlights-list">
                <li>
                  <strong>Ujjwait Technologies Private Limited:</strong>{" "}
                  Developer.
                </li>
                <li>
                  <strong>Vidyaloop:</strong> Web Developer Intern.
                </li>
                <li>
                  <strong>Hackathons (8 Participated):</strong> 1st in Ideathon
                  &amp; 3rd in Startathon (Bharat Shiksha Expo 2025, Noida), 2nd
                  in HI-TECH 2025, 2nd Runner-Up at Tula&apos;s National Level
                  Hackathon.
                </li>
                <li>
                  <strong>DSA &amp; Academics:</strong> 500+ LeetCode problems
                  solved (10 Badges) · Academic Excellence Award 2023 · CSSS
                  Member.
                </li>
              </ul>
            </div>

            <div className="case-actions" style={{ marginTop: 0 }}>
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="primary-button"
              >
                DOWNLOAD PDF
                <Download size={15} />
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="outline-button"
              >
                OPEN FULL PDF
                <ExternalLink size={15} />
              </a>

              <Link
                to="/contact"
                className="outline-button"
                onClick={onClose}
              >
                CONTACT ME
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
