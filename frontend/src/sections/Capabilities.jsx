import { motion } from "motion/react";
import { Code2, Database, Layers, Wrench } from "lucide-react";
import { profile } from "../data/profile";

const icons = [Code2, Layers, Database, Wrench];

const descriptions = [
  "Core problem-solving languages backing 500+ DSA solutions on LeetCode and structured software engineering.",
  "Responsive, component-driven interfaces with modern styling and mobile fundamentals.",
  "RESTful server architectures, authentication, payment flows, and relational/document databases.",
  "Version control, collaborative workflows, team leadership, and project execution.",
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="capabilities-section page-section">
      <div className="container-main">
        <div className="capabilities-heading">
          <div>
            <div className="section-label">TECHNICAL SKILLS</div>
            <h1 className="editorial-heading">
              How I <span className="hero-italic accent-text">build.</span>
            </h1>
          </div>

          <p>
            Full-stack MERN engineering paired with strong Data Structures &amp;
            Algorithms and collaborative leadership.
          </p>
        </div>

        <div className="capabilities-grid skills-grid-4">
          {profile.technicalSkills.map((group, index) => {
            const Icon = icons[index] || Layers;
            return (
              <motion.article
                key={group.category}
                className="capability-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div>
                  <div className="capability-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{group.category}</h3>
                  <p>{descriptions[index]}</p>
                </div>

                <div className="capability-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
