import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="experience-section page-section">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="section-label">EXPERIENCE &amp; ACHIEVEMENTS</div>
          <h1 className="editorial-heading">
            The journey <span className="hero-italic accent-text">so far.</span>
          </h1>
        </motion.div>

        <div className="timeline">
          {profile.experienceAndAchievements.map((item, index) => (
            <motion.div
              key={item.title}
              className="timeline-item"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <span className="timeline-year">{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="timeline-link"
                  >
                    VISIT EVENT APP <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
              <span className="timeline-badge">{item.badge}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
