import { useState, useEffect, useRef } from "react";
import schoolLogo from "./images/logo_nobg.png";

const NAV_LINKS = [
  { id: "home",           label: "Home",          href: "#home" },
  {
    id: "about",          label: "About Us",       href: "#about",
    dropdown: [
      { label: "Vision & Mission",    href: "#vision-mission" },
      { label: "Principal's Message", href: "#principals-message" },
      { label: "School Overview",     href: "#school-overview" },
    ],
  },
  {
    id: "academics",      label: "Academics",      href: "#academics",
    dropdown: [
      { label: "Curriculum Overview", href: "#curriculum" },
      { label: "Classes Offered",     href: "#classes" },
      { label: "Streams Offered",     href: "#streams" },
      { label: "Academic Calendar",   href: "#calendar" },
    ],
  },
  {
    id: "admissions",     label: "Admissions",     href: "#admissions",
    dropdown: [
      { label: "Admission Overview",      href: "#admission-overview" },
      { label: "Fee Structure",           href: "#fee-structure" },
      { label: "Online Enquiry / Apply",  href: "#apply" },
      { label: "FAQs",                    href: "#faqs" },
    ],
  },
  {
    id: "activities",     label: "Activities",     href: "#activities",
    dropdown: [
      { label: "Annual Function",  href: "#annual-function" },
      { label: "Sports Day",       href: "#sports-day" },
      { label: "Cultural Events",  href: "#cultural-events" },
      { label: "Competitions",     href: "#competitions" },
    ],
  },
  {
    id: "infrastructure", label: "Infrastructure", href: "#infrastructure",
    dropdown: [
      { label: "Classrooms",        href: "#classrooms" },
      { label: "Labs",              href: "#labs" },
      { label: "Library",           href: "#library" },
      { label: "Sports Facilities", href: "#sports-facilities" },
      { label: "Safety & Transport",href: "#safety-transport" },
    ],
  },
  { id: "gallery",  label: "Gallery",   href: "#gallery" },
  {
    id: "notices",  label: "Notices",   href: "#notices",
    dropdown: [
      { label: "Latest Notices", href: "#latest-notices" },
      { label: "Holiday List",   href: "#holiday-list" },
    ],
  },
  { id: "contact", label: "Contact Us", href: "#contact" },
];

/* Smooth scroll helper */
function scrollToSection(href) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export default function Navbar() {
  const [scrolled,         setScrolled]         = useState(false);
  const [activeSection,    setActiveSection]     = useState("home");
  const [openDropdown,     setOpenDropdown]      = useState(null);
  const [mobileOpen,       setMobileOpen]        = useState(false);
  const [mobileExpanded,   setMobileExpanded]    = useState(null);
  const closeTimer = useRef(null);

  /* ── Scroll shadow ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Active section via IntersectionObserver ── */
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* ── Dropdown helpers ── */
  const handleMouseEnter = (id) => {
    clearTimeout(closeTimer.current);
    setOpenDropdown(id);
  };
  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  /* ── Close mobile menu on resize ── */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 1024) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;500;600;700;800&display=swap');

        :root {
          --navy:   #1a2e6e;
          --royal:  #2347c5;
          --sky:    #38b6ff;
          --gold:   #ffc107;
          --orange: #ff7043;
          --white:  #ffffff;
          --light:  #f0f6ff;
          --strip-h: 36px;
          --bar-h:   68px;
        }

        /* ─── Reset / base ─── */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        a { text-decoration: none; color: inherit; }

        /* ─── Wrapper ─── */
        .nvb-nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          font-family: 'Nunito', sans-serif;
          transition: box-shadow 0.3s ease;
        }
        .nvb-nav.scrolled {
          box-shadow: 0 4px 28px rgba(26,46,110,0.18);
        }

        /* ─── Top strip ─── */
        .nvb-strip {
          background: var(--navy);
          height: var(--strip-h);
          display: flex; align-items: center;
          padding: 0 32px;
          justify-content: space-between;
          font-size: 0.72rem; color: rgba(255,255,255,0.8);
          letter-spacing: 0.01em;
        }
        .nvb-strip a { color: var(--sky); transition: color 0.2s; }
        .nvb-strip a:hover { color: #fff; }
        .nvb-strip-left { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
        .nvb-strip-right { display: flex; align-items: center; gap: 10px; }
        .nvb-strip-pipe { opacity: 0.3; }
        .nvb-adm-badge {
          background: linear-gradient(90deg, var(--gold), var(--orange));
          color: #1a1a1a;
          font-weight: 800; font-size: 0.68rem;
          padding: 2px 10px; border-radius: 20px;
          letter-spacing: 0.04em;
          animation: pulse-badge 2.4s ease-in-out infinite;
        }
        @keyframes pulse-badge {
          0%,100% { box-shadow: 0 0 0 0 rgba(255,193,7,0.4); }
          50%      { box-shadow: 0 0 0 6px rgba(255,193,7,0); }
        }

        /* ─── Main bar ─── */
        .nvb-bar {
          background: #fff;
          height: var(--bar-h);
          display: flex; align-items: center;
          padding: 0 28px;
          gap: 20px;
          border-bottom: 1px solid rgba(26,46,110,0.08);
          transition: background 0.3s;
        }
        .scrolled .nvb-bar { background: rgba(255,255,255,0.97); backdrop-filter: blur(12px); }

        /* ─── Logo ─── */
        .nvb-logo {
          display: flex; align-items: center; gap: 12px;
          flex-shrink: 0; cursor: pointer;
          text-decoration: none;
        }
        .nvb-logo-badge {
          width: 52px; height: 56px;
          flex-shrink: 0;
          transition: transform 0.2s, filter 0.2s;
          object-fit: contain;
          filter: drop-shadow(0 3px 8px rgba(35,71,197,0.25));
        }
        .nvb-logo:hover .nvb-logo-badge {
          transform: translateY(-2px) scale(1.04);
          filter: drop-shadow(0 6px 14px rgba(35,71,197,0.35));
        }
        .nvb-logo-text { line-height: 1.2; }
        .nvb-logo-name {
          font-family: 'Baloo 2', sans-serif;
          font-weight: 800; font-size: 1.05rem;
          color: var(--navy); letter-spacing: -0.01em;
        }
        .nvb-logo-sub {
          font-size: 0.65rem; color: #7a88a8; font-weight: 600;
          letter-spacing: 0.06em; text-transform: uppercase;
        }

        /* ─── Desktop nav ─── */
        .nvb-desktop {
          display: flex; align-items: center; gap: 2px;
          flex: 1; justify-content: center;
          list-style: none;
        }

        /* ─── Nav item ─── */
        .nvb-item { position: relative; }

        /* ─── Nav link ─── */
        .nvb-link {
          display: flex; align-items: center; gap: 4px;
          padding: 8px 11px;
          font-size: 0.835rem; font-weight: 700;
          color: #3a4665;
          border-radius: 8px;
          cursor: pointer;
          transition: color 0.2s, background 0.2s;
          white-space: nowrap;
          position: relative;
          letter-spacing: 0.01em;
        }

        /* Hover state */
        .nvb-link:hover {
          color: var(--royal);
          background: rgba(35,71,197,0.06);
        }

        /* Active state — current section in view */
        .nvb-link.is-active {
          color: var(--royal);
        }
        .nvb-link.is-active::after {
          content: '';
          position: absolute; bottom: -2px; left: 10px; right: 10px;
          height: 2.5px;
          background: linear-gradient(90deg, var(--royal), var(--sky));
          border-radius: 4px;
          animation: slide-in 0.25s ease;
        }
        @keyframes slide-in {
          from { transform: scaleX(0); opacity: 0; }
          to   { transform: scaleX(1); opacity: 1; }
        }

        /* Active + hover combined */
        .nvb-link.is-active:hover {
          background: rgba(35,71,197,0.07);
        }

        /* Active dot indicator */
        .nvb-link.is-active .nvb-dot {
          display: inline-block;
          width: 5px; height: 5px;
          background: var(--royal);
          border-radius: 50%;
          margin-left: 2px;
          animation: dot-pop 0.3s ease;
        }
        @keyframes dot-pop {
          from { transform: scale(0); }
          to   { transform: scale(1); }
        }
        .nvb-dot { display: none; }

        /* Chevron */
        .nvb-chevron {
          width: 12px; height: 12px;
          stroke: currentColor; fill: none;
          stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
          transition: transform 0.25s ease;
          flex-shrink: 0;
        }
        .nvb-item:hover .nvb-chevron,
        .nvb-item[data-open="true"] .nvb-chevron {
          transform: rotate(180deg);
        }

        /* ─── Dropdown ─── */
        .nvb-dropdown {
          position: absolute; top: calc(100% + 10px); left: 50%;
          transform: translateX(-50%);
          min-width: 200px;
          background: #fff;
          border: 1px solid rgba(26,46,110,0.1);
          border-radius: 12px;
          padding: 6px;
          box-shadow: 0 12px 40px rgba(26,46,110,0.14), 0 2px 8px rgba(26,46,110,0.06);
          opacity: 0; pointer-events: none;
          transform: translateX(-50%) translateY(-8px);
          transition: opacity 0.2s ease, transform 0.2s ease;
          z-index: 200;
        }
        .nvb-dropdown::before {
          content: '';
          position: absolute; top: -6px; left: 50%;
          transform: translateX(-50%);
          width: 12px; height: 6px;
          background: #fff;
          clip-path: polygon(0% 100%, 50% 0%, 100% 100%);
          border-top: 1px solid rgba(26,46,110,0.1);
        }
        .nvb-item[data-open="true"] .nvb-dropdown {
          opacity: 1; pointer-events: all;
          transform: translateX(-50%) translateY(0);
        }
        .nvb-dropdown a {
          display: flex; align-items: center; gap: 8px;
          padding: 9px 14px;
          font-size: 0.8rem; font-weight: 600;
          color: #3a4665;
          border-radius: 8px;
          transition: background 0.15s, color 0.15s, transform 0.15s;
        }
        .nvb-dropdown a::before {
          content: '→';
          font-size: 0.75rem;
          color: var(--royal);
          opacity: 0;
          transform: translateX(-4px);
          transition: opacity 0.15s, transform 0.15s;
          flex-shrink: 0;
        }
        .nvb-dropdown a:hover {
          background: var(--light);
          color: var(--royal);
          transform: translateX(2px);
        }
        .nvb-dropdown a:hover::before {
          opacity: 1;
          transform: translateX(0);
        }

        /* ─── CTA button ─── */
        .nvb-cta {
          flex-shrink: 0;
          background: linear-gradient(135deg, var(--royal), #1a9bff);
          color: #fff !important;
          font-size: 0.78rem; font-weight: 800;
          padding: 9px 20px; border-radius: 8px;
          letter-spacing: 0.03em;
          box-shadow: 0 4px 14px rgba(35,71,197,0.32);
          transition: transform 0.2s, box-shadow 0.2s, filter 0.2s;
          white-space: nowrap;
          cursor: pointer;
        }
        .nvb-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(35,71,197,0.4);
          filter: brightness(1.06);
        }
        .nvb-cta:active { transform: translateY(0); }

        /* ─── Hamburger ─── */
        .nvb-hamburger {
          display: none; flex-direction: column; justify-content: center;
          align-items: center; gap: 5px;
          width: 40px; height: 40px; cursor: pointer;
          background: none; border: none; padding: 6px;
          border-radius: 8px;
          transition: background 0.2s;
          flex-shrink: 0;
        }
        .nvb-hamburger:hover { background: var(--light); }
        .nvb-hamburger span {
          display: block; height: 2.5px; border-radius: 3px;
          background: var(--navy);
          transition: transform 0.3s ease, opacity 0.3s ease, width 0.3s ease;
        }
        .nvb-hamburger span:nth-child(1) { width: 22px; }
        .nvb-hamburger span:nth-child(2) { width: 16px; }
        .nvb-hamburger span:nth-child(3) { width: 22px; }
        .nvb-hamburger.open span:nth-child(1) {
          transform: translateY(7.5px) rotate(45deg); width: 22px;
        }
        .nvb-hamburger.open span:nth-child(2) { opacity: 0; }
        .nvb-hamburger.open span:nth-child(3) {
          transform: translateY(-7.5px) rotate(-45deg); width: 22px;
        }

        /* ─── Mobile drawer ─── */
        .nvb-drawer {
          position: fixed;
          top: calc(var(--strip-h) + var(--bar-h));
          left: 0; right: 0;
          background: #fff;
          max-height: calc(100vh - var(--strip-h) - var(--bar-h));
          overflow-y: auto;
          transform: translateY(-12px);
          opacity: 0;
          pointer-events: none;
          transition: transform 0.3s cubic-bezier(0.22,1,0.36,1), opacity 0.3s ease;
          border-bottom: 3px solid var(--royal);
          box-shadow: 0 20px 50px rgba(26,46,110,0.2);
          z-index: 999;
        }
        .nvb-drawer.open {
          transform: translateY(0);
          opacity: 1;
          pointer-events: all;
        }
        .nvb-drawer-inner { padding: 12px 16px 24px; }

        /* Mobile link */
        .mob-link {
          display: flex; align-items: center; justify-content: space-between;
          padding: 13px 16px;
          font-size: 0.9rem; font-weight: 700;
          color: #2a3555;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.15s, color 0.15s;
          border: none; background: none; width: 100%; text-align: left;
        }
        .mob-link:hover,
        .mob-link.is-active { color: var(--royal); background: var(--light); }
        .mob-link.is-active {
          border-left: 3px solid var(--royal);
          padding-left: 13px;
        }
        .mob-chevron {
          width: 14px; height: 14px;
          stroke: currentColor; fill: none;
          stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
          transition: transform 0.25s;
          flex-shrink: 0;
        }
        .mob-chevron.rotated { transform: rotate(180deg); }

        /* Mobile sub-links */
        .mob-sub {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .mob-sub.open { max-height: 400px; }
        .mob-sub a {
          display: block;
          padding: 10px 16px 10px 28px;
          font-size: 0.82rem; font-weight: 600;
          color: #6272a4;
          border-radius: 8px;
          transition: color 0.15s, background 0.15s;
        }
        .mob-sub a:hover { color: var(--royal); background: rgba(35,71,197,0.05); }

        /* Mobile CTA */
        .mob-cta {
          display: block; margin: 14px 0 0;
          background: linear-gradient(135deg, var(--royal), #1a9bff);
          color: #fff; text-align: center;
          font-weight: 800; font-size: 0.88rem;
          padding: 13px; border-radius: 10px;
          letter-spacing: 0.04em;
          box-shadow: 0 4px 16px rgba(35,71,197,0.3);
        }

        /* ─── Responsive ─── */
        @media (max-width: 1060px) {
          .nvb-desktop { display: none; }
          .nvb-cta { display: none; }
          .nvb-hamburger { display: flex; }
          .nvb-bar { padding: 0 16px; }
        }
        @media (max-width: 600px) {
          .nvb-strip { padding: 0 16px; }
          .strip-hide { display: none; }
        }
      `}</style>

      <nav className={`nvb-nav${scrolled ? " scrolled" : ""}`}>

        {/* ── Top strip ── */}
        <div className="nvb-strip">
          <div className="nvb-strip-left">
            <span>📞 <a href="tel:8199903200">8199903200</a></span>
            <span className="nvb-strip-pipe strip-hide">|</span>
            <span className="strip-hide">📞 <a href="tel:9416228207">9416228207</a></span>
            <span className="nvb-strip-pipe strip-hide">|</span>
            <a href="mailto:nvbpublicschool@gmail.com" className="strip-hide">✉ nvbpublicschool@gmail.com</a>
            <span className="nvb-strip-pipe strip-hide">|</span>
            <span className="strip-hide">📍 VPO Dhamar, Rohtak</span>
          </div>
          <div className="nvb-strip-right">
            <span className="strip-hide" style={{ color: "#8899cc" }}>Session 2026–27</span>
            <span className="nvb-adm-badge">🎉 Admissions Open!</span>
          </div>
        </div>

        {/* ── Main bar ── */}
        <div className="nvb-bar">

          {/* Logo */}
          <a className="nvb-logo" href="#home" onClick={(e) => { e.preventDefault(); scrollToSection("#home"); }}>
            <img className="nvb-logo-badge" src={schoolLogo} alt="NVB Public School Logo" />
            <div className="nvb-logo-text">
              <div className="nvb-logo-name">NVB Public School</div>
              <div className="nvb-logo-sub">New Vidya Bharti · Rohtak</div>
            </div>
          </a>

          {/* Desktop nav */}
          <ul className="nvb-desktop">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const isOpen   = openDropdown === link.id;
              return (
                <li
                  key={link.id}
                  className="nvb-item"
                  data-open={isOpen}
                  onMouseEnter={() => link.dropdown && handleMouseEnter(link.id)}
                  onMouseLeave={() => link.dropdown && handleMouseLeave()}
                >
                  <a
                    className={`nvb-link${isActive ? " is-active" : ""}`}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                      setOpenDropdown(null);
                    }}
                  >
                    {link.label}
                    <span className="nvb-dot" />
                    {link.dropdown && (
                      <svg className="nvb-chevron" viewBox="0 0 24 24">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    )}
                  </a>

                  {link.dropdown && (
                    <div className="nvb-dropdown">
                      {link.dropdown.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(sub.href);
                            setOpenDropdown(null);
                          }}
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <a
            className="nvb-cta"
            href="#apply"
            onClick={(e) => { e.preventDefault(); scrollToSection("#apply"); }}
          >
            Apply Now →
          </a>

          {/* Hamburger */}
          <button
            className={`nvb-hamburger${mobileOpen ? " open" : ""}`}
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── Mobile drawer ── */}
      <div className={`nvb-drawer${mobileOpen ? " open" : ""}`}>
        <div className="nvb-drawer-inner">
          {NAV_LINKS.map((link) => {
            const isActive   = activeSection === link.id;
            const isExpanded = mobileExpanded === link.id;
            return (
              <div key={link.id}>
                <button
                  className={`mob-link${isActive ? " is-active" : ""}`}
                  onClick={() => {
                    if (link.dropdown) {
                      setMobileExpanded(isExpanded ? null : link.id);
                    } else {
                      scrollToSection(link.href);
                      setMobileOpen(false);
                    }
                  }}
                >
                  {link.label}
                  {link.dropdown && (
                    <svg className={`mob-chevron${isExpanded ? " rotated" : ""}`} viewBox="0 0 24 24">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  )}
                </button>

                {link.dropdown && (
                  <div className={`mob-sub${isExpanded ? " open" : ""}`}>
                    {link.dropdown.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(sub.href);
                          setMobileOpen(false);
                        }}
                      >
                        → {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <a
            className="mob-cta"
            href="#apply"
            onClick={(e) => { e.preventDefault(); scrollToSection("#apply"); setMobileOpen(false); }}
          >
            🎓 Apply for Admission 2026–27
          </a>
        </div>
      </div>
    </>
  );
}
