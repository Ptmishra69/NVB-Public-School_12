import { useEffect, useRef, useState } from "react";

const discountOffers = [
  { deadline: "25th February", off: "50%", color: "#2347c5" },
  { deadline: "10th March", off: "40%", color: "#0097a7" },
  { deadline: "20th March", off: "30%", color: "#00897b" },
  { deadline: "30th March", off: "20%", color: "#388e3c" },
];

const stats = [
  { value: "1000+", label: "Students Enrolled" },
  { value: "50+", label: "Expert Faculty" },
  { value: "25+", label: "Years of Excellence" },
  { value: "100%", label: "Safe Campus" },
];

// Floating animated particles (CSS-only via inline keyframes)
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: 6 + Math.random() * 14,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  delay: `${Math.random() * 6}s`,
  duration: `${7 + Math.random() * 8}s`,
  opacity: 0.06 + Math.random() * 0.1,
}));

export default function HeroSection() {
  const [activeOffer, setActiveOffer] = useState(0);
  const [visible, setVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Cycle through discount offers
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveOffer((p) => (p + 1) % discountOffers.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800;900&family=Nunito:wght@400;500;600;700;800&display=swap');

        :root {
          --navy: #1a2e6e;
          --royal: #2347c5;
          --sky: #38b6ff;
          --gold: #ffc107;
          --orange: #ff7043;
          --white: #ffffff;
          --light: #f0f6ff;
        }

        /* ────────────── HERO WRAPPER ────────────── */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: #0d1b4b;
          font-family: 'Nunito', sans-serif;
        }

        /* ── Layered background ── */
        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        /* Real school photo via Unsplash (classroom / students studying) */
        .hero-bg-img {
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&auto=format&fit=crop&q=80');
          background-size: cover;
          background-position: center top;
          opacity: 0.18;
          filter: saturate(0.6);
        }

        /* Deep navy gradient overlay */
        .hero-bg-gradient {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(120deg,
              rgba(13,27,75,0.97) 0%,
              rgba(13,27,75,0.82) 45%,
              rgba(13,27,75,0.55) 75%,
              rgba(13,27,75,0.75) 100%
            );
        }

        /* Subtle mesh blob 1 */
        .hero-blob-1 {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(35,71,197,0.22) 0%, transparent 70%);
          top: -120px;
          right: -80px;
          animation: blobFloat1 12s ease-in-out infinite;
        }
        /* Blob 2 */
        .hero-blob-2 {
          position: absolute;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(56,182,255,0.13) 0%, transparent 70%);
          bottom: 60px;
          left: 10%;
          animation: blobFloat2 15s ease-in-out infinite;
        }
        /* Blob 3 (gold accent) */
        .hero-blob-3 {
          position: absolute;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,193,7,0.08) 0%, transparent 70%);
          top: 40%;
          left: 38%;
          animation: blobFloat1 18s ease-in-out infinite reverse;
        }

        @keyframes blobFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -20px) scale(1.05); }
          66% { transform: translate(-15px, 15px) scale(0.97); }
        }
        @keyframes blobFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-25px, -30px) scale(1.08); }
        }

        /* Floating geometric shapes */
        .hero-grid-lines {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(56,182,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56,182,255,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        /* Particle dots */
        .particle {
          position: absolute;
          border-radius: 50%;
          background: var(--sky);
          animation: particleDrift linear infinite;
          pointer-events: none;
        }
        @keyframes particleDrift {
          0%   { transform: translateY(0px) rotate(0deg); opacity: var(--op); }
          50%  { transform: translateY(-28px) rotate(180deg); opacity: calc(var(--op) * 0.5); }
          100% { transform: translateY(0px) rotate(360deg); opacity: var(--op); }
        }

        /* ── Diagonal right panel (image showcase) ── */
        .hero-img-panel {
          position: absolute;
          right: 0;
          top: 0;
          bottom: 0;
          width: 44%;
          clip-path: polygon(12% 0, 100% 0, 100% 100%, 0% 100%);
          overflow: hidden;
          z-index: 1;
        }
        .hero-img-panel img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          filter: brightness(0.75) saturate(0.85);
          transform: scale(1.03);
          transition: transform 8s ease;
        }
        .hero-img-panel:hover img {
          transform: scale(1.07);
        }
        /* Overlay on image panel */
        .hero-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(13,27,75,0.55) 0%, rgba(13,27,75,0.15) 60%);
        }

        /* ── CONTENT ── */
        .hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 40px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }

        .hero-left {
          max-width: 620px;
        }

        /* Eyebrow tag */
        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(56,182,255,0.12);
          border: 1px solid rgba(56,182,255,0.3);
          color: var(--sky);
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 6px 16px;
          border-radius: 100px;
          margin-bottom: 24px;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.6s ease 0.1s;
        }
        .hero-eyebrow.show { opacity: 1; transform: translateY(0); }
        .eyebrow-dot {
          width: 7px;
          height: 7px;
          background: var(--sky);
          border-radius: 50%;
          animation: blinkDot 1.5s ease-in-out infinite;
        }
        @keyframes blinkDot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }

        /* Main headline */
        .hero-headline {
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: clamp(2.4rem, 5vw, 3.8rem);
          line-height: 1.08;
          color: white;
          margin-bottom: 20px;
          opacity: 0;
          transform: translateY(28px);
          transition: all 0.7s ease 0.25s;
        }
        .hero-headline.show { opacity: 1; transform: translateY(0); }
        .headline-accent {
          color: var(--gold);
          position: relative;
          display: inline-block;
        }
        .headline-accent::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, var(--gold), var(--orange));
          border-radius: 4px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.8s ease 0.9s;
        }
        .headline-accent.show::after { transform: scaleX(1); }

        /* Subheadline */
        .hero-sub {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.72);
          line-height: 1.7;
          max-width: 500px;
          margin-bottom: 36px;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.6s ease 0.4s;
        }
        .hero-sub.show { opacity: 1; transform: translateY(0); }

        /* CTA buttons */
        .hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 48px;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.6s ease 0.55s;
        }
        .hero-ctas.show { opacity: 1; transform: translateY(0); }

        .btn-primary {
          font-family: 'Baloo 2', cursive;
          font-weight: 700;
          font-size: 1rem;
          color: white;
          background: linear-gradient(135deg, var(--orange) 0%, #e53935 100%);
          padding: 14px 32px;
          border-radius: 100px;
          text-decoration: none;
          box-shadow: 0 6px 24px rgba(255,112,67,0.4);
          transition: all 0.25s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 32px rgba(255,112,67,0.5);
        }
        .btn-primary .arrow {
          transition: transform 0.2s;
        }
        .btn-primary:hover .arrow { transform: translateX(4px); }

        .btn-secondary {
          font-family: 'Baloo 2', cursive;
          font-weight: 700;
          font-size: 1rem;
          color: white;
          background: rgba(255,255,255,0.08);
          border: 1.5px solid rgba(255,255,255,0.25);
          padding: 14px 28px;
          border-radius: 100px;
          text-decoration: none;
          backdrop-filter: blur(8px);
          transition: all 0.25s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .btn-secondary:hover {
          background: rgba(255,255,255,0.15);
          border-color: rgba(255,255,255,0.5);
          transform: translateY(-2px);
        }

        /* Stats row */
        .hero-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 32px;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.6s ease 0.7s;
        }
        .hero-stats.show { opacity: 1; transform: translateY(0); }
        .stat-item {
          display: flex;
          flex-direction: column;
        }
        .stat-value {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.8rem;
          color: white;
          line-height: 1;
        }
        .stat-label {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.5);
          font-weight: 600;
          letter-spacing: 0.5px;
          margin-top: 2px;
        }
        .stat-divider {
          width: 1px;
          background: rgba(255,255,255,0.12);
          align-self: stretch;
        }

        /* ── Admission Card (floating) ── */
        .admission-card {
          position: absolute;
          right: 40px;
          bottom: 60px;
          z-index: 10;
          background: white;
          border-radius: 20px;
          padding: 22px 26px;
          width: 300px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3), 0 4px 16px rgba(35,71,197,0.2);
          animation: cardFloat 4s ease-in-out infinite;
          opacity: 0;
          transition: opacity 0.7s ease 0.9s;
        }
        .admission-card.show { opacity: 1; }
        @keyframes cardFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }
        .card-icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, var(--royal), var(--sky));
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          flex-shrink: 0;
        }
        .card-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 0.95rem;
          color: var(--navy);
          line-height: 1.2;
        }
        .card-subtitle {
          font-size: 0.7rem;
          color: #778;
          font-weight: 600;
        }

        .offer-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 12px;
          border-radius: 10px;
          margin-bottom: 6px;
          transition: background 0.4s;
          font-size: 0.82rem;
        }
        .offer-row.current {
          background: #f0f6ff;
          outline: 2px solid #2347c5;
        }
        .offer-pct {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.1rem;
        }
        .offer-deadline {
          color: #556;
          font-weight: 600;
        }
        .offer-off-label {
          font-size: 0.7rem;
          font-weight: 700;
          color: #aab;
          letter-spacing: 0.5px;
        }

        .card-free-badge {
          margin-top: 12px;
          background: linear-gradient(90deg, #fff3e0, #ffe0b2);
          border: 1.5px solid var(--gold);
          border-radius: 10px;
          padding: 8px 12px;
          text-align: center;
          font-family: 'Baloo 2', cursive;
          font-weight: 700;
          color: #e65100;
          font-size: 0.85rem;
        }

        /* ── Location pill ── */
        .location-pill {
          position: absolute;
          left: 40px;
          bottom: 30px;
          z-index: 10;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          border-radius: 100px;
          padding: 8px 18px 8px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: rgba(255,255,255,0.75);
          font-size: 0.82rem;
          font-weight: 600;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.6s ease 1.1s;
        }
        .location-pill.show { opacity: 1; transform: translateY(0); }
        .location-icon {
          width: 28px;
          height: 28px;
          background: linear-gradient(135deg, var(--royal), var(--sky));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          flex-shrink: 0;
        }

        /* ── Scroll hint ── */
        .scroll-hint {
          position: absolute;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          color: rgba(255,255,255,0.35);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }
        .scroll-mouse {
          width: 22px;
          height: 34px;
          border: 2px solid rgba(255,255,255,0.2);
          border-radius: 11px;
          display: flex;
          justify-content: center;
          padding-top: 5px;
        }
        .scroll-wheel {
          width: 3px;
          height: 6px;
          background: rgba(255,255,255,0.4);
          border-radius: 2px;
          animation: scrollWheel 1.8s ease-in-out infinite;
        }
        @keyframes scrollWheel {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(10px); opacity: 0; }
        }

        /* ── Responsive ── */
        @media (max-width: 900px) {
          .hero-img-panel { display: none; }
          .hero-content { padding: 60px 24px; }
          .admission-card { right: 16px; bottom: 80px; width: 260px; }
          .location-pill { display: none; }
        }
        @media (max-width: 600px) {
          .admission-card { display: none; }
          .hero-ctas { flex-direction: column; }
          .btn-primary, .btn-secondary { justify-content: center; }
          .hero-stats { gap: 20px; }
        }
      `}</style>

      <section className="hero" ref={heroRef}>
        {/* ── Background Layers ── */}
        <div className="hero-bg">
          <div className="hero-bg-img" />
          <div className="hero-bg-gradient" />
          <div className="hero-grid-lines" />
          <div className="hero-blob-1" />
          <div className="hero-blob-2" />
          <div className="hero-blob-3" />

          {/* Animated particles */}
          {PARTICLES.map((p) => (
            <div
              key={p.id}
              className="particle"
              style={{
                width: p.size,
                height: p.size,
                left: p.left,
                top: p.top,
                "--op": p.opacity,
                opacity: p.opacity,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>

        {/* ── Right Image Panel ── */}
        <div className="hero-img-panel">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=80"
            alt="Students learning in a bright modern classroom"
          />
          <div className="hero-img-overlay" />
        </div>

        {/* ── Main Content ── */}
        <div className="hero-content">
          <div className="hero-left">
            {/* Eyebrow */}
            <div className={`hero-eyebrow ${visible ? "show" : ""}`}>
              <span className="eyebrow-dot" />
              Admissions Open · Session 2026–27
            </div>

            {/* Headline */}
            <h1 className={`hero-headline ${visible ? "show" : ""}`}>
              Nurturing Minds,{" "}
              <span className={`headline-accent ${visible ? "show" : ""}`}>
                Building Futures
              </span>
              <br />
              at NVB Public School
            </h1>

            {/* Subheading */}
            <p className={`hero-sub ${visible ? "show" : ""}`}>
              A centre of academic excellence in Rohtak offering innovative learning,
              modern facilities, and holistic character development — from Pre-Primary
              to Class 12.
            </p>

            {/* CTA Buttons */}
            <div className={`hero-ctas ${visible ? "show" : ""}`}>
              <a href="#apply" className="btn-primary">
                Apply for Admission
                <span className="arrow">→</span>
              </a>
              <a href="#about" className="btn-secondary">
                🎓 Explore School
              </a>
            </div>

            {/* Stats */}
            <div className={`hero-stats ${visible ? "show" : ""}`}>
              {stats.map((s, i) => (
                <>
                  <div className="stat-item" key={s.label}>
                    <span className="stat-value">{s.value}</span>
                    <span className="stat-label">{s.label}</span>
                  </div>
                  {i < stats.length - 1 && <div className="stat-divider" key={`d${i}`} />}
                </>
              ))}
            </div>
          </div>
        </div>

        {/* ── Floating Admission Card ── */}
        <div className={`admission-card ${visible ? "show" : ""}`}>
          <div className="card-header">
            <div className="card-icon">🎉</div>
            <div>
              <div className="card-title">Special Admission Offers</div>
              <div className="card-subtitle">Session 2026–27 · VPO Dhamar, Rohtak</div>
            </div>
          </div>

          {discountOffers.map((offer, i) => (
            <div
              className={`offer-row ${i === activeOffer ? "current" : ""}`}
              key={offer.deadline}
            >
              <div>
                <div className="offer-off-label">UP TO</div>
                <div className="offer-pct" style={{ color: offer.color }}>
                  {offer.off} OFF
                </div>
              </div>
              <div className="offer-deadline">Till {offer.deadline}</div>
            </div>
          ))}

          <div className="card-free-badge">
            🌟 Admission FREE for New Students
          </div>
        </div>

        {/* ── Location pill ── */}
        <div className={`location-pill ${visible ? "show" : ""}`}>
          <div className="location-icon">📍</div>
          VPO Dhamar, Rohtak, Haryana
        </div>

        {/* ── Scroll hint ── */}
        <div className="scroll-hint">
          <div className="scroll-mouse">
            <div className="scroll-wheel" />
          </div>
          Scroll
        </div>
      </section>
    </>
  );
}
