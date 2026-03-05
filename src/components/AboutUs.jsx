import { useState, useEffect, useRef } from "react";

import directorImg  from "./images/about_director.jpg";
import principalImg from "./images/about_principal.jpg";
import campusImg    from "./images/about_campus.jpg";

/* ═══════════════════════════════════════════
   DATA
═══════════════════════════════════════════ */
const missionPoints = [
  { icon:"📚", title:"Academic Rigour",         desc:"A rigorous, well-structured curriculum that promotes achievement and conceptual clarity across all levels." },
  { icon:"💡", title:"Critical Thinking",        desc:"Innovative teaching methodologies that cultivate creativity, problem-solving and independent thought." },
  { icon:"🤝", title:"Core Values",             desc:"Integrity, discipline, empathy and respect instilled as foundational values in every learner." },
  { icon:"🛡️", title:"Safe & Inclusive",        desc:"A safe, inclusive and technologically enriched environment where every student can thrive." },
  { icon:"🏆", title:"Leadership",              desc:"Co-curricular activities that build leadership, collaboration and social responsibility." },
  { icon:"👨‍👩‍👧", title:"Parent Partnership",    desc:"Strong partnerships with parents ensuring transparency, open communication and shared growth." },
];

const overviewStats = [
  { icon:"🎓", v:"Pre-Primary",  l:"to Class 12" },
  { icon:"🏫", v:"25+",          l:"Years Legacy" },
  { icon:"📡", v:"Smart",        l:"Classrooms"   },
  { icon:"🔬", v:"Modern",       l:"Labs"         },
  { icon:"📚", v:"2000+",        l:"Library Books" },
  { icon:"⚽", v:"Multi",        l:"Sports Grounds"},
];

const overviewHighlights = [
  { label:"Affiliation",  value:"CBSE Affiliated — No. 532259" },
  { label:"Location",     value:"VPO Dhamar, Rohtak, Haryana"  },
  { label:"Session",      value:"2026 – 2027"                  },
  { label:"Classes",      value:"Pre-Primary to Class 12"      },
  { label:"Phone",        value:"8199903200 / 9416228207"      },
  { label:"Email",        value:"nvbpublicschool@gmail.com"    },
];

const TABS = [
  { id:"vision",    label:"Vision & Mission",    icon:"🌟" },
  { id:"director",  label:"Director's Message",  icon:"🏅" },
  { id:"principal", label:"Principal's Message", icon:"🎓" },
  { id:"overview",  label:"School Overview",     icon:"🏫" },
];

/* ═══════════════════════════════════════════
   HOOK
═══════════════════════════════════════════ */
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

/* ═══════════════════════════════════════════
   TAB PANELS
═══════════════════════════════════════════ */

/* ── 1. Vision & Mission ── */
function VisionMission({ active }) {
  return (
    <div className={`abt-panel ${active ? "abt-panel-in" : "abt-panel-out"}`}>

      {/* Vision card */}
      <div className="abt-section-label" style={{ "--lc":"#ffc107" }}>
        <span className="abt-ldot" /> Our Vision
      </div>
      <div className="abt-vision-card">
        <div className="abt-vision-quote">"</div>
        <div className="abt-vision-star">🌟</div>
        <p className="abt-vision-text">
          To be a centre of academic excellence that nurtures intellectual curiosity,
          ethical values, and holistic development — preparing students to excel in a
          dynamic and evolving global environment.
        </p>
        <div className="abt-vision-bar" />
      </div>

      {/* Mission */}
      <div className="abt-section-label" style={{ "--lc":"#38b6ff", marginTop:"48px" }}>
        <span className="abt-ldot" /> Our Mission
      </div>
      <div className="abt-mission-grid">
        {missionPoints.map((m, i) => (
          <div key={m.title} className="abt-mission-card" style={{ "--i": i }}>
            <div className="abt-mission-icon">{m.icon}</div>
            <h4 className="abt-mission-title">{m.title}</h4>
            <p className="abt-mission-desc">{m.desc}</p>
            <div className="abt-mission-line" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── SHARED: Message Panel (used for Director + Principal) ── */
function MessagePanel({ active, photo, name, role, badge, roleColor, qual, experience, message, quotes, extraInfo }) {
  return (
    <div className={`abt-panel ${active ? "abt-panel-in" : "abt-panel-out"}`}>
      <div className="abt-msg-layout">

        {/* Left — photo + card */}
        <div className="abt-msg-left">
          <div className="abt-photo-frame" style={{ "--rc": roleColor }}>
            <img src={photo} alt={name} className="abt-photo" />
            <div className="abt-photo-ring" style={{ "--rc": roleColor }} />
            <div className="abt-photo-badge" style={{ background: roleColor }}>
              {badge} {role}
            </div>
          </div>

          <div className="abt-person-card" style={{ "--rc": roleColor }}>
            <div className="abt-person-name">{name}</div>
            <div className="abt-person-role" style={{ color: roleColor }}>{role} — NVB Public School</div>
            <div className="abt-person-divider" style={{ background: roleColor }} />
            {extraInfo.map(row => (
              <div key={row.label} className="abt-person-row">
                <span className="abt-person-icon">{row.icon}</span>
                <span>{row.label}: <strong>{row.value}</strong></span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — message */}
        <div className="abt-msg-right">
          <div className="abt-section-label" style={{ "--lc": roleColor }}>
            <span className="abt-ldot" /> {role}'s Message
          </div>
          <h3 className="abt-msg-heading">
            A Word from <span style={{ color: roleColor }}>{name.split(" ")[0]}</span>
          </h3>

          <div className="abt-msg-quotes">
            {quotes.map((q, i) => (
              <div key={i} className="abt-msg-quote" style={{ "--rc": roleColor, "--qi": i }}>
                <span className="abt-msg-qmark" style={{ color: roleColor }}>"</span>
                {q}
                <span className="abt-msg-qmark abt-qmark-close" style={{ color: roleColor }}>"</span>
              </div>
            ))}
          </div>

          <div className="abt-msg-body">
            {message.map((para, i) => <p key={i}>{para}</p>)}
          </div>

          <div className="abt-msg-sig">
            <div className="abt-sig-name" style={{ color: roleColor }}>{name}</div>
            <div className="abt-sig-role">{qual} · {experience} of Service</div>
          </div>

          {/* Experience badge */}
          <div className="abt-exp-badge" style={{ "--rc": roleColor, borderColor: `${roleColor}44` }}>
            <span className="abt-exp-num" style={{ color: roleColor }}>{experience}</span>
            <span className="abt-exp-label">Years of Dedicated Service to NVB</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 4. School Overview ── */
function SchoolOverview({ active }) {
  return (
    <div className={`abt-panel ${active ? "abt-panel-in" : "abt-panel-out"}`}>

      {/* Hero image */}
      <div className="abt-ov-hero">
        <img src={campusImg} alt="NVB Public School campus" className="abt-ov-hero-img" />
        <div className="abt-ov-hero-overlay">
          <div className="abt-ov-hero-badge">🏫 NVB Public School, Dhamar, Rohtak</div>
          <h3 className="abt-ov-hero-title">A Legacy of 25+ Years of<br />Excellence in Education</h3>
        </div>
      </div>

      {/* Stats row */}
      <div className="abt-ov-stats">
        {overviewStats.map(s => (
          <div key={s.l} className="abt-ov-stat">
            <div className="abt-ov-stat-icon">{s.icon}</div>
            <div className="abt-ov-stat-v">{s.v}</div>
            <div className="abt-ov-stat-l">{s.l}</div>
          </div>
        ))}
      </div>

      {/* Two-col content */}
      <div className="abt-ov-body">
        <div className="abt-ov-left">
          <div className="abt-section-label" style={{ "--lc":"#2347c5" }}>
            <span className="abt-ldot" /> Our Story
          </div>
          <p className="abt-ov-text">
            Founded over 25 years ago, New Vidya Bharti Public School has grown from a small
            community institution into one of Rohtak's most trusted educational centres. Located
            at VPO Dhamar, our campus serves hundreds of students from Pre-Primary through
            Class 12 every academic year.
          </p>
          <p className="abt-ov-text">
            Affiliated with CBSE (No. 532259), NVB combines rigorous academics with a strong
            emphasis on character, culture and co-curricular excellence. Our state-of-the-art
            campus features smart classrooms, well-equipped labs, a rich library, sprawling
            sports grounds and a caring community of educators.
          </p>

          <div className="abt-section-label" style={{ "--lc":"#ff7043", marginTop:"32px" }}>
            <span className="abt-ldot" /> Why Choose NVB?
          </div>
          <ul className="abt-ov-list">
            {["CBSE affiliated curriculum — conceptual learning focus",
              "Experienced and dedicated teaching faculty",
              "Smart classrooms with digital learning tools",
              "Modern science, computer and language labs",
              "Extensive library with 2000+ books and resources",
              "Annual Function, Sports Day and cultural events",
              "CCTV surveillance and controlled entry/exit",
              "School bus routes covering Rohtak district"].map(item => (
              <li key={item} className="abt-ov-li">
                <span className="abt-ov-check">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="abt-ov-right">
          <div className="abt-section-label" style={{ "--lc":"#00897b" }}>
            <span className="abt-ldot" /> School Details
          </div>
          <div className="abt-ov-details">
            {overviewHighlights.map(h => (
              <div key={h.label} className="abt-ov-detail-row">
                <div className="abt-ov-detail-label">{h.label}</div>
                <div className="abt-ov-detail-value">{h.value}</div>
              </div>
            ))}
          </div>

          <div className="abt-ov-cta">
            <div className="abt-ov-cta-title">Admissions Open 2026–27</div>
            <p className="abt-ov-cta-text">Special discounts available. Enrol now and give your child the NVB advantage.</p>
            <a href="#admissions" className="abt-ov-cta-btn">Apply Now →</a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════ */
export default function AboutUs() {
  const [activeTab, setActiveTab] = useState("vision");
  const [prevTab,   setPrevTab]   = useState(null);
  const [sliding,   setSliding]   = useState(false);
  const [headerRef, headerInView] = useInView(0.1);

  const tabOrder = TABS.map(t => t.id);

  const changeTab = (id) => {
    if (id === activeTab || sliding) return;
    setSliding(true);
    setPrevTab(activeTab);
    setTimeout(() => {
      setActiveTab(id);
      setPrevTab(null);
      setSliding(false);
    }, 340);
  };

  /* slide direction — right if going forward, left if going back */
  const getDir = (from, to) => {
    if (!from || !to) return 1;
    return tabOrder.indexOf(to) > tabOrder.indexOf(from) ? 1 : -1;
  };
  const dir = getDir(prevTab, activeTab);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800&family=Lora:ital,wght@0,400;1,400;1,600&display=swap');

        /* ═══ SECTION ═══ */
        .abt-section {
          background: #f7f9ff; font-family: 'Nunito', sans-serif;
          padding: 80px 0 100px; position: relative; overflow: hidden;
        }
        .abt-section::before {
          content:''; position:absolute; inset:0; pointer-events:none;
          background-image: radial-gradient(rgba(35,71,197,0.05) 1.5px,transparent 1.5px);
          background-size: 30px 30px;
        }
        .abt-section::after {
          content:''; position:absolute; pointer-events:none;
          width:500px; height:500px; border-radius:50%;
          background:radial-gradient(circle,rgba(35,71,197,0.06) 0%,transparent 70%);
          top:-150px; right:-100px;
        }

        .abt-inner { max-width:1180px; margin:0 auto; padding:0 36px; position:relative; z-index:1; }

        /* ═══ HEADER ═══ */
        .abt-eyebrow {
          display:inline-flex; align-items:center; gap:8px;
          background:rgba(35,71,197,0.08); border:1px solid rgba(35,71,197,0.18);
          color:#2347c5; font-size:0.72rem; font-weight:800;
          letter-spacing:0.12em; text-transform:uppercase;
          padding:6px 18px; border-radius:100px; margin-bottom:16px;
        }
        .abt-eyebrow-dot { width:6px; height:6px; border-radius:50%; background:#2347c5; }
        .abt-title {
          font-family:'Baloo 2',cursive; font-weight:900;
          font-size:clamp(2rem,4vw,3.1rem); color:#1a2236;
          line-height:1.1; margin-bottom:12px; letter-spacing:-0.02em;
        }
        .abt-title span { color:#2347c5; }
        .abt-subtitle {
          color:#6b7a99; font-size:0.97rem; line-height:1.7;
          max-width:580px; margin-bottom:44px;
        }

        /* ═══ TAB BAR ═══ */
        .abt-tabbar {
          display:flex; gap:6px; flex-wrap:wrap;
          border-bottom:2px solid rgba(35,71,197,0.1);
          margin-bottom:44px; padding-bottom:0;
        }
        .abt-tab {
          display:flex; align-items:center; gap:7px;
          padding:11px 22px; border-radius:12px 12px 0 0;
          border:none; background:transparent;
          font-family:'Nunito',sans-serif; font-weight:700;
          font-size:0.86rem; color:#8892b0; cursor:pointer;
          position:relative; bottom:-2px;
          border:2px solid transparent; border-bottom:none;
          transition:all 0.22s;
        }
        .abt-tab:hover { color:#2347c5; background:rgba(35,71,197,0.05); }
        .abt-tab.active {
          color:#2347c5; background:#f7f9ff;
          border-color:rgba(35,71,197,0.15);
          border-bottom-color:#f7f9ff;
        }
        .abt-tab-icon { font-size:1rem; }

        /* ═══ PANEL SLIDE CONTAINER ═══ */
        .abt-panels-wrap {
          position:relative; overflow:hidden; min-height:420px;
        }

        /* Base panel state */
        .abt-panel {
          width:100%;
        }
        /* Slide in from right */
        .abt-panel-in {
          animation: slideIn${dir > 0 ? "R" : "L"} 0.34s cubic-bezier(.4,0,.2,1) both;
        }
        /* Generic slide animations */
        @keyframes slideInR {
          from { opacity:0; transform:translateX(48px); }
          to   { opacity:1; transform:translateX(0); }
        }
        @keyframes slideInL {
          from { opacity:0; transform:translateX(-48px); }
          to   { opacity:1; transform:translateX(0); }
        }
        .abt-panel-out { display:none; }

        /* ═══ SHARED LABEL ═══ */
        .abt-section-label {
          display:flex; align-items:center; gap:9px;
          font-size:0.73rem; font-weight:800; letter-spacing:0.14em;
          text-transform:uppercase; color:#1a2236; margin-bottom:18px;
        }
        .abt-ldot {
          width:9px; height:9px; border-radius:50%;
          background:var(--lc,#2347c5); flex-shrink:0;
        }

        /* ═══════════════════════════════
           VISION & MISSION
        ═══════════════════════════════ */
        .abt-vision-card {
          position:relative;
          background:linear-gradient(135deg,#0b163a 0%,#1a2e6e 100%);
          border-radius:24px; padding:48px 52px;
          overflow:hidden; box-shadow:0 12px 40px rgba(26,46,110,0.22);
          margin-bottom:10px;
        }
        .abt-vision-quote {
          position:absolute; top:-30px; left:24px;
          font-family:'Lora',serif; font-size:16rem;
          color:rgba(255,255,255,0.04); line-height:1;
          pointer-events:none; user-select:none;
        }
        .abt-vision-star { font-size:2.6rem; margin-bottom:18px; display:block; }
        .abt-vision-text {
          font-family:'Lora',serif; font-size:clamp(1.05rem,2vw,1.25rem);
          font-style:italic; color:rgba(255,255,255,0.92);
          line-height:1.78; max-width:780px; position:relative; z-index:1;
        }
        .abt-vision-bar {
          position:absolute; top:0; right:0; bottom:0; width:7px;
          background:linear-gradient(180deg,#ffc107,#ff7043);
        }

        .abt-mission-grid {
          display:grid; grid-template-columns:repeat(3,1fr); gap:16px;
        }
        .abt-mission-card {
          background:#fff; border-radius:16px; padding:22px 20px;
          border:1px solid rgba(35,71,197,0.08);
          box-shadow:0 3px 14px rgba(35,71,197,0.05);
          position:relative; overflow:hidden;
          transition:transform 0.22s,box-shadow 0.22s;
          animation:slideInR 0.4s cubic-bezier(.4,0,.2,1) calc(var(--i)*0.07s) both;
        }
        .abt-mission-card:hover { transform:translateY(-4px); box-shadow:0 10px 28px rgba(35,71,197,0.12); }
        .abt-mission-icon { font-size:2rem; margin-bottom:10px; }
        .abt-mission-title { font-weight:800; font-size:0.9rem; color:#1a2236; margin-bottom:6px; }
        .abt-mission-desc { font-size:0.79rem; color:#6b7a99; line-height:1.6; }
        .abt-mission-line {
          position:absolute; bottom:0; left:0; right:0; height:3px;
          background:linear-gradient(90deg,#2347c5,#38b6ff);
        }

        /* ═══════════════════════════════
           MESSAGE PANEL (Director / Principal)
        ═══════════════════════════════ */
        .abt-msg-layout {
          display:grid; grid-template-columns:300px 1fr; gap:48px; align-items:start;
        }

        /* Photo */
        .abt-photo-frame {
          position:relative; border-radius:24px; overflow:visible;
          display:inline-block;
        }
        .abt-photo {
          width:100%; border-radius:20px; display:block;
          box-shadow:0 16px 44px rgba(0,0,0,0.18);
          aspect-ratio:4/5; object-fit:cover; object-position:top center;
        }
        .abt-photo-ring {
          position:absolute; inset:-5px; border-radius:25px;
          border:3px solid var(--rc,#2347c5); opacity:0.3; pointer-events:none;
        }
        .abt-photo-badge {
          position:absolute; bottom:-14px; left:50%; transform:translateX(-50%);
          color:#fff; font-size:0.72rem; font-weight:800; letter-spacing:0.06em;
          text-transform:uppercase; padding:7px 18px; border-radius:100px;
          white-space:nowrap; box-shadow:0 4px 16px rgba(0,0,0,0.2);
        }

        .abt-person-card {
          background:#fff; border-radius:16px; padding:24px 20px;
          border:1px solid rgba(35,71,197,0.1);
          box-shadow:0 4px 14px rgba(35,71,197,0.06);
          border-top:4px solid var(--rc,#2347c5);
          margin-top:28px;
        }
        .abt-person-name { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.05rem; color:#1a2236; margin-bottom:2px; }
        .abt-person-role { font-size:0.78rem; font-weight:700; margin-bottom:12px; }
        .abt-person-divider { height:1px; margin-bottom:12px; opacity:0.25; }
        .abt-person-row { display:flex; align-items:flex-start; gap:8px; font-size:0.78rem; color:#4a5568; margin-bottom:7px; line-height:1.4; }
        .abt-person-icon { font-size:0.85rem; flex-shrink:0; margin-top:1px; }

        /* Message right side */
        .abt-msg-heading {
          font-family:'Baloo 2',cursive; font-weight:900;
          font-size:clamp(1.5rem,2.5vw,2rem); color:#1a2236;
          line-height:1.2; margin-bottom:20px;
        }

        .abt-msg-quotes { margin-bottom:20px; display:flex; flex-direction:column; gap:12px; }
        .abt-msg-quote {
          font-family:'Lora',serif; font-style:italic;
          font-size:1.05rem; color:#2347c5; line-height:1.65;
          padding:14px 20px; background:rgba(35,71,197,0.05);
          border-left:4px solid var(--rc,#2347c5); border-radius:0 12px 12px 0;
          animation:slideInR 0.45s cubic-bezier(.4,0,.2,1) calc(var(--qi)*0.12s) both;
        }
        .abt-msg-qmark { font-size:1.6rem; font-style:normal; line-height:0; vertical-align:-0.3em; }
        .abt-qmark-close { margin-left:2px; }

        .abt-msg-body p {
          font-size:0.9rem; color:#4a5568; line-height:1.78;
          margin-bottom:12px;
        }

        .abt-msg-sig {
          margin-top:24px; padding-top:18px;
          border-top:2px dashed rgba(35,71,197,0.12);
        }
        .abt-sig-name { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.1rem; margin-bottom:3px; }
        .abt-sig-role { font-size:0.78rem; color:#8892b0; font-weight:600; }

        .abt-exp-badge {
          display:inline-flex; align-items:center; gap:10px;
          padding:10px 20px; border-radius:12px;
          background:rgba(35,71,197,0.04);
          border:1.5px solid; margin-top:16px;
        }
        .abt-exp-num { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.5rem; line-height:1; }
        .abt-exp-label { font-size:0.78rem; font-weight:700; color:#4a5568; }

        /* ═══════════════════════════════
           SCHOOL OVERVIEW
        ═══════════════════════════════ */
        .abt-ov-hero {
          position:relative; border-radius:22px; overflow:hidden;
          height:360px; box-shadow:0 14px 44px rgba(0,0,0,0.16);
          margin-bottom:32px;
        }
        .abt-ov-hero-img {
          width:100%; height:100%; object-fit:cover; object-position:center 30%;
          transition:transform 8s ease;
        }
        .abt-ov-hero:hover .abt-ov-hero-img { transform:scale(1.04); }
        .abt-ov-hero-overlay {
          position:absolute; inset:0;
          background:linear-gradient(135deg,rgba(11,22,58,0.82) 0%,rgba(11,22,58,0.4) 55%,transparent 100%);
          display:flex; flex-direction:column; justify-content:flex-end; padding:36px 40px;
        }
        .abt-ov-hero-badge {
          display:inline-block; background:rgba(255,193,7,0.18); border:1px solid rgba(255,193,7,0.4);
          color:#ffc107; font-size:0.72rem; font-weight:800; letter-spacing:0.08em;
          text-transform:uppercase; padding:6px 16px; border-radius:100px; margin-bottom:12px;
        }
        .abt-ov-hero-title {
          font-family:'Baloo 2',cursive; font-weight:900;
          font-size:clamp(1.6rem,3vw,2.4rem); color:#fff; line-height:1.2;
        }

        .abt-ov-stats {
          display:flex; gap:12px; margin-bottom:36px; flex-wrap:wrap;
        }
        .abt-ov-stat {
          flex:1; min-width:120px; text-align:center;
          background:#fff; border-radius:14px; padding:16px 12px;
          border:1px solid rgba(35,71,197,0.1);
          box-shadow:0 2px 10px rgba(35,71,197,0.05);
          transition:transform 0.2s;
        }
        .abt-ov-stat:hover { transform:translateY(-3px); }
        .abt-ov-stat-icon { font-size:1.5rem; margin-bottom:6px; }
        .abt-ov-stat-v {
          font-family:'Baloo 2',cursive; font-weight:900;
          font-size:1.15rem; color:#2347c5; line-height:1;
        }
        .abt-ov-stat-l { font-size:0.68rem; font-weight:700; color:#8892b0; text-transform:uppercase; letter-spacing:0.06em; margin-top:3px; }

        .abt-ov-body { display:grid; grid-template-columns:1fr 380px; gap:44px; }
        .abt-ov-text { font-size:0.9rem; color:#4a5568; line-height:1.78; margin-bottom:14px; }

        .abt-ov-list { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:8px; }
        .abt-ov-li { display:flex; align-items:flex-start; gap:10px; font-size:0.85rem; color:#4a5568; line-height:1.5; }
        .abt-ov-check { color:#2347c5; font-weight:900; font-size:0.85rem; flex-shrink:0; margin-top:1px; }

        .abt-ov-details {
          background:#fff; border-radius:16px; overflow:hidden;
          border:1px solid rgba(35,71,197,0.1);
          box-shadow:0 3px 12px rgba(35,71,197,0.05);
          margin-bottom:24px;
        }
        .abt-ov-detail-row {
          display:flex; justify-content:space-between; align-items:flex-start;
          padding:11px 18px; gap:12px;
          border-bottom:1px solid rgba(35,71,197,0.07);
        }
        .abt-ov-detail-row:last-child { border-bottom:none; }
        .abt-ov-detail-label { font-size:0.75rem; font-weight:800; color:#8892b0; text-transform:uppercase; letter-spacing:0.06em; flex-shrink:0; }
        .abt-ov-detail-value { font-size:0.82rem; font-weight:700; color:#1a2236; text-align:right; }

        .abt-ov-cta {
          background:linear-gradient(135deg,#1a2e6e,#2347c5);
          border-radius:16px; padding:24px;
          box-shadow:0 10px 28px rgba(35,71,197,0.25);
        }
        .abt-ov-cta-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.1rem; color:#fff; margin-bottom:6px; }
        .abt-ov-cta-text { font-size:0.8rem; color:rgba(255,255,255,0.75); line-height:1.5; margin-bottom:14px; }
        .abt-ov-cta-btn {
          display:inline-block; background:#ffc107; color:#1a2236;
          font-weight:800; font-size:0.82rem; padding:9px 20px;
          border-radius:100px; text-decoration:none;
          transition:transform 0.2s,box-shadow 0.2s;
        }
        .abt-ov-cta-btn:hover { transform:translateY(-2px); box-shadow:0 6px 18px rgba(255,193,7,0.4); }

        /* fade-up for header */
        .fade-up { opacity:0; transform:translateY(24px); transition:opacity 0.6s ease var(--d,0s),transform 0.6s ease var(--d,0s); }
        .fade-up.show { opacity:1; transform:none; }

        /* ═══ RESPONSIVE ═══ */
        @media (max-width:960px) {
          .abt-msg-layout { grid-template-columns:240px 1fr; gap:32px; }
          .abt-mission-grid { grid-template-columns:repeat(2,1fr); }
          .abt-ov-body { grid-template-columns:1fr; }
        }
        @media (max-width:680px) {
          .abt-inner { padding:0 18px; }
          .abt-msg-layout { grid-template-columns:1fr; }
          .abt-msg-left { display:flex; gap:20px; align-items:flex-start; }
          .abt-photo-frame { width:140px; flex-shrink:0; }
          .abt-person-card { flex:1; margin-top:0; }
          .abt-mission-grid { grid-template-columns:1fr; }
          .abt-tabbar { gap:4px; }
          .abt-tab { padding:9px 14px; font-size:0.78rem; }
          .abt-ov-hero { height:240px; }
          .abt-ov-stats { gap:8px; }
        }
      `}</style>

      <section className="abt-section" id="about">
        <div className="abt-inner" ref={headerRef}>

          {/* ── Header ── */}
          <div className={`fade-up ${headerInView?"show":""}`} style={{"--d":"0s"}}>
            <div className="abt-eyebrow">
              <span className="abt-eyebrow-dot" /> About NVB Public School
            </div>
          </div>
          <h2 className={`abt-title fade-up ${headerInView?"show":""}`} style={{"--d":"0.08s"}}>
            Get to Know <span>Who We Are</span>
          </h2>
          <p className={`abt-subtitle fade-up ${headerInView?"show":""}`} style={{"--d":"0.16s"}}>
            Discover our vision, hear from our Director and Principal, and explore the
            story behind NVB Public School — Rohtak's trusted centre of learning since 1999.
          </p>

          {/* ── Tab bar ── */}
          <div className={`abt-tabbar fade-up ${headerInView?"show":""}`} style={{"--d":"0.22s"}}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`abt-tab ${activeTab===tab.id?"active":""}`}
                onClick={() => changeTab(tab.id)}
              >
                <span className="abt-tab-icon">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* ── Sliding panel area ── */}
          <div className="abt-panels-wrap">

            {activeTab==="vision" && (
              <VisionMission key={`vision-${activeTab}`} active={activeTab==="vision"} />
            )}

            {activeTab==="director" && (
              <MessagePanel
                key="director"
                active={activeTab==="director"}
                photo={directorImg}
                name="Virendar Hooda"
                role="Director"
                badge="🏅"
                roleColor="#2347c5"
                qual="M.A., B.Ed."
                experience="30+"
                quotes={[
                  "Education is not just the filling of a bucket, but the lighting of a fire.",
                  "At NVB, we don't just build careers — we build character.",
                ]}
                message={[
                  "It is with immense pride and gratitude that I welcome you to New Vidya Bharti Public School. Over the past three decades, I have had the privilege of watching this institution grow from humble beginnings into a beacon of educational excellence in the Rohtak district.",
                  "Our founding philosophy has always been simple: every child is unique, every child deserves the best, and every child can succeed with the right guidance and environment. That belief drives everything we do at NVB — from the quality of instruction in our classrooms to the vibrancy of our cultural and sports events.",
                  "As we celebrate 25+ years of service to the community, I reaffirm our commitment to nurturing not just academically capable students, but thoughtful, compassionate and courageous young citizens who will make their families, community and nation proud.",
                ]}
                extraInfo={[
                  { icon:"📍", label:"School", value:"NVB Public School, Dhamar" },
                  { icon:"📅", label:"Founded", value:"1999, Rohtak, Haryana" },
                  { icon:"✉️", label:"Email", value:"nvbpublicschool@gmail.com" },
                  { icon:"📞", label:"Contact", value:"8199903200" },
                ]}
              />
            )}

            {activeTab==="principal" && (
              <MessagePanel
                key="principal"
                active={activeTab==="principal"}
                photo={principalImg}
                name="Sarla Hooda"
                role="Principal"
                badge="🎓"
                roleColor="#e91e63"
                qual="M.A., M.Ed."
                experience="15+"
                quotes={[
                  "A school is not a preparation for life — it is life itself.",
                  "Every student who walks through our gates carries infinite potential.",
                ]}
                message={[
                  "Dear Students, Parents and Well-wishers — welcome to NVB Public School, where every day is an opportunity to learn, grow and discover. As Principal, my deepest commitment is to ensure that every student receives not just a quality education, but a transformative experience.",
                  "We believe that true education touches the mind, heart and spirit. Our teachers work tirelessly to create a nurturing, stimulating environment where curiosity is celebrated, questions are encouraged and excellence is expected.",
                  "To our students: you are the reason we come to school each day. Dream big, work hard, treat others with kindness — and know that we are always here to support you every step of the way. The world needs your unique gifts. Let NVB help you discover and develop them.",
                ]}
                extraInfo={[
                  { icon:"🎓", label:"Qualification", value:"M.A., M.Ed." },
                  { icon:"📍", label:"School", value:"NVB Public School, Dhamar" },
                  { icon:"📅", label:"Session", value:"2026 – 2027" },
                  { icon:"✉️", label:"Email", value:"nvbpublicschool@gmail.com" },
                ]}
              />
            )}

            {activeTab==="overview" && (
              <SchoolOverview key="overview" active={activeTab==="overview"} />
            )}

          </div>
        </div>
      </section>
    </>
  );
}