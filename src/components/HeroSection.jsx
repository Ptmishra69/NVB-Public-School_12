import { useEffect, useRef, useState } from "react";
import campusImg from "./images/campus_hero.jpg";
import schoolLogo from "./images/logo_nobg.png";

/* ── navbar height constant (strip 36px + bar 68px) ── */
const NAV_H = 104;

const stats = [
  { value: "1000+", label: "Students Enrolled" },
  { value: "50+",   label: "Expert Faculty"     },
  { value: "10+",   label: "Years of Excellence"},
  { value: "100%",  label: "Safe Campus"        },
];

const OFFERS = [
  { deadline: "25th Feb",  off: "50%", color: "#e53935" },
  { deadline: "10th Mar",  off: "40%", color: "#e65100" },
  { deadline: "20th Mar",  off: "30%", color: "#1565c0" },
  { deadline: "30th Mar",  off: "20%", color: "#2e7d32" },
];

const FEATURES = [
  { icon: "📚", text: "CBSE Curriculum" },
  { icon: "🔬", text: "Smart Labs"      },
  { icon: "🏆", text: "Award-Winning"  },
  { icon: "🚌", text: "Safe Transport" },
];

export default function HeroSection() {
  const [visible,     setVisible]     = useState(false);
  const [offerIdx,    setOfferIdx]    = useState(0);
  const [imgLoaded,   setImgLoaded]   = useState(false);

  /* Trigger entrance animations */
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  /* Cycle discount offers */
  useEffect(() => {
    const id = setInterval(() => setOfferIdx(i => (i + 1) % OFFERS.length), 3200);
    return () => clearInterval(id);
  }, []);

  const offer = OFFERS[offerIdx];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;500;600;700;800&display=swap');

        :root {
          --navy:   #0f1d4a;
          --royal:  #2347c5;
          --sky:    #38b6ff;
          --gold:   #ffc107;
          --orange: #ff6b35;
          --white:  #ffffff;
          --nav-h:  ${NAV_H}px;
        }

        /* ── section sits below fixed navbar ── */
        .hero-section {
          position: relative;
          min-height: calc(100vh - var(--nav-h));
          /* Push content below the navbar */
          margin-top: var(--nav-h);
          display: flex;
          align-items: stretch;
          overflow: hidden;
          font-family: 'Nunito', sans-serif;
          background: var(--navy);
        }

        /* ── LEFT PANEL – content ── */
        .hero-left {
          position: relative;
          z-index: 2;
          flex: 0 0 54%;
          display: flex;
          align-items: center;
          padding: 60px 52px 60px 60px;
          background: linear-gradient(
            135deg,
            #0b163a 0%,
            #0f1d4a 55%,
            #152966 100%
          );
        }

        /* Subtle dot grid on left */
        .hero-left::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(56,182,255,0.08) 1.5px, transparent 1.5px);
          background-size: 30px 30px;
          pointer-events: none;
        }

        /* Glowing orb top-left */
        .hero-orb {
          position: absolute;
          width: 420px; height: 420px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(35,71,197,0.22) 0%, transparent 70%);
          top: -120px; left: -100px;
          pointer-events: none;
        }

        .hero-left-inner {
          position: relative;
          z-index: 1;
          max-width: 560px;
        }

        /* ── Eyebrow pill ── */
        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(56,182,255,0.12);
          border: 1px solid rgba(56,182,255,0.28);
          color: var(--sky);
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 6px 16px;
          border-radius: 100px;
          margin-bottom: 22px;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.55s ease 0.05s, transform 0.55s ease 0.05s;
        }
        .hero-eyebrow.show { opacity: 1; transform: translateY(0); }
        .eyebrow-pulse {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--sky);
          animation: blink 1.6s ease-in-out infinite;
        }
        @keyframes blink {
          0%,100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.3; transform: scale(0.6); }
        }

        /* ── Headline ── */
        .hero-headline {
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: clamp(2rem, 3.6vw, 3.1rem);
          line-height: 1.12;
          color: #fff;
          margin-bottom: 18px;
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.6s ease 0.18s, transform 0.6s ease 0.18s;
        }
        .hero-headline.show { opacity: 1; transform: translateY(0); }
        .hl-accent {
          background: linear-gradient(90deg, var(--sky), var(--gold));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline;
        }

        /* ── Sub text ── */
        .hero-sub {
          font-size: 0.97rem;
          color: rgba(255,255,255,0.62);
          line-height: 1.72;
          margin-bottom: 26px;
          max-width: 480px;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s;
        }
        .hero-sub.show { opacity: 1; transform: translateY(0); }

        /* ── Feature tags ── */
        .hero-features {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 30px;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.55s ease 0.38s, transform 0.55s ease 0.38s;
        }
        .hero-features.show { opacity: 1; transform: translateY(0); }
        .feat-tag {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.85);
          font-size: 0.78rem;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 100px;
          transition: background 0.2s, border-color 0.2s;
        }
        .feat-tag:hover {
          background: rgba(56,182,255,0.12);
          border-color: rgba(56,182,255,0.3);
        }

        /* ── CTA buttons ── */
        .hero-ctas {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 40px;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.6s ease 0.44s, transform 0.6s ease 0.44s;
        }
        .hero-ctas.show { opacity: 1; transform: translateY(0); }

        .btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'Baloo 2', cursive;
          font-weight: 800; font-size: 0.95rem;
          color: #fff;
          background: linear-gradient(135deg, var(--orange), #e53935);
          padding: 13px 30px;
          border-radius: 100px;
          text-decoration: none;
          box-shadow: 0 6px 22px rgba(255,107,53,0.42);
          transition: transform 0.22s, box-shadow 0.22s, filter 0.22s;
          white-space: nowrap;
        }
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(255,107,53,0.52);
          filter: brightness(1.06);
        }
        .btn-primary .btn-arrow { transition: transform 0.2s; }
        .btn-primary:hover .btn-arrow { transform: translateX(4px); }

        .btn-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'Baloo 2', cursive;
          font-weight: 800; font-size: 0.95rem;
          color: #fff;
          background: rgba(255,255,255,0.07);
          border: 1.5px solid rgba(255,255,255,0.22);
          padding: 12px 26px;
          border-radius: 100px;
          text-decoration: none;
          backdrop-filter: blur(10px);
          transition: background 0.22s, border-color 0.22s, transform 0.22s;
          white-space: nowrap;
        }
        .btn-secondary:hover {
          background: rgba(255,255,255,0.13);
          border-color: rgba(255,255,255,0.4);
          transform: translateY(-2px);
        }

        /* ── Stats row ── */
        .hero-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 0;
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 28px;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.6s ease 0.56s, transform 0.6s ease 0.56s;
        }
        .hero-stats.show { opacity: 1; transform: translateY(0); }
        .stat-item {
          flex: 1;
          min-width: 90px;
          padding: 0 20px 0 0;
          border-right: 1px solid rgba(255,255,255,0.1);
          margin-right: 20px;
        }
        .stat-item:last-child { border-right: none; margin-right: 0; padding-right: 0; }
        .stat-value {
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: 1.95rem;
          color: #fff;
          line-height: 1;
          margin-bottom: 3px;
        }
        .stat-label {
          font-size: 0.7rem;
          color: rgba(255,255,255,0.45);
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        /* ── RIGHT PANEL – campus image ── */
        .hero-right {
          position: relative;
          flex: 0 0 46%;
          overflow: hidden;
        }

        /* Diagonal clip on left edge of image panel */
        .hero-right::before {
          content: '';
          position: absolute;
          top: 0; bottom: 0;
          left: -1px;
          width: 80px;
          background: linear-gradient(to right, #0f1d4a, transparent);
          z-index: 3;
          pointer-events: none;
        }

        .hero-campus-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 30%;
          transform: scale(1.04);
          transition: transform 10s ease, opacity 0.8s ease;
          display: block;
          opacity: 0;
        }
        .hero-campus-img.loaded {
          opacity: 1;
          transform: scale(1);
        }

        /* Dark overlay on photo for contrast */
        .hero-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(10,20,60,0.25) 0%,
            rgba(10,20,60,0.12) 50%,
            rgba(10,20,60,0.5) 100%
          );
          z-index: 1;
        }

        /* ── Floating admission card ── */
        .admission-card {
          position: absolute;
          bottom: 36px;
          right: 28px;
          z-index: 4;
          background: rgba(8,16,48,0.82);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 16px;
          padding: 18px 22px;
          min-width: 220px;
          box-shadow: 0 12px 40px rgba(0,0,0,0.35);
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.6s ease 0.75s, transform 0.6s ease 0.75s;
        }
        .admission-card.show { opacity: 1; transform: translateY(0); }
        .ac-label {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--sky);
          margin-bottom: 6px;
        }
        .ac-offer {
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: 1.7rem;
          line-height: 1;
          transition: color 0.4s ease;
          margin-bottom: 2px;
        }
        .ac-deadline {
          font-size: 0.72rem;
          color: rgba(255,255,255,0.55);
          font-weight: 600;
        }
        .ac-divider {
          height: 1px;
          background: rgba(255,255,255,0.1);
          margin: 10px 0;
        }
        .ac-free {
          font-size: 0.8rem;
          color: #a5f3a5;
          font-weight: 700;
        }

        /* ── Location badge (top of right panel) ── */
        .location-badge {
          position: absolute;
          top: 28px;
          right: 24px;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(8,16,48,0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 100px;
          padding: 7px 14px;
          font-size: 0.74rem;
          font-weight: 700;
          color: rgba(255,255,255,0.8);
          opacity: 0;
          transform: translateY(-10px);
          transition: opacity 0.5s ease 0.65s, transform 0.5s ease 0.65s;
        }
        .location-badge.show { opacity: 1; transform: translateY(0); }
        .loc-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #4caf50;
          box-shadow: 0 0 6px rgba(76,175,80,0.8);
          animation: locPulse 2s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes locPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(76,175,80,0.5); }
          50%      { box-shadow: 0 0 0 6px rgba(76,175,80,0); }
        }

        /* ── Scroll indicator ── */
        .scroll-hint {
          position: absolute;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          color: rgba(255,255,255,0.35);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          opacity: 0;
          animation: fadeInHint 1s ease 1.4s forwards;
        }
        @keyframes fadeInHint {
          to { opacity: 1; }
        }
        .scroll-mouse {
          width: 22px; height: 34px;
          border: 2px solid rgba(255,255,255,0.2);
          border-radius: 12px;
          display: flex;
          justify-content: center;
          padding-top: 5px;
        }
        .scroll-wheel {
          width: 3px; height: 7px;
          background: rgba(255,255,255,0.4);
          border-radius: 3px;
          animation: scrollWheel 1.8s ease-in-out infinite;
        }
        @keyframes scrollWheel {
          0%   { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(10px); opacity: 0; }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .hero-section {
            flex-direction: column;
            min-height: calc(100vh - var(--nav-h));
          }
          .hero-left {
            flex: none;
            padding: 48px 28px 44px;
          }
          .hero-right {
            flex: none;
            height: 300px;
          }
          .hero-right::before { display: none; }
          .admission-card { display: none; }
        }
        @media (max-width: 600px) {
          .hero-left { padding: 36px 20px 36px; }
          .hero-headline { font-size: 1.75rem; }
          .hero-ctas { flex-direction: column; }
          .btn-primary, .btn-secondary { justify-content: center; text-align: center; }
          .hero-stats { gap: 16px 0; }
          .stat-item { min-width: 80px; }
          .hero-right { height: 220px; }
          .scroll-hint { display: none; }
        }
      `}</style>

      <section className="hero-section" id="home">

        {/* ════════════ LEFT — Content ════════════ */}
        <div className="hero-left">
          <div className="hero-orb" />

          <div className="hero-left-inner">

            {/* Eyebrow */}
            <div className={`hero-eyebrow${visible ? " show" : ""}`}>
              <span className="eyebrow-pulse" />
              Admissions Open · Session 2026–27
            </div>

            {/* Headline */}
            <h1 className={`hero-headline${visible ? " show" : ""}`}>
              Nurturing Minds,{" "}
              <span className="hl-accent">Building Futures</span>
              <br />at NVB Public School
            </h1>

            {/* Sub */}
            <p className={`hero-sub${visible ? " show" : ""}`}>
              A centre of academic excellence at VPO Dhamar, Rohtak — where
              every child grows with knowledge, values, and confidence to face
              a dynamic world.
            </p>

            {/* Feature tags */}
            <div className={`hero-features${visible ? " show" : ""}`}>
              {FEATURES.map((f) => (
                <span key={f.text} className="feat-tag">
                  <span>{f.icon}</span> {f.text}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className={`hero-ctas${visible ? " show" : ""}`}>
              <a
                className="btn-primary"
                href="#apply"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                🎓 Apply Now
                <span className="btn-arrow">→</span>
              </a>
              <a
                className="btn-secondary"
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                🏫 Explore School
              </a>
            </div>

            {/* Stats */}
            <div className={`hero-stats${visible ? " show" : ""}`}>
              {stats.map((s) => (
                <div key={s.label} className="stat-item">
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll hint (bottom-center of left panel) */}
          <div className="scroll-hint">
            <div className="scroll-mouse">
              <div className="scroll-wheel" />
            </div>
            Scroll
          </div>
        </div>

        {/* ════════════ RIGHT — Campus Image ════════════ */}
        <div className="hero-right">
          <img
            className={`hero-campus-img${imgLoaded ? " loaded" : ""}`}
            src={campusImg}
            alt="NVB Public School Campus — aerial view"
            onLoad={() => setImgLoaded(true)}
          />
          <div className="hero-img-overlay" />

          {/* Location badge */}
          <div className={`location-badge${visible ? " show" : ""}`}>
            <span className="loc-dot" />
            📍 VPO Dhamar, Rohtak
          </div>

          {/* Floating admission discount card */}
          <div className={`admission-card${visible ? " show" : ""}`}>
            <div className="ac-label">🎉 Limited Time Offer</div>
            <div className="ac-offer" style={{ color: offer.color }}>
              {offer.off} OFF
            </div>
            <div className="ac-deadline">
              Valid till {offer.deadline}
            </div>
            <div className="ac-divider" />
            <div className="ac-free">✅ Admission FREE for new students</div>
          </div>
        </div>

      </section>
    </>
  );
}
