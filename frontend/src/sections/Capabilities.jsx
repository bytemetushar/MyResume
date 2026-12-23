import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  Layers,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";

const stackLayers = [
  {
    id: "languages",
    num: "01",
    label: "Languages & DSA",
    headline: "Algorithmic foundation.",
    coreBadge: "500+ LEETCODE",
    coreSub: "10 Badges · Problem Solving",
    icon: Code2,
    description:
      "Strong Data Structures & Algorithms foundation backing fast debugging, clean complexity trade-offs, and resilient full-stack logic.",
    skills: [
      {
        name: "Java",
        level: "Core",
        note: "Primary language for DSA, OOP design, and 500+ LeetCode problems.",
      },
      {
        name: "C",
        level: "Core",
        note: "Strong memory, pointer, and foundational algorithmic fundamentals.",
      },
      {
        name: "TypeScript",
        level: "Basic",
        note: "Typed component props and structured full-stack data contracts.",
      },
      {
        name: "JavaScript",
        level: "Core",
        note: "Async/await, REST integrations, and end-to-end MERN engineering.",
      },
    ],
  },
  {
    id: "frontend",
    num: "02",
    label: "Frontend Craft",
    headline: "Interfaces with motion.",
    coreBadge: "REACT + UI",
    coreSub: "Responsive · Kinetic",
    icon: Layers,
    description:
      "Component-driven interfaces with fluid Motion transitions, responsive Tailwind layouts, and clean user flows across devices.",
    skills: [
      {
        name: "React.js",
        level: "Core",
        note: "SPAs, hooks, dashboards, and real-time UIs across LMS, Chat & YouTube Clone.",
      },
      {
        name: "Tailwind CSS",
        level: "Core",
        note: "Rapid, consistent design tokens and responsive utility styling.",
      },
      {
        name: "HTML & CSS",
        level: "Core",
        note: "Semantic markup, CSS Grid/Flexbox, masks, and smooth keyframe polish.",
      },
      {
        name: "React Native",
        level: "Basic",
        note: "Cross-platform mobile UI fundamentals and component reuse.",
      },
    ],
  },
  {
    id: "backend",
    num: "03",
    label: "Backend & Data",
    headline: "Scalable MERN engines.",
    coreBadge: "NODE + MONGO",
    coreSub: "APIs · Auth · Payments",
    icon: Database,
    description:
      "Server architectures handling JWT authentication, payment gateway verification, real-time messaging, and AI service integration.",
    skills: [
      {
        name: "Node.js",
        level: "Core",
        note: "Event-driven APIs, rate-limiting, validation, and real-time workflows.",
      },
      {
        name: "Express.js",
        level: "Core",
        note: "Modular controllers, middleware pipelines, and secure REST endpoints.",
      },
      {
        name: "MongoDB",
        level: "Core",
        note: "Schema modeling with Mongoose for users, courses, chats, and bookings.",
      },
      {
        name: "PostgreSQL",
        level: "Basic",
        note: "Relational SQL modeling, joins, and structured query fundamentals.",
      },
    ],
  },
  {
    id: "workflow",
    num: "04",
    label: "Workflow & Leadership",
    headline: "Shipping with teams.",
    coreBadge: "CSSS + GIT",
    coreSub: "8 Hackathons · Team Lead",
    icon: Wrench,
    description:
      "Built for fast hackathon execution and production collaboration—combining Git workflows with student society and project leadership.",
    skills: [
      {
        name: "Git & GitHub",
        level: "Core",
        note: "Branching workflows, PR collaboration, and clean commit history.",
      },
      {
        name: "Project Management",
        level: "Core",
        note: "Scoping 20+ builds from ideation to deployment under tight timelines.",
      },
      {
        name: "Leadership & Teamwork",
        level: "Core",
        note: "CSSS member organizing technical events, workshops, and team sprints.",
      },
      {
        name: "Critical Thinking",
        level: "Core",
        note: "Driving podium finishes across Ideathon, Startathon, and HI-TECH 2025.",
      },
    ],
  },
];

const marqueeItems = [
  "REACT.JS",
  "NODE.JS",
  "EXPRESS.JS",
  "MONGODB",
  "TAILWIND CSS",
  "JAVA",
  "C",
  "TYPESCRIPT",
  "POSTGRESQL",
  "REACT NATIVE",
  "GIT & GITHUB",
  "500+ LEETCODE",
  "AI INTEGRATION",
];

export default function Capabilities() {
  const [activeLayerId, setActiveLayerId] = useState(stackLayers[0].id);
  const [selectedSkillIndex, setSelectedSkillIndex] = useState(0);

  const activeLayer =
    stackLayers.find((layer) => layer.id === activeLayerId) || stackLayers[0];
  const activeSkill =
    activeLayer.skills[selectedSkillIndex] || activeLayer.skills[0];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(0, { stiffness: 220, damping: 24 });
  const tiltY = useSpring(0, { stiffness: 220, damping: 24 });

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, var(--accent-soft), transparent 72%)`;

  const handleStageMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;
    tiltX.set(-ny * 4);
    tiltY.set(nx * 4);
  };

  const handleStageLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const handleSelectLayer = (id) => {
    setActiveLayerId(id);
    setSelectedSkillIndex(0);
  };

  return (
    <section id="capabilities" className="capabilities-section page-section">
      <div className="container-main">
        <div className="capabilities-heading">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="section-label">INTERACTIVE STACK MATRIX</div>
            <h1 className="editorial-heading">
              How I <span className="hero-italic accent-text">build.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            Explore each engineering layer—hover or select any technology to
            inspect how it powers my MERN, AI, and DSA builds.
          </motion.p>
        </div>

        <div className="stack-lab">
          {/* Left Rail: Animated Layer Tabs */}
          <div className="stack-rail" role="tablist" aria-label="Skill layers">
            {stackLayers.map((layer) => {
              const Icon = layer.icon;
              const isActive = layer.id === activeLayer.id;

              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`stack-tab ${isActive ? "active" : ""}`}
                  onClick={() => handleSelectLayer(layer.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stackActiveTab"
                      className="stack-tab-bg"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className="stack-tab-content">
                    <span className="stack-tab-left">
                      <span className="stack-tab-num">{layer.num}</span>
                      <span className="stack-tab-title">{layer.label}</span>
                    </span>

                    <span className="stack-tab-icon">
                      <Icon size={16} />
                    </span>
                  </span>
                </button>
              );
            })}

            <div className="stack-rail-footer">
              <div className="stack-mini-stat">
                <span>LEETCODE</span>
                <strong>500+ · 10 Badges</strong>
              </div>
              <div className="stack-mini-stat">
                <span>BUILDS</span>
                <strong>20+ Major Projects</strong>
              </div>
            </div>
          </div>

          {/* Right Stage: 3D Spotlight + Orbital Constellation */}
          <motion.div
            className="stack-stage-perspective"
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
          >
            <motion.div
              className="stack-stage"
              style={{ rotateX: tiltX, rotateY: tiltY }}
            >
              <motion.div
                className="stack-spotlight"
                style={{ background: spotlightBg }}
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLayer.id}
                  className="stack-stage-inner"
                  initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="stack-stage-top">
                    <div>
                      <span className="stack-layer-kicker">
                        LAYER {activeLayer.num} / {activeLayer.label.toUpperCase()}
                      </span>
                      <h2>{activeLayer.headline}</h2>
                      <p className="stack-layer-desc">
                        {activeLayer.description}
                      </p>
                    </div>

                    {/* Kinetic Orbital Node Ring */}
                    <div className="stack-orbit-box" aria-hidden="true">
                      <div className="stack-orbit-ring outer" />
                      <div className="stack-orbit-ring inner" />
                      <motion.div
                        className="stack-orbit-core"
                        animate={{ scale: [1, 1.04, 1] }}
                        transition={{
                          duration: 3.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Cpu size={18} />
                        <strong>{activeLayer.coreBadge}</strong>
                        <span>{activeLayer.coreSub}</span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Interactive Skill Nodes */}
                  <div className="stack-nodes-grid">
                    {activeLayer.skills.map((skill, idx) => {
                      const isSelected = idx === selectedSkillIndex;
                      return (
                        <motion.button
                          key={skill.name}
                          type="button"
                          className={`stack-node ${isSelected ? "selected" : ""}`}
                          onClick={() => setSelectedSkillIndex(idx)}
                          onMouseEnter={() => setSelectedSkillIndex(idx)}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.26, delay: idx * 0.05 }}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="stack-node-head">
                            <strong>{skill.name}</strong>
                            <span
                              className={`stack-level ${
                                skill.level === "Basic" ? "basic" : "core"
                              }`}
                            >
                              {skill.level.toUpperCase()}
                            </span>
                          </div>
                          <div className="stack-node-bar">
                            <motion.div
                              className="stack-node-fill"
                              initial={{ width: 0 }}
                              animate={{
                                width: skill.level === "Core" ? "92%" : "58%",
                              }}
                              transition={{
                                duration: 0.55,
                                delay: 0.08 + idx * 0.06,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Live Skill Inspector Strip */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSkill.name}
                      className="stack-inspector"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="stack-inspector-badge">
                        <Sparkles size={14} />
                        <span>{activeSkill.name.toUpperCase()}</span>
                      </div>
                      <p>{activeSkill.note}</p>
                      <Link to="/work" className="stack-inspector-cta">
                        SEE PROJECTS <ArrowUpRight size={14} />
                      </Link>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>

        {/* Continuous Kinetic Tech Marquee */}
        <div className="stack-marquee" aria-label="Technology ticker">
          <div className="stack-marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={`${item}-${idx}`} className="stack-marquee-item">
                <span className="stack-marquee-dot" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
