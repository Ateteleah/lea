import { Link } from "react-router-dom";
import { useState } from "react";
import "./SideNav.css";

const SideNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger */}
      <div
        className={`hamburger ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
        <span className="line"></span>
        <span className="line"></span>
        <span className="line"></span>
      </div>

      {/* Side Navigation */}
      <nav className={`sidenav ${isOpen ? "open" : ""}`}>
        <h2 className="logo">MyApp</h2>

        <Link to="/" onClick={() => setIsOpen(false)}>🏠 Home</Link>
        <Link to="/about" onClick={() => setIsOpen(false)}>ℹ️ About Us</Link>
        <Link to="/contact" onClick={() => setIsOpen(false)}>📞 Contact</Link>
        <Link to="/term" onClick={() => setIsOpen(false)}>📄 Terms</Link>
        <Link className="login" to="/login" onClick={() => setIsOpen(false)}>
          🔐 Login
        </Link>
      </nav>

      {/* Overlay */}
      {isOpen && <div className="overlay" onClick={() => setIsOpen(false)} />}
    </>
  );
};

export default SideNav;