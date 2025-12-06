import { useEffect, useState } from "react";
import { Routes, Route, NavLink, useLocation } from "react-router-dom";
import Home from "./Home.jsx";
import Research from "./Research.jsx";

function App() {
  const year = new Date().getFullYear();
  const location = useLocation();

  // Welcome popup
  const [showWelcome, setShowWelcome] = useState(false);

  // ✅ Show popup only once per browser tab, hide after 2 seconds
  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("pk_welcome_seen_session");

    if (!alreadySeen) {
      setShowWelcome(true);

      const timer = setTimeout(() => {
        setShowWelcome(false);
        sessionStorage.setItem("pk_welcome_seen_session", "yes");
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  const closeWelcome = () => {
    setShowWelcome(false);
    sessionStorage.setItem("pk_welcome_seen_session", "yes");
  };

  // ✅ Scroll reveal animation – re-run when route changes
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));

    // fallback
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("in-view"));
    }

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <>
      {/* NAVBAR */}
      <header>
        <div className="nav">
          <div className="nav-left">
            <div className="logo-mark">
              <span>PK</span>
            </div>
            <div className="nav-title">
              <div className="nav-title-main">Preeti Kundu</div>
              <div className="nav-title-sub">Assistant Professor · ECE</div>
            </div>
          </div>

          <nav className="nav-links">
            {/* ✅ These now always go back to home sections */}
            <a href="/#about">About</a>
            <a href="/#experience">Experience</a>
            <a href="/#research">Research</a>
            <a href="/#teaching">Teaching</a>
            <a href="/#contact">Contact</a>

            <NavLink
              to="/research"
              className={({ isActive }) =>
                "nav-pill-link" + (isActive ? " nav-pill-link-active" : "")
              }
            >
              Publications
            </NavLink>
          </nav>

          <div className="nav-badge">
            <div className="nav-badge-dot"></div>
            Ph.D. Scholar · NIT Jamshedpur
          </div>
        </div>
      </header>

      {/* ✅ WELCOME POPUP – center, only first time, auto-hide */}
      {showWelcome && (
        <div className="welcome-overlay">
          <div className="welcome-modal">
            <button
              className="welcome-close"
              type="button"
              onClick={closeWelcome}
            >
              ×
            </button>
            <h2 className="welcome-title">Welcome</h2>
            <p className="welcome-text">
              This portfolio showcases the academic journey, teaching experience
              and research work of <strong>Ms. Preeti Kundu</strong> – Assistant
              Professor in ECE at Maryland Institute of Technology &amp;
              Management, Galudih, and Ph.D. Scholar in Electronics &amp;
              Communication Engineering at NIT Jamshedpur.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={closeWelcome}
            >
              Enter Portfolio
              <span className="btn-icon">➜</span>
            </button>
          </div>
        </div>
      )}

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/research" element={<Research />} />
      </Routes>

      {/* FLOATING CONTACT BUTTON */}
      <a href="/#contact" className="floating-contact">
        Contact&nbsp;Preeti
      </a>

      <footer>
        © <span>{year}</span> Preeti Kundu · Assistant Professor, ECE · Maryland
        Institute of Technology &amp; Management, Galudih · All rights
        reserved.
      </footer>
    </>
  );
}

export default App;



