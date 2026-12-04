import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-main footer-inner">
        <div className="footer-left">
          <Link to="/" className="brand">
            TV<span>.</span>
          </Link>
          <p>Designed &amp; engineered with intention.</p>
          <span>© {new Date().getFullYear()} Tushar Varshney</span>
        </div>
      </div>
    </footer>
  );
}
