import { useState, useEffect } from "react";

const navLinks = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "About Us",
    href: "#about",
    dropdown: [
      { label: "Vision & Mission", href: "#vision-mission" },
      { label: "Principal's Message", href: "#principals-message" },
      { label: "School Overview", href: "#school-overview" },
    ],
  },
  {
    label: "Academics",
    href: "#academics",
    dropdown: [
      { label: "Curriculum Overview", href: "#curriculum" },
      { label: "Classes Offered", href: "#classes" },
      { label: "Streams Offered", href: "#streams" },
      { label: "Academic Calendar", href: "#calendar" },
    ],
  },
  {
    label: "Admissions",
    href: "#admissions",
    dropdown: [
      { label: "Admission Overview", href: "#admission-overview" },
      { label: "Fee Structure", href: "#fee-structure" },
      { label: "Online Enquiry / Apply", href: "#apply" },
      { label: "FAQs", href: "#faqs" },
    ],
  },
  {
    label: "Activities",
    href: "#activities",
    dropdown: [
      { label: "Annual Function", href: "#annual-function" },
      { label: "Sports Day", href: "#sports-day" },
      { label: "Cultural Events", href: "#cultural-events" },
      { label: "Competitions", href: "#competitions" },
    ],
  },
  {
    label: "Infrastructure",
    href: "#infrastructure",
    dropdown: [
      { label: "Classrooms", href: "#classrooms" },
      { label: "Labs", href: "#labs" },
      { label: "Library", href: "#library" },
      { label: "Sports Facilities", href: "#sports-facilities" },
      { label: "Safety & Transport", href: "#safety-transport" },
    ],
  },
  {
    label: "Gallery",
    href: "#gallery",
  },
  {
    label: "Notices",
    href: "#notices",
    dropdown: [
      { label: "Latest Notices", href: "#latest-notices" },
      { label: "Holiday List", href: "#holiday-list" },
    ],
  },
  {
    label: "Contact Us",
    href: "#contact",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Nunito:wght@400;500;600;700;800&display=swap');

        :root {
          --navy: #1a2e6e;
          --royal: #2347c5;
          --sky: #38b6ff;
          --gold: #ffc107;
          --orange: #ff7043;
          --green: #00c853;
          --white: #ffffff;
          --light: #f0f6ff;
          --text-dark: #1a2236;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        .nvb-navbar {
          font-family: 'Nunito', sans-serif;
          position: sticky;
          top: 0;
          z-index: 1000;
          transition: all 0.3s ease;
        }

        /* ── Top strip ── */
        .top-strip {
          background: var(--navy);
          color: white;
          font-size: 0.78rem;
          font-weight: 600;
          padding: 6px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 4px;
        }
        .top-strip a {
          color: var(--sky);
          text-decoration: none;
          transition: color 0.2s;
        }
        .top-strip a:hover { color: var(--gold); }
        .top-strip .divider {
          color: #556;
          margin: 0 8px;
        }
        .admission-badge {
          background: linear-gradient(90deg, var(--orange), var(--gold));
          color: #fff;
          font-family: 'Baloo 2', cursive;
          font-weight: 700;
          font-size: 0.75rem;
          padding: 2px 12px;
          border-radius: 100px;
          letter-spacing: 0.5px;
          animation: pulse-badge 2s ease-in-out infinite;
          white-space: nowrap;
        }
        @keyframes pulse-badge {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255, 112, 67, 0.4); }
          50% { box-shadow: 0 0 0 6px rgba(255, 112, 67, 0); }
        }

        /* ── Main bar ── */
        .main-bar {
          background: white;
          box-shadow: ${scrolled ? "0 4px 24px rgba(35,71,197,0.13)" : "0 2px 8px rgba(0,0,0,0.07)"};
          transition: box-shadow 0.3s;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
        }

        /* ── Logo ── */
        .logo-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          padding: 10px 0;
          flex-shrink: 0;
        }
        .logo-emblem {
          width: 52px;
          height: 52px;
          background: linear-gradient(135deg, var(--navy) 60%, var(--royal));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--gold);
          border: 3px solid var(--gold);
          box-shadow: 0 2px 12px rgba(35,71,197,0.25);
          flex-shrink: 0;
          letter-spacing: -1px;
        }
        .logo-text-wrap {
          line-height: 1.15;
        }
        .logo-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.15rem;
          color: var(--navy);
          letter-spacing: -0.3px;
        }
        .logo-subtitle {
          font-family: 'Nunito', sans-serif;
          font-size: 0.68rem;
          font-weight: 700;
          color: var(--royal);
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        /* ── Desktop Nav ── */
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 2px;
          list-style: none;
        }
        .nav-item {
          position: relative;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 8px 12px;
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          font-size: 0.88rem;
          color: var(--text-dark);
          text-decoration: none;
          border-radius: 8px;
          transition: all 0.2s ease;
          white-space: nowrap;
          cursor: pointer;
          background: none;
          border: none;
        }
        .nav-link:hover, .nav-link.active {
          background: var(--light);
          color: var(--royal);
        }
        .nav-link .chevron {
          width: 14px;
          height: 14px;
          transition: transform 0.2s;
          stroke: currentColor;
        }
        .nav-item:hover .chevron {
          transform: rotate(180deg);
        }

        /* ── Dropdown ── */
        .dropdown {
          position: absolute;
          top: calc(100% + 6px);
          left: 50%;
          transform: translateX(-50%) translateY(-6px);
          background: white;
          border-radius: 14px;
          box-shadow: 0 8px 32px rgba(35,71,197,0.15), 0 2px 8px rgba(0,0,0,0.06);
          padding: 8px;
          min-width: 200px;
          opacity: 0;
          pointer-events: none;
          transition: all 0.2s ease;
          border: 1.5px solid #e8eeff;
        }
        .nav-item:hover .dropdown {
          opacity: 1;
          pointer-events: all;
          transform: translateX(-50%) translateY(0);
        }
        .dropdown::before {
          content: '';
          position: absolute;
          top: -7px;
          left: 50%;
          transform: translateX(-50%);
          width: 13px;
          height: 13px;
          background: white;
          border: 1.5px solid #e8eeff;
          border-bottom: none;
          border-right: none;
          transform: translateX(-50%) rotate(45deg);
        }
        .dropdown a {
          display: block;
          padding: 9px 14px;
          font-weight: 600;
          font-size: 0.84rem;
          color: var(--text-dark);
          text-decoration: none;
          border-radius: 8px;
          transition: all 0.15s;
        }
        .dropdown a:hover {
          background: var(--light);
          color: var(--royal);
          padding-left: 20px;
        }

        /* ── CTA button ── */
        .cta-btn {
          font-family: 'Baloo 2', cursive;
          font-weight: 700;
          font-size: 0.9rem;
          color: white;
          background: linear-gradient(135deg, var(--orange), #e53935);
          padding: 9px 20px;
          border-radius: 100px;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 0 3px 12px rgba(255,112,67,0.35);
          transition: all 0.2s;
          flex-shrink: 0;
          margin-left: 8px;
        }
        .cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(255,112,67,0.45);
        }

        /* ── Mobile hamburger ── */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 8px;
          background: none;
          border: none;
        }
        .hamburger span {
          display: block;
          width: 26px;
          height: 3px;
          background: var(--navy);
          border-radius: 4px;
          transition: all 0.3s ease;
          transform-origin: center;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hamburger.open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

        /* ── Mobile drawer ── */
        .mobile-drawer {
          display: none;
          background: white;
          padding: 8px 16px 16px;
          border-top: 2px solid var(--light);
          max-height: 80vh;
          overflow-y: auto;
        }
        .mobile-drawer.open { display: block; }

        .mobile-nav-item {}
        .mobile-nav-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 10px;
          font-weight: 700;
          font-size: 0.95rem;
          color: var(--text-dark);
          text-decoration: none;
          border-bottom: 1px solid #f0f0f5;
          cursor: pointer;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
        }
        .mobile-nav-link:hover { color: var(--royal); }
        .mobile-sub-link {
          display: block;
          padding: 9px 10px 9px 24px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #556;
          text-decoration: none;
          border-bottom: 1px solid #f5f5fc;
        }
        .mobile-sub-link:hover { color: var(--royal); background: var(--light); border-radius: 8px; }
        .mobile-cta {
          display: block;
          text-align: center;
          margin-top: 14px;
          padding: 12px;
          background: linear-gradient(135deg, var(--orange), #e53935);
          color: white;
          font-family: 'Baloo 2', cursive;
          font-weight: 700;
          font-size: 1rem;
          border-radius: 12px;
          text-decoration: none;
        }

        /* ── Active indicator bar ── */
        .nav-active-bar {
          position: absolute;
          bottom: 0;
          left: 16px;
          right: 16px;
          height: 3px;
          background: linear-gradient(90deg, var(--royal), var(--sky));
          border-radius: 4px 4px 0 0;
          opacity: 0;
          transition: opacity 0.2s;
        }
        .nav-link:hover ~ .nav-active-bar, .nav-link.active ~ .nav-active-bar {
          opacity: 1;
        }

        @media (max-width: 1024px) {
          .desktop-nav { display: none; }
          .cta-btn { display: none; }
          .hamburger { display: flex; }
          .logo-title { font-size: 1rem; }
        }
        @media (max-width: 480px) {
          .top-strip { font-size: 0.7rem; }
          .top-strip .hide-sm { display: none; }
        }
      `}</style>

      <nav className="nvb-navbar">
        {/* Top strip */}
        <div className="top-strip">
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "4px" }}>
            <span>📞 8199903200</span>
            <span className="divider">|</span>
            <span className="hide-sm">📞 9416228207</span>
            <span className="divider hide-sm">|</span>
            <a href="mailto:nvbpublicschool@gmail.com">✉ nvbpublicschool@gmail.com</a>
            <span className="divider hide-sm">|</span>
            <span className="hide-sm">📍 VPO Dhamar, Rohtak</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span className="hide-sm" style={{ color: "#aab" }}>Session 2026–27</span>
            <span className="admission-badge">🎉 Admissions Open!</span>
          </div>
        </div>

        {/* Main bar */}
        <div className="main-bar">
          {/* Logo */}
          <a className="logo-wrap" href="#home">
            <div className="logo-emblem">NVB</div>
            <div className="logo-text-wrap">
              <div className="logo-title">NVB Public School</div>
              <div className="logo-subtitle">New Vidya Bharti • Est. Rohtak</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="desktop-nav">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.label}>
                <a className="nav-link" href={link.href}>
                  {link.label}
                  {link.dropdown && (
                    <svg className="chevron" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  )}
                </a>
                {link.dropdown && (
                  <div className="dropdown">
                    {link.dropdown.map((sub) => (
                      <a key={sub.label} href={sub.href}>{sub.label}</a>
                    ))}
                  </div>
                )}
                <div className="nav-active-bar" />
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a className="cta-btn" href="#apply">Apply Now →</a>

          {/* Hamburger */}
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>

        {/* Mobile Drawer */}
        <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <div className="mobile-nav-item" key={link.label}>
              {link.dropdown ? (
                <>
                  <button
                    className="mobile-nav-link"
                    onClick={() => setMobileExpanded(mobileExpanded === link.label ? null : link.label)}
                  >
                    <span>{link.label}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      style={{ transform: mobileExpanded === link.label ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  {mobileExpanded === link.label && (
                    <div>
                      {link.dropdown.map((sub) => (
                        <a key={sub.label} className="mobile-sub-link" href={sub.href} onClick={() => setMenuOpen(false)}>
                          › {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a className="mobile-nav-link" href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              )}
            </div>
          ))}
          <a className="mobile-cta" href="#apply" onClick={() => setMenuOpen(false)}>
            🎓 Apply for Admission 2026–27
          </a>
        </div>
      </nav>
    </>
  );
}
