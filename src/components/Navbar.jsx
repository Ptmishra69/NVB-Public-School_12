import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import logoImg from "./images/logo_nobg.png";

/* ═══════════════════════════════════════════════════════════
   NAV STRUCTURE
   • path  → React Router route to navigate to
   • tab   → passed via location.state so the target page
             reads it and opens the correct section/panel
═══════════════════════════════════════════════════════════ */
const NAV = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About Us",
    path: "/about",
    dropdown: [
      { label: "Vision & Mission",    path: "/about", tab: "vision"    },
      { label: "Director's Message",  path: "/about", tab: "director"  },
      { label: "Principal's Message", path: "/about", tab: "principal" },
      { label: "School Overview",     path: "/about", tab: "overview"  },
    ],
  },
  {
    label: "Academics",
    path: "/academics",
    dropdown: [
      { label: "Curriculum Overview", path: "/academics", tab: "curriculum" },
      { label: "Classes Offered",     path: "/academics", tab: "classes"    },
      { label: "Streams Offered",     path: "/academics", tab: "streams"    },
      { label: "Academic Calendar",   path: "/academics", tab: "calendar"   },
    ],
  },
  {
    label: "Admissions",
    path: "/admissions",
    dropdown: [
      { label: "Admission Overview",     path: "/admissions", tab: "overview" },
      { label: "Fee Structure",          path: "/admissions", tab: "fee"      },
      { label: "Online Enquiry / Apply", path: "/admissions", tab: "apply"    },
      { label: "FAQs",                   path: "/admissions", tab: "faqs"     },
    ],
  },
  {
    label: "Activities",
    path: "/activities",
    dropdown: [
      { label: "Annual Function",  path: "/activities", tab: "annual"       },
      { label: "Sports Day",       path: "/activities", tab: "sports"       },
      { label: "Cultural Events",  path: "/activities", tab: "cultural"     },
      { label: "Competitions",     path: "/activities", tab: "competitions" },
    ],
  },
  {
    label: "Infrastructure",
    path: "/infrastructure",
    dropdown: [
      { label: "Classrooms",        path: "/infrastructure", tab: "classrooms" },
      { label: "Labs",              path: "/infrastructure", tab: "labs"       },
      { label: "Library",           path: "/infrastructure", tab: "library"    },
      { label: "Sports Facilities", path: "/infrastructure", tab: "sports"     },
      { label: "Safety & Transport",path: "/infrastructure", tab: "safety"     },
    ],
  },
  {
    label: "Gallery",
    path: "/gallery",
  },
  {
    label: "Notices",
    path: "/notices",
    dropdown: [
      { label: "Latest Notices",  path: "/notices", tab: "notices"  },
      { label: "Holiday List",    path: "/notices", tab: "holidays" },
      { label: "CBSE Documents",  path: "/notices", tab: "cbse"     },
    ],
  },
  {
    label: "Contact Us",
    path: "/contact",
  },
];

/* ═══════════════════════════════════════════════════════════
   HOW TARGET PAGES SHOULD CONSUME location.state
   ───────────────────────────────────────────────────────────
   In any page component (e.g. AboutUs.jsx) add at the top:

     import { useLocation } from "react-router-dom";
     const location = useLocation();

     useEffect(() => {
       if (location.state?.tab) {
         setActiveTab(location.state.tab);   // open correct panel
         window.scrollTo({ top: 0 });
       }
     }, [location.state]);

   The Admissions page reads tab === "apply" to jump to the
   apply form. The Notices page reads tab === "cbse" to show
   the CBSE Documents panel, etc.
═══════════════════════════════════════════════════════════ */

export default function Navbar() {
  const [menuOpen,       setMenuOpen]       = useState(false);
  const [openDropdown,   setOpenDropdown]   = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled,       setScrolled]       = useState(false);

  const hoverTimer = useRef(null);
  const location   = useLocation();
  const navigate   = useNavigate();

  /* scroll shadow */
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  /* close everything on route change */
  useEffect(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
    setMobileExpanded(null);
  }, [location.pathname]);

  /* ── navigate + pass tab state ── */
  const goTo = (path, tab = null) => {
    setOpenDropdown(null);
    setMenuOpen(false);
    setMobileExpanded(null);
    navigate(path, { state: tab ? { tab } : {} });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* hover open/close with small delay so dropdown doesn't snap */
  const hoverOpen  = (label) => { clearTimeout(hoverTimer.current); setOpenDropdown(label); };
  const hoverClose = ()      => { hoverTimer.current = setTimeout(() => setOpenDropdown(null), 150); };
  const hoverKeep  = ()      => { clearTimeout(hoverTimer.current); };

  const isActivePage = (path) => location.pathname === path;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@500;600;700;800&display=swap');

        :root {
          --navy:  #1a2e6e;
          --royal: #2347c5;
          --sky:   #38b6ff;
          --gold:  #ffc107;
          --orange:#ff7043;
          --white: #fff;
          --light: #f0f6ff;
          --text:  #1a2236;
          --muted: #6b7a99;
          --nav-h: 70px;
        }

        /* ══ BASE ══ */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .nvb-nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          background: rgba(255,255,255,0.97);
          backdrop-filter: blur(14px) saturate(160%);
          border-bottom: 1.5px solid rgba(35,71,197,0.08);
          font-family: 'Nunito', sans-serif;
          transition: box-shadow .28s, border-color .28s;
        }
        .nvb-nav.scrolled {
          box-shadow: 0 4px 28px rgba(26,46,110,0.11);
          border-bottom-color: rgba(35,71,197,0.14);
        }

        /* ══ INNER ROW ══ */
        .nvb-row {
          max-width: 1280px; margin: 0 auto;
          height: var(--nav-h);
          display: flex; align-items: center;
          padding: 0 28px; gap: 4px;
        }

        /* ══ LOGO ══ */
        .nvb-logo {
          display: flex; align-items: center; gap: 11px;
          text-decoration: none; flex-shrink: 0;
          margin-right: 20px; cursor: pointer; border: none; background: none;
        }
        .nvb-logo-img {
          height: 50px; width: 50px; object-fit: contain; flex-shrink: 0;
          filter: drop-shadow(0 2px 6px rgba(35,71,197,0.18));
        }
        .nvb-logo-words { display: flex; flex-direction: column; line-height: 1.18; }
        .nvb-logo-top {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: 1.06rem; color: var(--navy); letter-spacing: -.01em;
        }
        .nvb-logo-bottom {
          font-size: 0.65rem; font-weight: 700; color: var(--muted);
          letter-spacing: 0.05em; text-transform: uppercase;
        }

        /* ══ DESKTOP LINKS LIST ══ */
        .nvb-links {
          display: flex; align-items: center; gap: 1px;
          flex: 1; list-style: none; padding: 0;
        }
        .nvb-item { position: relative; list-style: none; }

        /* top-level button */
        .nvb-btn {
          display: inline-flex; align-items: center; gap: 3px;
          padding: 8px 10px; border-radius: 10px;
          font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 0.83rem;
          color: var(--text); background: none; border: none;
          cursor: pointer; white-space: nowrap; text-decoration: none;
          position: relative; transition: color .18s, background .18s;
        }
        .nvb-btn:hover { color: var(--royal); background: rgba(35,71,197,.06); }
        .nvb-btn.active { color: var(--royal); }
        .nvb-btn.active::after {
          content: ''; position: absolute;
          bottom: 3px; left: 10px; right: 10px;
          height: 2.5px; border-radius: 2px;
          background: linear-gradient(90deg, var(--royal), var(--sky));
        }

        /* chevron icon */
        .nvb-chevron {
          width: 13px; height: 13px; flex-shrink: 0; margin-left: 2px;
          transition: transform .2s;
        }
        .nvb-item.open .nvb-chevron { transform: rotate(180deg); }

        /* ══ DROPDOWN PANEL ══ */
        .nvb-dd {
          position: absolute; top: calc(100% + 10px); left: 50%;
          transform: translateX(-50%) translateY(-8px);
          min-width: 210px;
          background: #fff;
          border: 1.5px solid rgba(35,71,197,.1);
          border-radius: 16px;
          box-shadow: 0 14px 44px rgba(26,46,110,.13), 0 2px 8px rgba(0,0,0,.05);
          padding: 7px;
          opacity: 0; visibility: hidden; pointer-events: none;
          transition: opacity .2s, transform .2s, visibility .2s;
          z-index: 200;
        }
        /* open state triggered by JS class */
        .nvb-item.open .nvb-dd {
          opacity: 1; visibility: visible; pointer-events: all;
          transform: translateX(-50%) translateY(0);
        }

        /* dropdown item */
        .nvb-dd-btn {
          display: flex; align-items: center; gap: 8px;
          width: 100%; padding: 9px 12px; border-radius: 10px;
          font-family: 'Nunito', sans-serif; font-size: 0.83rem; font-weight: 700;
          color: var(--text); background: none; border: none;
          cursor: pointer; text-align: left; white-space: nowrap;
          transition: background .15s, color .15s, padding-left .15s;
        }
        .nvb-dd-btn:hover {
          background: var(--light); color: var(--royal); padding-left: 18px;
        }
        .nvb-dd-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: rgba(35,71,197,.22); flex-shrink: 0;
          transition: background .15s, transform .15s;
        }
        .nvb-dd-btn:hover .nvb-dd-dot { background: var(--royal); transform: scale(1.5); }

        /* thin divider inside dropdown */
        .nvb-dd-div { height: 1px; background: rgba(35,71,197,.07); margin: 4px 8px; }

        /* ══ APPLY CTA ══ */
        .nvb-apply {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 18px; margin-left: 8px; flex-shrink: 0;
          background: linear-gradient(135deg, var(--orange) 0%, #e53935 100%);
          color: #fff; font-family: 'Baloo 2', cursive; font-weight: 800;
          font-size: 0.84rem; border-radius: 100px;
          border: none; cursor: pointer; white-space: nowrap;
          text-decoration: none;
          box-shadow: 0 4px 16px rgba(255,112,67,.35);
          transition: transform .2s, box-shadow .2s;
        }
        .nvb-apply:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(255,112,67,.45);
        }

        /* ══ HAMBURGER ══ */
        .nvb-burger {
          display: none; flex-direction: column; gap: 5px;
          padding: 8px; cursor: pointer;
          background: none; border: none; margin-left: auto;
        }
        .nvb-burger span {
          display: block; width: 24px; height: 2.5px;
          background: var(--navy); border-radius: 3px;
          transition: all .28s; transform-origin: center;
        }
        .nvb-burger.open span:nth-child(1) { transform: translateY(7.5px) rotate(45deg); }
        .nvb-burger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .nvb-burger.open span:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); }

        /* ══ MOBILE DRAWER ══ */
        .nvb-drawer {
          overflow: hidden; max-height: 0;
          transition: max-height .36s cubic-bezier(.4,0,.2,1);
          background: #fff;
          border-top: 1.5px solid rgba(35,71,197,.08);
        }
        .nvb-drawer.open { max-height: 88vh; overflow-y: auto; }
        .nvb-drawer-inner { padding: 6px 16px 24px; }

        .nvb-m-group { border-bottom: 1px solid rgba(35,71,197,.07); }
        .nvb-m-top {
          display: flex; align-items: center; justify-content: space-between;
          width: 100%; padding: 13px 8px;
          font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 0.95rem;
          color: var(--text); background: none; border: none;
          cursor: pointer; text-align: left;
          transition: color .15s;
        }
        .nvb-m-top:hover, .nvb-m-top.active { color: var(--royal); }
        .nvb-m-chev {
          width: 15px; height: 15px; flex-shrink: 0;
          transition: transform .22s;
        }
        .nvb-m-chev.open { transform: rotate(180deg); }

        .nvb-m-subs {
          overflow: hidden; max-height: 0;
          transition: max-height .28s ease;
          background: rgba(240,246,255,.55);
          border-radius: 10px; margin-bottom: 6px;
        }
        .nvb-m-subs.open { max-height: 500px; }

        .nvb-m-sub {
          display: flex; align-items: center; gap: 8px;
          width: 100%; padding: 10px 12px 10px 20px;
          font-family: 'Nunito', sans-serif; font-size: 0.86rem; font-weight: 700;
          color: #4a5568; background: none; border: none;
          cursor: pointer; text-align: left;
          transition: color .15s, background .15s;
          border-radius: 8px;
        }
        .nvb-m-sub:hover { color: var(--royal); background: rgba(35,71,197,.07); }
        .nvb-m-sub-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: rgba(35,71,197,.3); flex-shrink: 0;
        }

        .nvb-m-apply {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          width: 100%; margin-top: 18px; padding: 14px;
          background: linear-gradient(135deg, var(--orange), #e53935);
          color: #fff; font-family: 'Baloo 2', cursive; font-weight: 800;
          font-size: 1rem; border-radius: 14px; border: none; cursor: pointer;
          box-shadow: 0 4px 16px rgba(255,112,67,.3);
        }

        /* ══ RESPONSIVE ══ */
        @media (max-width: 1080px) {
          .nvb-links, .nvb-apply { display: none; }
          .nvb-burger { display: flex; }
        }
        @media (max-width: 380px) {
          .nvb-logo-bottom { display: none; }
          .nvb-logo-top    { font-size: 0.88rem; }
        }

        /* spacer — keeps content below fixed nav */
        .nvb-spacer { height: var(--nav-h); }
      `}</style>

      {/* ── FIXED NAV ── */}
      <nav className={`nvb-nav${scrolled ? " scrolled" : ""}`} role="navigation">
        <div className="nvb-row">

          {/* Logo */}
          <button className="nvb-logo" onClick={() => goTo("/")} aria-label="Go to home">
            <img src={logoImg} alt="NVB logo" className="nvb-logo-img" />
            <div className="nvb-logo-words">
              <span className="nvb-logo-top">NVB Public School</span>
              <span className="nvb-logo-bottom">New Vidya Bharti Public School</span>
            </div>
          </button>

          {/* ── Desktop nav links ── */}
          <ul className="nvb-links" role="menubar">
            {NAV.map((link) => (
              <li
                key={link.label}
                className={`nvb-item${openDropdown === link.label ? " open" : ""}`}
                role="none"
                onMouseEnter={() => link.dropdown && hoverOpen(link.label)}
                onMouseLeave={() => link.dropdown && hoverClose()}
              >
                {/* Top-level button */}
                <button
                  role="menuitem"
                  aria-haspopup={!!link.dropdown}
                  aria-expanded={openDropdown === link.label}
                  className={`nvb-btn${isActivePage(link.path) ? " active" : ""}`}
                  onClick={() => {
                    if (!link.dropdown) goTo(link.path);
                    else {
                      /* toggle on click as well as hover */
                      setOpenDropdown(o => o === link.label ? null : link.label);
                    }
                  }}
                >
                  {link.label}
                  {link.dropdown && (
                    <svg className="nvb-chevron" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  )}
                </button>

                {/* Dropdown panel */}
                {link.dropdown && (
                  <div
                    className="nvb-dd"
                    role="menu"
                    onMouseEnter={hoverKeep}
                    onMouseLeave={hoverClose}
                  >
                    {link.dropdown.map((sub, si) => (
                      <button
                        key={sub.label}
                        role="menuitem"
                        className="nvb-dd-btn"
                        onClick={() => goTo(sub.path, sub.tab)}
                      >
                        <span className="nvb-dd-dot" />
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop Apply CTA */}
          <button
            className="nvb-apply"
            onClick={() => goTo("/admissions", "apply")}
          >
            🎓 Apply Now
          </button>

          {/* Mobile hamburger */}
          <button
            className={`nvb-burger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>

        {/* ── Mobile drawer ── */}
        <div className={`nvb-drawer${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
          <div className="nvb-drawer-inner">
            {NAV.map((link) => (
              <div className="nvb-m-group" key={link.label}>
                {link.dropdown ? (
                  <>
                    {/* expandable parent */}
                    <button
                      className={`nvb-m-top${isActivePage(link.path) ? " active" : ""}`}
                      aria-expanded={mobileExpanded === link.label}
                      onClick={() =>
                        setMobileExpanded(p => p === link.label ? null : link.label)
                      }
                    >
                      <span>{link.label}</span>
                      <svg
                        className={`nvb-m-chev${mobileExpanded === link.label ? " open" : ""}`}
                        viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>

                    {/* sub-items */}
                    <div className={`nvb-m-subs${mobileExpanded === link.label ? " open" : ""}`}>
                      {link.dropdown.map((sub) => (
                        <button
                          key={sub.label}
                          className="nvb-m-sub"
                          onClick={() => goTo(sub.path, sub.tab)}
                        >
                          <span className="nvb-m-sub-dot" />
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  /* plain link */
                  <button
                    className={`nvb-m-top${isActivePage(link.path) ? " active" : ""}`}
                    onClick={() => goTo(link.path)}
                  >
                    {link.label}
                  </button>
                )}
              </div>
            ))}

            {/* Mobile Apply CTA */}
            <button
              className="nvb-m-apply"
              onClick={() => goTo("/admissions", "apply")}
            >
              🎓 Apply for Admission 2026–27
            </button>
          </div>
        </div>
      </nav>

      {/* Push page content below fixed navbar */}
      <div className="nvb-spacer" aria-hidden="true" />
    </>
  );
}