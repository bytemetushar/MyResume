import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects } from "../data/projects";

const filterOptions = ["All", "AI & Systems", "Full Stack"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.filterKey === activeFilter);

  return (
    <section id="work" className="projects-section page-section">
      <div className="container-main">
        <div className="projects-heading">
          <div>
            <div className="section-label">PROJECTS / 20+ MAJOR BUILDS</div>
            <h1 className="editorial-heading">
              Selected <span className="hero-italic accent-text">work.</span>
            </h1>
          </div>

          <p>
            Featured MERN, real-time, and AI-powered applications from 20+
            major projects built.
          </p>
        </div>

        <div className="project-filters" role="tablist" aria-label="Filter projects">
          {filterOptions.map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={activeFilter === option}
              className={`filter-pill ${activeFilter === option ? "active" : ""}`}
              onClick={() => setActiveFilter(option)}
            >
              {option.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="case-study-list">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                className="case-study"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <div className="case-study-meta">
                  <span>PROJECT / {project.id}</span>
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>

                <div className="case-study-layout">
                  <div className={`case-image ${project.theme}`}>
                    <img
                      src={project.image}
                      alt={`${project.name} project preview`}
                      loading="lazy"
                    />
                    <span className="image-index">
                      {project.id} / 0{projects.length}
                    </span>
                  </div>

                  <div className="case-content">
                    <h3>{project.name}</h3>

                    <p className="case-description">{project.description}</p>

                    <div className="case-detail">
                      <span>THE CHALLENGE</span>
                      <p>{project.problem}</p>
                    </div>

                    <div className="case-detail">
                      <span>THE APPROACH</span>
                      <p>{project.solution}</p>
                    </div>

                    <div className="tech-tags">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <div className="case-actions">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="primary-button"
                        >
                          LIVE PROJECT
                          <ArrowUpRight size={16} />
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className={
                            project.demo ? "outline-button" : "primary-button"
                          }
                        >
                          SOURCE CODE
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <Link to="/contact" className="all-projects-link">
          HAVE A PROJECT IN MIND?
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
