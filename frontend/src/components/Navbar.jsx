import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ThemeToggle from "./ThemeToggle";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

const links = [
  { num: "01", label: "HOME", to: "/" },
  { num: "02", label: "ABOUT", to: "/about" },
  { num: "03", label: "STACK", to: "/stack" },
  { num: "04", label: "WORK", to: "/work" },
  { num: "05", label: "EXPERIENCE", to: "/experience" },
  { num: "06", label: "CONTACT", to: "/contact" },
];

const drawerVariants = {
  closed: {
    opacity: 0,
    y: -16,
    scale: 0.98,
    transition: {
      duration: 0.22,
      ease: [0.4, 0, 1, 1],
    },
  },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 320,
      damping: 30,
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  closed: { opacity: 0, x: -14 },
  open: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 360, damping: 28 },
  },
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960 && menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container-main navbar-inner">
          <Link
            to="/"
            className="brand"
            aria-label="Home"
            onClick={() => setMenuOpen(false)}
          >
            TV<span>.</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={isActive ? "active" : ""}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="desktop-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="desktop-nav-label">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="nav-actions">
            <Link to="/contact" className="availability">
              <span />
              AVAILABLE FOR OPPORTUNITIES
            </Link>

            <ThemeToggle />

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              className={`mobile-menu-button ${menuOpen ? "open" : ""}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <span className="hamburger-box" aria-hidden="true">
                <motion.span
                  className="hamburger-line"
                  animate={
                    menuOpen
                      ? { rotate: 45, y: 4 }
                      : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.span
                  className="hamburger-line short"
                  animate={
                    menuOpen
                      ? { opacity: 0, scaleX: 0 }
                      : { opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.16 }}
                />
                <motion.span
                  className="hamburger-line"
                  animate={
                    menuOpen
                      ? { rotate: -45, y: -4 }
                      : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </motion.button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              id="mobile-navigation-drawer"
              className="mobile-drawer"
              aria-label="Mobile navigation"
              variants={drawerVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mobile-drawer-top">
                <span className="availability mobile-availability">
                  <span />
                  AVAILABLE FOR OPPORTUNITIES
                </span>
                <span className="mobile-drawer-hint">EXPLORE PAGES</span>
              </div>

              <div className="mobile-links-list">
                {links.map((link) => {
                  const isActive = location.pathname === link.to;
                  return (
                    <motion.div key={link.to} variants={itemVariants}>
                      <Link
                        to={link.to}
                        className={`mobile-link-row ${isActive ? "active" : ""}`}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="mobile-link-left">
                          <span className="mobile-link-num">{link.num}</span>
                          <span className="mobile-link-text">{link.label}</span>
                        </span>

                        <span className="mobile-link-icon">
                          {isActive && <span className="mobile-active-dot" />}
                          <ArrowUpRight size={17} />
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div className="mobile-drawer-footer" variants={itemVariants}>
                <div className="mobile-social-row">
                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <GithubIcon size={16} />
                  </a>
                  <a
                    href="https://linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon size={16} />
                  </a>
                  <a href="mailto:your-email@example.com" aria-label="Email">
                    <Mail size={16} />
                  </a>
                </div>

                <Link
                  to="/contact"
                  className="primary-button"
                  onClick={() => setMenuOpen(false)}
                >
                  LET&apos;S TALK
                  <ArrowUpRight size={15} />
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
