import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const missionPoints = [
  {
    icon: "📚",
    title: "Academic Rigour",
    desc: "Deliver a rigorous and well-structured curriculum that promotes academic achievement and conceptual clarity.",
  },
  {
    icon: "💡",
    title: "Critical Thinking",
    desc: "Cultivate critical thinking, creativity, and problem-solving skills through innovative teaching methodologies.",
  },
  {
    icon: "🤝",
    title: "Core Values",
    desc: "Instill integrity, discipline, empathy, and respect as foundational values in every learner.",
  },
  {
    icon: "🛡️",
    title: "Safe & Inclusive",
    desc: "Provide a safe, inclusive, and technologically enriched learning environment for all students.",
  },
  {
    icon: "🏆",
    title: "Leadership & Collaboration",
    desc: "Encourage leadership, collaboration, and social responsibility through co-curricular and community activities.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Parent Partnership",
    desc: "Build strong partnerships with parents and stakeholders to ensure overall growth and well-being of students.",
  },
];

const overviewStats = [
  { icon: "🎓", value: "Pre-Primary", label: "to Class 12" },
  { icon: "🏫", value: "Modern", label: "Campus & Labs" },
  { icon: "📡", value: "Digital", label: "Smart Classrooms" },
  { icon: "🔒", value: "CCTV", label: "Secure Campus" },
  { icon: "📖", value: "Library", label: "& Reading Room" },
  { icon: "⚽", value: "Sports", label: "& Activities" },
];

const overviewHighlights = [
  { label: "Affiliation", value: "CBSE / State Board Aligned" },
  { label: "Location", value: "VPO Dhamar, Rohtak, Haryana" },
  { label: "Session", value: "2026 – 2027" },
  { label: "Classes", value: "Pre-Primary to Class 12" },
  { label: "Contact", value: "8199903200 / 9416228207" },
  { label: "Email", value: "nvbpublicschool@gmail.com" },
];

/* ─────────────────────────────────────────
   HOOK – simple scroll-into-view trigger
───────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ─────────────────────────────────────────
   SUB-PAGES
───────────────────────────────────────── */

/* ── 1. Vision & Mission ── */
function VisionMission({ inView }) {
  return (
    <div className="tab-panel">
      {/* Vision block */}
      <div className={`vm-vision-wrap fade-up ${inView ? "show" : ""}`} style={{ "--d": "0.1s" }}>
        <div className="vm-section-label">
          <span className="label-dot" style={{ background: "#ffc107" }} />
          Our Vision
        </div>
        <div className="vm-vision-card">
          <div className="vm-vision-bg-quote">"</div>
          <div className="vm-vision-icon">🌟</div>
          <p className="vm-vision-text">
            To be a centre of academic excellence that nurtures intellectual curiosity,
            ethical values, and holistic development, preparing students to excel in a
            dynamic and evolving global environment.
          </p>
          <div className="vm-vision-stripe" />
        </div>
      </div>

      {/* Mission heading */}
      <div className={`vm-section-label fade-up ${inView ? "show" : ""}`} style={{ "--d": "0.2s", marginTop: "48px" }}>
        <span className="label-dot" style={{ background: "#38b6ff" }} />
        Our Mission
      </div>

      {/* Mission grid */}
      <div className="mission-grid">
        {missionPoints.map((m, i) => (
          <div
            key={m.title}
            className={`mission-card fade-up ${inView ? "show" : ""}`}
            style={{ "--d": `${0.25 + i * 0.1}s` }}
          >
            <div className="mission-icon">{m.icon}</div>
            <h4 className="mission-title">{m.title}</h4>
            <p className="mission-desc">{m.desc}</p>
            <div className="mission-card-bar" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 2. Principal's Message ── */
function PrincipalMessage({ inView }) {
  return (
    <div className="tab-panel pm-panel">
      {/* Left – photo + card */}
      <div className={`pm-left fade-left ${inView ? "show" : ""}`} style={{ "--d": "0.1s" }}>
        <div className="pm-photo-wrap">
          <img
            src="https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=500&auto=format&fit=crop&q=80"
            alt="School Principal"
            className="pm-photo"
          />
          <div className="pm-photo-ring" />
          <div className="pm-photo-badge">
            <span>🎓</span> Principal
          </div>
        </div>

        {/* Info card below photo */}
        <div className="pm-info-card">
          <div className="pm-info-name">Dr. [Principal Name]</div>
          <div className="pm-info-sub">M.Ed., Ph.D. in Education</div>
          <div className="pm-info-divider" />
          <div className="pm-info-row"><span>📍</span> NVB Public School, Rohtak</div>
          <div className="pm-info-row"><span>📅</span> Session 2026–2027</div>
          <div className="pm-info-row"><span>✉️</span> nvbpublicschool@gmail.com</div>
        </div>
      </div>

      {/* Right – message */}
      <div className={`pm-right fade-up ${inView ? "show" : ""}`} style={{ "--d": "0.2s" }}>
        <div className="pm-eyebrow">
          <span className="label-dot" style={{ background: "#ff7043" }} />
          A Message from Our Principal
        </div>
        <h2 className="pm-heading">
          Dear Students, Parents &amp; Well-Wishers,
        </h2>

        <div className="pm-quote-bar" />

        <div className="pm-body">
          <p>
            Welcome to <strong>New Vidya Bharti Public School</strong> — a place where
            every child is valued, every dream is nurtured, and every achievement is
            celebrated. At NVB, we believe that education is not merely the
            accumulation of knowledge, but the illumination of the mind and
            enrichment of the soul.
          </p>
          <p>
            Our dedicated team of educators works tirelessly to create an environment
            where curiosity thrives, character is shaped, and confidence is built.
            We are committed to providing your child with a balanced education that
            blends academic rigour with co-curricular excellence and strong moral
            grounding.
          </p>
          <p>
            We embrace innovation in teaching while staying rooted in timeless values
            — integrity, empathy, discipline, and respect. Our modern infrastructure,
            digital classrooms, and experienced faculty ensure that every learner
            receives the attention and resources they deserve.
          </p>
          <p>
            I warmly invite all parents and students to partner with us in this
            journey of holistic development. Together, let us build a brighter future
            — one child at a time.
          </p>
        </div>

        <div className="pm-signature">
          <div className="pm-sig-line" />
          <div className="pm-sig-name">Dr. [Principal Name]</div>
          <div className="pm-sig-title">Principal, NVB Public School</div>
        </div>

        {/* Values chips */}
        <div className="pm-chips">
          {["Excellence", "Integrity", "Innovation", "Empathy", "Leadership"].map((c) => (
            <span key={c} className="pm-chip">{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── 3. School Overview ── */
function SchoolOverview({ inView }) {
  return (
    <div className="tab-panel so-panel">
      {/* Top intro */}
      <div className={`so-intro fade-up ${inView ? "show" : ""}`} style={{ "--d": "0.05s" }}>
        <div className="vm-section-label">
          <span className="label-dot" style={{ background: "#00c853" }} />
          Who We Are
        </div>
        <h2 className="so-heading">
          A School Built on Excellence,{" "}
          <span className="so-heading-accent">Heart & Vision</span>
        </h2>
        <p className="so-intro-text">
          New Vidya Bharti Public School (NVB Public School) is a premier institution
          located in VPO Dhamar, Rohtak, Haryana. We offer a comprehensive educational
          experience from Pre-Primary to Class 12, anchored in modern pedagogy,
          character development, and a safe, inclusive campus environment.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="so-two-col">
        {/* Left – image + stats */}
        <div className={`so-left fade-left ${inView ? "show" : ""}`} style={{ "--d": "0.15s" }}>
          <div className="so-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&auto=format&fit=crop&q=80"
              alt="NVB Public School campus"
              className="so-img"
            />
            <div className="so-img-overlay" />
            <div className="so-img-tag">
              <span>🏫</span> Our Campus · Rohtak
            </div>
          </div>

          {/* Stat grid */}
          <div className="so-stat-grid">
            {overviewStats.map((s, i) => (
              <div
                key={s.label}
                className={`so-stat fade-up ${inView ? "show" : ""}`}
                style={{ "--d": `${0.3 + i * 0.08}s` }}
              >
                <div className="so-stat-icon">{s.icon}</div>
                <div className="so-stat-val">{s.value}</div>
                <div className="so-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right – highlights + why */}
        <div className={`so-right fade-right ${inView ? "show" : ""}`} style={{ "--d": "0.2s" }}>
          {/* Quick facts */}
          <div className="so-facts-card">
            <div className="so-facts-header">
              <span>📋</span> Quick Facts
            </div>
            {overviewHighlights.map((h) => (
              <div className="so-fact-row" key={h.label}>
                <span className="so-fact-label">{h.label}</span>
                <span className="so-fact-value">{h.value}</span>
              </div>
            ))}
          </div>

          {/* Why NVB */}
          <div className="so-why-card">
            <div className="so-why-header">
              <span>✨</span> Why Choose NVB?
            </div>
            {[
              "Innovative Learning Programs tailored for every learner",
              "Safe & Supportive Community with CCTV surveillance",
              "Holistic Character Development beyond textbooks",
              "Modern Facilities — Labs, Library & Digital Classrooms",
              "Regular Parent–Teacher collaboration & progress tracking",
              "Career guidance and counselling from early classes",
            ].map((point, i) => (
              <div
                key={i}
                className={`so-why-point fade-up ${inView ? "show" : ""}`}
                style={{ "--d": `${0.4 + i * 0.07}s` }}
              >
                <div className="so-why-dot" />
                <p>{point}</p>
              </div>
            ))}
          </div>

          {/* Parent partnership */}
          <div className={`so-partnership fade-up ${inView ? "show" : ""}`} style={{ "--d": "0.85s" }}>
            <div className="so-partnership-icon">👨‍👩‍👧‍👦</div>
            <div>
              <div className="so-partnership-title">Parent Partnership</div>
              <p className="so-partnership-text">
                We believe parents are key partners in a child's journey. Regular
                parent-teacher meetings, progress reports, and open communication
                ensure transparency and lasting collaboration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
const TABS = [
  { id: "vision", label: "Vision & Mission", icon: "🌟" },
  { id: "principal", label: "Principal's Message", icon: "🎓" },
  { id: "overview", label: "School Overview", icon: "🏫" },
];

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState("vision");
  const [sectionRef, inView] = useInView(0.1);
  const [tabInView, setTabInView] = useState(false);

  // Re-trigger tab animations on switch
  useEffect(() => {
    setTabInView(false);
    const t = setTimeout(() => setTabInView(true), 60);
    return () => clearTimeout(t);
  }, [activeTab]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800;900&family=Nunito:wght@400;500;600;700;800&family=Lora:ital,wght@0,400;0,600;1,400;1,600&display=swap');

        :root {
          --navy: #1a2e6e;
          --royal: #2347c5;
          --sky: #38b6ff;
          --gold: #ffc107;
          --orange: #ff7043;
          --green: #00c853;
          --white: #ffffff;
          --light: #f0f6ff;
          --lighter: #f8faff;
          --text: #1a2236;
          --muted: #6b7a99;
        }

        /* ─── Section wrapper ─── */
        .about-section {
          background: var(--lighter);
          padding: 80px 0 100px;
          font-family: 'Nunito', sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* Background decoration */
        .about-bg-circle {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .about-bg-circle-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(35,71,197,0.05) 0%, transparent 70%);
          top: -150px; right: -100px;
        }
        .about-bg-circle-2 {
          width: 350px; height: 350px;
          background: radial-gradient(circle, rgba(255,193,7,0.06) 0%, transparent 70%);
          bottom: 0; left: -80px;
        }
        .about-bg-dots {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(35,71,197,0.06) 1.5px, transparent 1.5px);
          background-size: 32px 32px;
          pointer-events: none;
        }

        .about-inner {
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 32px;
          position: relative;
          z-index: 1;
        }

        /* ─── Section header ─── */
        .about-header {
          text-align: center;
          margin-bottom: 52px;
        }
        .about-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(35,71,197,0.08);
          border: 1px solid rgba(35,71,197,0.18);
          color: var(--royal);
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          padding: 6px 18px;
          border-radius: 100px;
          margin-bottom: 20px;
        }
        .about-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: clamp(2rem, 4vw, 3rem);
          color: var(--navy);
          margin-bottom: 14px;
          line-height: 1.1;
        }
        .about-title span { color: var(--royal); }
        .about-subtitle {
          color: var(--muted);
          font-size: 1rem;
          max-width: 520px;
          margin: 0 auto;
          line-height: 1.7;
        }

        /* ─── Tab bar ─── */
        .tab-bar {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 48px;
          flex-wrap: wrap;
        }
        .tab-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 26px;
          border-radius: 100px;
          font-family: 'Baloo 2', cursive;
          font-weight: 700;
          font-size: 0.92rem;
          cursor: pointer;
          border: 2px solid transparent;
          transition: all 0.25s ease;
          background: white;
          color: var(--muted);
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
        }
        .tab-btn:hover {
          color: var(--royal);
          border-color: rgba(35,71,197,0.2);
          transform: translateY(-1px);
        }
        .tab-btn.active {
          background: var(--navy);
          color: white;
          border-color: var(--navy);
          box-shadow: 0 6px 20px rgba(26,46,110,0.25);
          transform: translateY(-2px);
        }
        .tab-btn .tab-icon { font-size: 1.1rem; }

        /* ─── Tab panel container ─── */
        .tab-panel {
          animation: tabFadeIn 0.4s ease forwards;
        }
        @keyframes tabFadeIn {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ─── Fade animations ─── */
        .fade-up {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s ease var(--d, 0s), transform 0.6s ease var(--d, 0s);
        }
        .fade-up.show { opacity: 1; transform: translateY(0); }
        .fade-left {
          opacity: 0;
          transform: translateX(-30px);
          transition: opacity 0.65s ease var(--d, 0s), transform 0.65s ease var(--d, 0s);
        }
        .fade-left.show { opacity: 1; transform: translateX(0); }
        .fade-right {
          opacity: 0;
          transform: translateX(30px);
          transition: opacity 0.65s ease var(--d, 0s), transform 0.65s ease var(--d, 0s);
        }
        .fade-right.show { opacity: 1; transform: translateX(0); }

        /* ─── Shared label ─── */
        .vm-section-label {
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 800;
          font-size: 0.78rem;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--navy);
          margin-bottom: 20px;
        }
        .label-dot {
          width: 9px; height: 9px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* ════════════════════════════
           VISION & MISSION
        ════════════════════════════ */
        .vm-vision-wrap { margin-bottom: 10px; }

        .vm-vision-card {
          position: relative;
          background: linear-gradient(135deg, var(--navy) 0%, #1f3a8f 100%);
          border-radius: 24px;
          padding: 48px 52px;
          overflow: hidden;
          box-shadow: 0 12px 40px rgba(26,46,110,0.2);
        }
        .vm-vision-bg-quote {
          position: absolute;
          top: -20px; left: 24px;
          font-family: 'Lora', serif;
          font-size: 14rem;
          color: rgba(255,255,255,0.04);
          line-height: 1;
          pointer-events: none;
          user-select: none;
        }
        .vm-vision-icon {
          font-size: 2.8rem;
          margin-bottom: 20px;
          display: block;
        }
        .vm-vision-text {
          font-family: 'Lora', serif;
          font-size: clamp(1.05rem, 2vw, 1.3rem);
          font-style: italic;
          color: rgba(255,255,255,0.92);
          line-height: 1.75;
          max-width: 780px;
          position: relative;
          z-index: 1;
        }
        .vm-vision-stripe {
          position: absolute;
          top: 0; right: 0; bottom: 0;
          width: 8px;
          background: linear-gradient(180deg, var(--gold), var(--orange));
          border-radius: 0 24px 24px 0;
        }

        /* Mission grid */
        .mission-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 8px;
        }
        @media (max-width: 900px) { .mission-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 560px) { .mission-grid { grid-template-columns: 1fr; } }

        .mission-card {
          background: white;
          border-radius: 18px;
          padding: 28px 24px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 3px 14px rgba(0,0,0,0.05);
          transition: transform 0.25s, box-shadow 0.25s;
          cursor: default;
        }
        .mission-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(35,71,197,0.12);
        }
        .mission-icon {
          font-size: 2rem;
          margin-bottom: 14px;
          display: block;
        }
        .mission-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1rem;
          color: var(--navy);
          margin-bottom: 8px;
        }
        .mission-desc {
          font-size: 0.87rem;
          color: var(--muted);
          line-height: 1.6;
        }
        .mission-card-bar {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--royal), var(--sky));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
          border-radius: 0 0 18px 18px;
        }
        .mission-card:hover .mission-card-bar { transform: scaleX(1); }

        /* ════════════════════════════
           PRINCIPAL'S MESSAGE
        ════════════════════════════ */
        .pm-panel {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 48px;
          align-items: start;
        }
        @media (max-width: 860px) {
          .pm-panel { grid-template-columns: 1fr; }
        }

        /* Photo */
        .pm-photo-wrap {
          position: relative;
          margin-bottom: 20px;
        }
        .pm-photo {
          width: 100%;
          border-radius: 20px;
          display: block;
          aspect-ratio: 3/4;
          object-fit: cover;
          object-position: top;
          position: relative;
          z-index: 1;
          box-shadow: 0 12px 36px rgba(26,46,110,0.2);
        }
        .pm-photo-ring {
          position: absolute;
          inset: -8px;
          border-radius: 26px;
          border: 2px dashed rgba(35,71,197,0.25);
          z-index: 0;
          animation: ringRotate 20s linear infinite;
        }
        @keyframes ringRotate {
          to { transform: rotate(360deg); }
        }
        .pm-photo-badge {
          position: absolute;
          bottom: 16px; left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          background: var(--navy);
          color: var(--gold);
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 0.82rem;
          padding: 6px 18px;
          border-radius: 100px;
          white-space: nowrap;
          box-shadow: 0 4px 14px rgba(0,0,0,0.25);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* Info card */
        .pm-info-card {
          background: white;
          border-radius: 18px;
          padding: 22px 20px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.07);
        }
        .pm-info-name {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.05rem;
          color: var(--navy);
          margin-bottom: 4px;
        }
        .pm-info-sub {
          font-size: 0.78rem;
          color: var(--muted);
          font-weight: 600;
          margin-bottom: 14px;
        }
        .pm-info-divider {
          height: 1px;
          background: #eef0f8;
          margin-bottom: 14px;
        }
        .pm-info-row {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 0.82rem;
          color: var(--text);
          font-weight: 600;
          margin-bottom: 8px;
          line-height: 1.4;
        }

        /* Message right */
        .pm-eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 800;
          font-size: 0.78rem;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--navy);
          margin-bottom: 16px;
        }
        .pm-heading {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: clamp(1.4rem, 2.5vw, 1.9rem);
          color: var(--navy);
          margin-bottom: 20px;
          line-height: 1.2;
        }
        .pm-quote-bar {
          width: 56px;
          height: 5px;
          background: linear-gradient(90deg, var(--orange), var(--gold));
          border-radius: 4px;
          margin-bottom: 28px;
        }
        .pm-body p {
          font-family: 'Lora', serif;
          font-size: 0.97rem;
          color: #3a4460;
          line-height: 1.85;
          margin-bottom: 18px;
        }
        .pm-body strong { color: var(--navy); font-weight: 700; }

        .pm-signature {
          margin: 28px 0 24px;
          padding-top: 20px;
          border-top: 1px solid #eef0f8;
        }
        .pm-sig-line {
          font-family: 'Lora', serif;
          font-style: italic;
          font-size: 1.6rem;
          color: var(--navy);
          margin-bottom: 6px;
          letter-spacing: -0.5px;
        }
        .pm-sig-name {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          color: var(--navy);
          font-size: 1rem;
        }
        .pm-sig-title {
          font-size: 0.82rem;
          color: var(--muted);
          font-weight: 600;
          margin-top: 2px;
        }
        .pm-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .pm-chip {
          background: var(--light);
          color: var(--royal);
          font-weight: 700;
          font-size: 0.78rem;
          padding: 5px 14px;
          border-radius: 100px;
          border: 1px solid rgba(35,71,197,0.15);
        }

        /* ════════════════════════════
           SCHOOL OVERVIEW
        ════════════════════════════ */
        .so-intro { margin-bottom: 44px; }
        .so-heading {
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: clamp(1.6rem, 3vw, 2.4rem);
          color: var(--navy);
          line-height: 1.15;
          margin-bottom: 16px;
        }
        .so-heading-accent { color: var(--royal); }
        .so-intro-text {
          color: var(--muted);
          font-size: 1rem;
          line-height: 1.75;
          max-width: 700px;
        }

        .so-panel {
          display: block;
        }
        .so-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 36px;
          align-items: start;
        }
        @media (max-width: 860px) {
          .so-two-col { grid-template-columns: 1fr; }
        }

        /* Image */
        .so-img-wrap {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 20px;
          box-shadow: 0 10px 36px rgba(26,46,110,0.15);
        }
        .so-img {
          width: 100%;
          aspect-ratio: 16/10;
          object-fit: cover;
          display: block;
          transition: transform 6s ease;
        }
        .so-img-wrap:hover .so-img { transform: scale(1.04); }
        .so-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(26,46,110,0.5) 0%, transparent 60%);
        }
        .so-img-tag {
          position: absolute;
          bottom: 14px; left: 14px;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.25);
          color: white;
          font-weight: 700;
          font-size: 0.8rem;
          padding: 6px 14px;
          border-radius: 100px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* Stat grid */
        .so-stat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }
        .so-stat {
          background: white;
          border-radius: 14px;
          padding: 16px 12px;
          text-align: center;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          transition: transform 0.22s, box-shadow 0.22s;
        }
        .so-stat:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(35,71,197,0.1);
        }
        .so-stat-icon { font-size: 1.5rem; margin-bottom: 6px; }
        .so-stat-val {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 0.88rem;
          color: var(--navy);
          line-height: 1.1;
        }
        .so-stat-label {
          font-size: 0.72rem;
          color: var(--muted);
          font-weight: 600;
          margin-top: 2px;
        }

        /* Facts card */
        .so-facts-card {
          background: white;
          border-radius: 18px;
          padding: 24px;
          margin-bottom: 20px;
          box-shadow: 0 3px 14px rgba(0,0,0,0.06);
        }
        .so-facts-header {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          color: var(--navy);
          font-size: 1rem;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .so-fact-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          padding: 10px 0;
          border-bottom: 1px solid #f0f2fa;
          font-size: 0.85rem;
        }
        .so-fact-row:last-child { border-bottom: none; }
        .so-fact-label { color: var(--muted); font-weight: 600; flex-shrink: 0; }
        .so-fact-value { color: var(--navy); font-weight: 700; text-align: right; }

        /* Why card */
        .so-why-card {
          background: linear-gradient(135deg, var(--navy) 0%, #1f3a8f 100%);
          border-radius: 18px;
          padding: 24px;
          margin-bottom: 20px;
          box-shadow: 0 8px 28px rgba(26,46,110,0.2);
        }
        .so-why-header {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          color: white;
          font-size: 1rem;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .so-why-point {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 10px;
          font-size: 0.86rem;
          color: rgba(255,255,255,0.82);
          line-height: 1.55;
        }
        .so-why-dot {
          width: 7px; height: 7px;
          background: var(--gold);
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 5px;
        }

        /* Partnership */
        .so-partnership {
          background: white;
          border-radius: 18px;
          padding: 22px 20px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          box-shadow: 0 3px 14px rgba(0,0,0,0.06);
          border-left: 5px solid var(--gold);
        }
        .so-partnership-icon {
          font-size: 2rem;
          flex-shrink: 0;
        }
        .so-partnership-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          color: var(--navy);
          font-size: 1rem;
          margin-bottom: 6px;
        }
        .so-partnership-text {
          font-size: 0.86rem;
          color: var(--muted);
          line-height: 1.65;
        }

        @media (max-width: 520px) {
          .about-inner { padding: 0 16px; }
          .vm-vision-card { padding: 32px 24px; }
          .tab-btn { padding: 10px 18px; font-size: 0.82rem; }
        }
      `}</style>

      <section className="about-section" id="about" ref={sectionRef}>
        {/* Decorative background */}
        <div className="about-bg-dots" />
        <div className="about-bg-circle about-bg-circle-1" />
        <div className="about-bg-circle about-bg-circle-2" />

        <div className="about-inner">
          {/* Header */}
          <div className={`about-header fade-up ${inView ? "show" : ""}`} style={{ "--d": "0s" }}>
            <div className="about-eyebrow">
              <span className="label-dot" style={{ background: "var(--royal)" }} />
              About NVB Public School
            </div>
            <h2 className="about-title">
              Get to Know <span>Who We Are</span>
            </h2>
            <p className="about-subtitle">
              Discover our vision, hear from our principal, and explore the story
              behind NVB Public School — Rohtak's trusted centre of learning.
            </p>
          </div>

          {/* Tab bar */}
          <div className={`tab-bar fade-up ${inView ? "show" : ""}`} style={{ "--d": "0.15s" }}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {activeTab === "vision" && <VisionMission inView={tabInView} />}
          {activeTab === "principal" && <PrincipalMessage inView={tabInView} />}
          {activeTab === "overview" && <SchoolOverview inView={tabInView} />}
        </div>
      </section>
    </>
  );
}
