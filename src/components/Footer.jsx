import { useNavigate } from "react-router-dom";
import logoImg from "./images/logo_nobg.png";

const LINKS = [
  {
    heading: "Quick Links",
    items: [
      { label: "Home",           path: "/" },
      { label: "About Us",       path: "/about" },
      { label: "Academics",      path: "/academics" },
      { label: "Admissions",     path: "/admissions" },
      { label: "Activities",     path: "/activities" },
    ],
  },
  {
    heading: "Explore",
    items: [
      { label: "Infrastructure", path: "/infrastructure" },
      { label: "Gallery",        path: "/gallery" },
      { label: "Notices",        path: "/notices" },
      { label: "CBSE Documents", path: "/notices", tab: "cbse" },
      { label: "Contact Us",     path: "/contact" },
    ],
  },
];

export default function Footer() {
  const navigate = useNavigate();

  const go = (path, tab) => {
    navigate(path, { state: tab ? { tab } : {} });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@500;600;700;800&display=swap');

        .ft-root {
          background: linear-gradient(135deg, #0d1535 0%, #1a2e6e 100%);
          font-family: 'Nunito', sans-serif;
          color: rgba(255,255,255,0.8);
        }

        /* ── top strip ── */
        .ft-cta-strip {
          background: linear-gradient(135deg, #ff7043, #e53935);
          padding: 20px 32px;
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 14px;
        }
        .ft-cta-text {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          font-size: 1.1rem; color: #fff;
        }
        .ft-cta-text span { opacity: 0.85; font-size: 0.9rem; font-weight: 600; }
        .ft-cta-btn {
          background: #fff; color: #e53935;
          font-family: 'Baloo 2', cursive; font-weight: 800; font-size: 0.9rem;
          padding: 10px 24px; border-radius: 100px; border: none; cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 14px rgba(0,0,0,0.2);
        }
        .ft-cta-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 22px rgba(0,0,0,0.3); }

        /* ── main grid ── */
        .ft-main {
          max-width: 1180px; margin: 0 auto;
          padding: 56px 32px 40px;
          display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 48px;
        }

        /* brand column */
        .ft-brand-logo {
          display: flex; align-items: center; gap: 12px; margin-bottom: 18px;
        }
        .ft-logo-img {
          height: 52px; width: 52px; object-fit: contain;
          filter: brightness(0) invert(1) opacity(0.9);
        }
        .ft-logo-name {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: 1.05rem; color: #fff; line-height: 1.2;
        }
        .ft-logo-sub {
          font-size: 0.62rem; font-weight: 700; color: rgba(255,255,255,0.45);
          text-transform: uppercase; letter-spacing: 0.06em;
        }
        .ft-tagline {
          font-size: 0.88rem; line-height: 1.7; color: rgba(255,255,255,0.55);
          margin-bottom: 22px; max-width: 300px;
        }
        .ft-contact-list { display: flex; flex-direction: column; gap: 10px; }
        .ft-contact-item {
          display: flex; align-items: flex-start; gap: 10px;
          font-size: 0.84rem; color: rgba(255,255,255,0.65);
        }
        .ft-contact-item a {
          color: rgba(255,255,255,0.75); text-decoration: none;
          transition: color 0.15s;
        }
        .ft-contact-item a:hover { color: #ff9a7a; }

        /* link columns */
        .ft-col-head {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          font-size: 0.88rem; color: #fff;
          text-transform: uppercase; letter-spacing: 0.1em;
          margin-bottom: 16px; padding-bottom: 8px;
          border-bottom: 1.5px solid rgba(255,255,255,0.1);
        }
        .ft-link-list { display: flex; flex-direction: column; gap: 8px; }
        .ft-link {
          font-size: 0.85rem; color: rgba(255,255,255,0.6);
          background: none; border: none; cursor: pointer; text-align: left;
          padding: 0; font-family: 'Nunito', sans-serif; font-weight: 600;
          transition: color 0.15s, padding-left 0.15s;
          text-decoration: none; display: block;
        }
        .ft-link:hover { color: #ff9a7a; padding-left: 4px; }

        /* ── divider ── */
        .ft-divider {
          height: 1px;
          background: rgba(255,255,255,0.08);
          margin: 0 32px;
        }

        /* ── bottom bar ── */
        .ft-bottom {
          max-width: 1180px; margin: 0 auto;
          padding: 18px 32px;
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 10px;
        }
        .ft-copy {
          font-size: 0.78rem; color: rgba(255,255,255,0.35);
        }
        .ft-badges { display: flex; gap: 8px; flex-wrap: wrap; }
        .ft-badge {
          font-size: 0.67rem; font-weight: 800; letter-spacing: 0.06em;
          text-transform: uppercase; padding: 4px 10px; border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.4);
        }

        @media (max-width: 820px) {
          .ft-main { grid-template-columns: 1fr 1fr; }
          .ft-brand { grid-column: 1 / -1; }
        }
        @media (max-width: 520px) {
          .ft-main { grid-template-columns: 1fr; gap: 28px; padding: 36px 20px 28px; }
          .ft-cta-strip { padding: 16px 20px; }
          .ft-bottom { padding: 14px 20px; flex-direction: column; align-items: flex-start; }
          .ft-divider { margin: 0 20px; }
        }
      `}</style>

      <footer className="ft-root">
        {/* Admission CTA strip */}
        <div className="ft-cta-strip">
          <div className="ft-cta-text">
            🎓 Admissions Open for 2026–27!{" "}
            <span>Early bird discount up to 50% — limited seats available.</span>
          </div>
          <button className="ft-cta-btn" onClick={() => go("/admissions", "apply")}>
            Apply Now →
          </button>
        </div>

        {/* Main grid */}
        <div className="ft-main">

          {/* Brand */}
          <div className="ft-brand">
            <div className="ft-brand-logo">
              <img src={logoImg} alt="NVB Logo" className="ft-logo-img" />
              <div>
                <div className="ft-logo-name">NVB Public School</div>
                <div className="ft-logo-sub">New Vidya Bharti Public School</div>
              </div>
            </div>
            <p className="ft-tagline">
              Nurturing young minds since 1999 at VPO Dhamar, Rohtak.
              Quality education, strong values, and a community that cares.
            </p>
            <div className="ft-contact-list">
              <div className="ft-contact-item">
                <span>📍</span>
                <span>VPO Dhamar, Rohtak, Haryana – 124001</span>
              </div>
              <div className="ft-contact-item">
                <span>📞</span>
                <span>
                  <a href="tel:8199903200">8199903200</a>
                  {" / "}
                  <a href="tel:9416228207">9416228207</a>
                </span>
              </div>
              <div className="ft-contact-item">
                <span>✉️</span>
                <a href="mailto:nvbpublicschool@gmail.com">nvbpublicschool@gmail.com</a>
              </div>
              <div className="ft-contact-item">
                <span>🌐</span>
                <a href="https://www.nvbpublicschool.com" target="_blank" rel="noreferrer">
                  www.nvbpublicschool.com
                </a>
              </div>
              <div className="ft-contact-item">
                <span>🕐</span>
                <span>Mon – Sat &nbsp;·&nbsp; 9:00 AM – 3:00 PM</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {LINKS.map(col => (
            <div key={col.heading}>
              <div className="ft-col-head">{col.heading}</div>
              <div className="ft-link-list">
                {col.items.map(item => (
                  <button
                    key={item.label}
                    className="ft-link"
                    onClick={() => go(item.path, item.tab)}
                  >
                    › {item.label}
                  </button>
                ))}
              </div>
            </div>
          ))}

        </div>

        <div className="ft-divider" />

        {/* Bottom bar */}
        <div className="ft-bottom">
          <span className="ft-copy">
            © {new Date().getFullYear()} New Vidya Bharti Public School, Dhamar, Rohtak. All rights reserved.
          </span>
          <div className="ft-badges">
            <span className="ft-badge">CBSE Affiliated</span>
            <span className="ft-badge">Est. 1999</span>
            <span className="ft-badge">Silver Jubilee</span>
          </div>
        </div>
      </footer>
    </>
  );
}