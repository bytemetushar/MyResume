import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const pages = [
  { num: "01", label: "Home", to: "/" },
  { num: "02", label: "About", to: "/about" },
  { num: "03", label: "Stack", to: "/stack" },
  { num: "04", label: "Work", to: "/work" },
  { num: "05", label: "Experience", to: "/experience" },
  { num: "06", label: "Contact", to: "/contact" },
];

export default function PageDock() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const dockRef = useRef(null);

  const currentIndex = Math.max(
    0,
    pages.findIndex((page) => page.to === pathname)
  );
  const currentPage = pages[currentIndex];
  const prevPage = pages[(currentIndex - 1 + pages.length) % pages.length];
  const nextPage = pages[(currentIndex + 1) % pages.length];

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      if (dockRef.current && !dockRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <div className="page-dock-wrap" ref={dockRef}>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="page-dock-menu"
            aria-label="Page switcher"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="page-dock-menu-label">JUMP TO PAGE</div>
            {pages.map((page) => {
              const isActive = page.to === currentPage.to;
              return (
                <Link
                  key={page.to}
                  to={page.to}
                  className={`page-dock-item ${isActive ? "active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="page-dock-item-num">{page.num}</span>
                  <span className="page-dock-item-title">{page.label}</span>
                  {isActive && <span className="page-dock-item-dot" />}
                </Link>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>

      <div className="page-dock" role="navigation" aria-label="Page navigation">
        <Link
          to={prevPage.to}
          className="page-dock-arrow"
          aria-label={`Previous page: ${prevPage.label}`}
          title={`Previous: ${prevPage.label}`}
          onClick={() => setMenuOpen(false)}
        >
          <ArrowLeft size={15} />
        </Link>

        <button
          type="button"
          className="page-dock-current"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Open page selector"
        >
          <span className="page-dock-count">
            {currentPage.num}/0{pages.length}
          </span>
          <span className="page-dock-name">{currentPage.label}</span>
          <motion.span
            animate={{ rotate: menuOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            style={{ display: "inline-flex" }}
          >
            <ChevronUp size={14} />
          </motion.span>
        </button>

        <Link
          to={nextPage.to}
          className="page-dock-next"
          aria-label={`Next page: ${nextPage.label}`}
          onClick={() => setMenuOpen(false)}
        >
          <span>{nextPage.label.toUpperCase()}</span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
