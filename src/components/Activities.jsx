import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";   /* ← ADDED */

/* Activity images from your /images/ folder */
import afHero from "./images/af_hero.jpg";
import afG1   from "./images/af_g1.jpg";
import afG2   from "./images/af_g2.jpg";
import afG3   from "./images/af_g3.jpg";
import afG4   from "./images/af_g4.jpg";
import afG5   from "./images/af_g5.jpg";
import afG6   from "./images/af_g6.jpg";
import afG7   from "./images/af_g7.jpg";
import afG8   from "./images/af_g8.jpg";
import spHero from "./images/sp_hero.jpg";
import spG1   from "./images/sp_g1.jpg";
import spG2   from "./images/sp_g2.jpg";
import cuHero from "./images/cu_hero.jpg";
import cuG1   from "./images/cu_g1.jpg";
import cuG2   from "./images/cu_g2.jpg";
import cuG3   from "./images/cu_g3.jpg";
import coHero from "./images/co_hero.jpg";
import coG1   from "./images/co_g1.jpg";
import coG2   from "./images/co_g2.jpg";
import coG3   from "./images/co_g3.jpg";
import coG4   from "./images/co_g4.jpg";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const ACTIVITIES = [
  {
    id: "annual",
    label: "Annual Function",
    emoji: "🎭",
    color: "#ff7043",
    colorLight: "#fff3f0",
    gradFrom: "#e53935",
    gradTo: "#ff7043",
    hero: afHero,
    photos: [afG1, afG2, afG3, afG4, afG5, afG6, afG7, afG8],
    tagline: "A Night to Remember",
    desc: "Our Grand Annual Function is the most awaited celebration — a spectacular showcase of talent, hard work, and creativity where every student takes centre stage.",
    highlights: [
      { icon: "🎬", label: "Drama & Theatre",     desc: "Original stage plays and skits performed by students across all classes." },
      { icon: "💃", label: "Dance Performances",  desc: "Classical, folk and fusion dance routines choreographed with dedication." },
      { icon: "🎵", label: "Music & Singing",      desc: "Vocal performances, instrumental recitals and group choir presentations." },
      { icon: "🏅", label: "Award Ceremony",       desc: "Academic toppers, sports champions and achievers are honoured on stage." },
      { icon: "👨‍👩‍👧", label: "Parent Participation", desc: "Parents are invited as honoured guests to witness their child's talent." },
      { icon: "🎤", label: "Chief Guest Address",  desc: "Distinguished speakers and dignitaries grace the occasion every year." },
    ],
    stats: [{ v: "500+", l: "Audience" }, { v: "200+", l: "Performers" }, { v: "1 Day", l: "Grand Event" }, { v: "All", l: "Classes" }],
    quote: "Every child deserves a moment to shine — Annual Function is that moment.",
  },
  {
    id: "sports",
    label: "Sports Day",
    emoji: "🏅",
    color: "#1565c0",
    colorLight: "#e8f0fe",
    gradFrom: "#0d47a1",
    gradTo: "#1565c0",
    hero: spHero,
    photos: [spG1, spG2],
    tagline: "Sweat, Spirit & Victory",
    desc: "Annual Sports Day at NVB is a full day of athletic excellence — celebrating physical fitness, sportsmanship, team spirit, and the thrill of healthy competition.",
    highlights: [
      { icon: "🏃", label: "Track & Field",     desc: "100m, 200m, relay races and long jump events for all age groups." },
      { icon: "🏐", label: "Team Sports",        desc: "Volleyball, kho-kho and kabaddi matches played between house teams." },
      { icon: "🥇", label: "March Past",         desc: "Disciplined parade by all houses with colourful uniforms and flags." },
      { icon: "🎽", label: "House Competition",  desc: "Four houses compete for the championship trophy across all events." },
      { icon: "🏆", label: "Prize Distribution", desc: "Winners and runners-up receive medals and certificates of excellence." },
      { icon: "👨‍👩‍👧", label: "Parent Support",     desc: "Parents cheer from the stands, making the day even more memorable." },
    ],
    stats: [{ v: "300+", l: "Athletes" }, { v: "4", l: "Houses" }, { v: "15+", l: "Events" }, { v: "1 Day", l: "Full Event" }],
    quote: "Sports teach what no classroom can — resilience, team spirit, and grace in victory and defeat.",
  },
  {
    id: "cultural",
    label: "Cultural Events",
    emoji: "🎨",
    color: "#e91e63",
    colorLight: "#fce4ec",
    gradFrom: "#880e4f",
    gradTo: "#e91e63",
    hero: cuHero,
    photos: [cuG1, cuG2, cuG3],
    tagline: "Celebrating Art, Music & Heritage",
    desc: "NVB celebrates its rich cultural heritage through vibrant events throughout the year — fostering creativity, artistic expression, and a deep appreciation for diverse traditions.",
    highlights: [
      { icon: "🎨", label: "Art & Craft",         desc: "Painting, rangoli, and craft competitions displaying student creativity." },
      { icon: "🎭", label: "Folk Performances",   desc: "Haryanvi folk dances, Bhangra, Giddha and regional cultural shows." },
      { icon: "🎵", label: "Music Competitions",  desc: "Classical, semi-classical and light music competitions inter-house." },
      { icon: "✍️", label: "Literary Events",     desc: "Essay writing, debate, elocution, quiz and creative writing competitions." },
      { icon: "🪔", label: "Festival Celebrations",desc: "Diwali, Holi, Teej, Independence Day and special occasion programmes." },
      { icon: "🌍", label: "Heritage Days",        desc: "Celebrating national and cultural heritage through themed events." },
    ],
    stats: [{ v: "12+", l: "Events/Year" }, { v: "All", l: "Classes" }, { v: "Heritage", l: "Focus" }, { v: "Creativity", l: "First" }],
    quote: "Culture is the soul of education — at NVB, we celebrate it every day.",
  },
  {
    id: "competitions",
    label: "Competitions",
    emoji: "🏆",
    color: "#7b1fa2",
    colorLight: "#f3e5f5",
    gradFrom: "#4a148c",
    gradTo: "#7b1fa2",
    hero: coHero,
    photos: [coG1, coG2, coG3, coG4],
    tagline: "Beyond the Classroom",
    desc: "NVB students participate in a wide range of intra-school and inter-school competitions — building confidence, critical thinking, and the spirit of healthy competition.",
    highlights: [
      { icon: "🔬", label: "Science Olympiad",    desc: "Students participate in national-level science competitions and quizzes." },
      { icon: "📐", label: "Math Competitions",   desc: "Intra and inter-school math olympiads and problem-solving contests." },
      { icon: "💬", label: "Debate & Elocution",  desc: "Public speaking, debate and extempore competitions at all levels." },
      { icon: "🖥️", label: "Computer Contests",   desc: "Typing speed, programming and IT-based competitions for senior classes." },
      { icon: "🏅", label: "Zonal Level Events",  desc: "Students represent NVB at zonal and district-level competitions." },
      { icon: "📸", label: "Health Campaigns",    desc: "Eye health awareness programmes in collaboration with VisionSpring." },
    ],
    stats: [{ v: "20+", l: "Competitions" }, { v: "Zonal", l: "Level" }, { v: "Awards", l: "Won" }, { v: "All Ages", l: "Inclusive" }],
    quote: "Competition builds character — every participant is a winner at NVB.",
  },
];

/* ─────────────────────────────────────────
   HOOK
───────────────────────────────────────── */
function useInView(t = 0.08) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: t });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return [ref, v];
}

/* ─────────────────────────────────────────
   ACTIVITY BLOCK
───────────────────────────────────────── */
function ActivityBlock({ act, isEven }) {
  const [blockRef, inView] = useInView(0.06);
  return (
    <div id={act.id} ref={blockRef} style={{ padding: "72px 0", borderBottom: "1px solid rgba(0,0,0,0.05)", background: isEven ? "#fff" : "#f8faff" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 32px" }}>

        {/* Header */}
        <div className={`act-block-header fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0s" }}>
          <div className="act-emoji-box" style={{ background: act.colorLight }}>{act.emoji}</div>
          <div>
            <div className="act-eyebrow" style={{ color: act.color }}>
              <span className="act-eyebrow-dot" style={{ background: act.color }} />
              NVB Activities
            </div>
            <h2 className="act-block-title">{act.label}</h2>
            <div className="act-tagline" style={{ color: act.color }}>{act.tagline}</div>
          </div>
        </div>

        {/* Stats row */}
        <div className={`act-stats-row fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.06s" }}>
          {act.stats.map(s => (
            <div key={s.l} className="act-stat" style={{ borderColor: act.color + "30", background: act.colorLight }}>
              <div className="act-stat-v" style={{ color: act.color }}>{s.v}</div>
              <div className="act-stat-l">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Content: text + hero image */}
        <div className={`act-content-grid ${!isEven ? "act-flip" : ""}`}>
          <div className={`fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
            <p className="act-desc">{act.desc}</p>
            <div className="act-highlights-grid">
              {act.highlights.map((h, i) => (
                <div key={h.label} className={`act-hl fade-up ${inView ? "vis" : ""}`} style={{ "--d": `${0.14 + i * 0.06}s`, "--hc": act.color, "--hl": act.colorLight }}>
                  <div className="act-hl-icon" style={{ background: act.colorLight }}>{h.icon}</div>
                  <div>
                    <div className="act-hl-label" style={{ color: act.color }}>{h.label}</div>
                    <p className="act-hl-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <blockquote className="act-quote" style={{ borderColor: act.color + "40", background: act.colorLight }}>
              <span className="act-quote-mark" style={{ color: act.color }}>"</span>
              {act.quote}
            </blockquote>
          </div>

          {/* Hero image + photo strip */}
          <div className={`fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.12s" }}>
            <div className="act-hero-img-wrap" style={{ borderColor: act.color + "30" }}>
              <img src={act.hero} alt={act.label} className="act-hero-img" />
              <div className="act-hero-grad" style={{ background: `linear-gradient(to top, ${act.gradFrom}88, transparent)` }} />
              <div className="act-hero-pill" style={{ background: `linear-gradient(135deg,${act.gradFrom},${act.gradTo})` }}>
                {act.emoji} {act.label}
              </div>
            </div>
            {/* Photo strip */}
            {act.photos.length > 0 && (
              <div className="act-photo-strip">
                {act.photos.slice(0, 4).map((ph, i) => (
                  <div key={i} className="act-photo-thumb">
                    <img src={ph} alt={`${act.label} ${i + 1}`} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT — wired with useLocation
───────────────────────────────────────── */
export default function Activities() {
  const location              = useLocation();   /* ← ADDED */
  const [activeNav, setActiveNav] = useState("annual");
  const [headerRef, headerInView] = useInView(0.1);

  /* ← ADDED: scroll to section when navbar passes tab */
  useEffect(() => {
    const tab = location.state?.tab;
    if (!tab) return;
    setTimeout(() => {
      const el = document.getElementById(tab);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 110;
        window.scrollTo({ top, behavior: "smooth" });
        setActiveNav(tab);
      }
    }, 180);
  }, [location.state]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "smooth" });
      setActiveNav(id);
    }
  };

  /* track active nav on scroll */
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveNav(e.target.id); }),
      { threshold: 0.35 }
    );
    ACTIVITIES.forEach(a => { const el = document.getElementById(a.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800&display=swap');
        .act-section { font-family:'Nunito',sans-serif; }

        .fade-up { opacity:0; transform:translateY(20px); transition:opacity .55s ease var(--d,0s),transform .55s ease var(--d,0s); }
        .fade-up.vis { opacity:1; transform:none; }

        /* ── Page header ── */
        .act-page-header {
          background:linear-gradient(135deg,#1a2e6e,#2347c5);
          padding:72px 32px 60px; text-align:center; color:#fff;
          position:relative; overflow:hidden;
        }
        .act-page-header::before {
          content:''; position:absolute; inset:0; pointer-events:none;
          background-image:
            linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),
            linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);
          background-size:50px 50px;
        }
        .act-page-eyebrow {
          display:inline-flex; align-items:center; gap:8px;
          background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.25);
          color:#fff; font-size:.72rem; font-weight:800;
          letter-spacing:.12em; text-transform:uppercase;
          padding:6px 18px; border-radius:100px; margin-bottom:16px;
        }
        .act-page-title {
          font-family:'Baloo 2',cursive; font-weight:900;
          font-size:clamp(2rem,5vw,3.2rem); color:#fff; margin-bottom:10px;
        }
        .act-page-title span { color:#ffd54f; }
        .act-page-sub { color:rgba(255,255,255,.7); font-size:.95rem; max-width:540px; margin:0 auto; line-height:1.7; }

        /* ── Quick nav ── */
        .act-quick-nav {
          position:sticky; top:0; z-index:100;
          background:rgba(255,255,255,.97); backdrop-filter:blur(12px);
          border-bottom:1px solid #e8ecf4;
          box-shadow:0 2px 16px rgba(26,46,110,.07);
          padding:0 32px;
        }
        .act-nav-inner {
          max-width:1140px; margin:0 auto;
          display:flex; align-items:center; gap:0;
          overflow-x:auto; scrollbar-width:none;
        }
        .act-nav-inner::-webkit-scrollbar { display:none; }
        .act-nav-btn {
          display:flex; align-items:center; gap:7px;
          padding:15px 22px; font-family:'Baloo 2',cursive;
          font-weight:700; font-size:.86rem; color:#6b7a99;
          background:none; border:none; cursor:pointer;
          border-bottom:3px solid transparent; transition:all .2s;
          white-space:nowrap; flex-shrink:0;
        }
        .act-nav-btn:hover { color:#1a2e6e; }
        .act-nav-btn.active { color:var(--nc); border-bottom-color:var(--nc); }

        /* ── Block ── */
        .act-block-header {
          display:flex; align-items:flex-start; gap:16px; margin-bottom:18px;
        }
        .act-emoji-box {
          font-size:2rem; width:56px; height:56px; border-radius:16px;
          display:flex; align-items:center; justify-content:center; flex-shrink:0;
        }
        .act-eyebrow { display:flex; align-items:center; gap:6px; font-size:.7rem; font-weight:800; letter-spacing:.1em; text-transform:uppercase; margin-bottom:4px; }
        .act-eyebrow-dot { width:5px; height:5px; border-radius:50%; flex-shrink:0; }
        .act-block-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:clamp(1.6rem,3vw,2.2rem); color:#1a2236; margin-bottom:4px; }
        .act-tagline { font-size:.9rem; font-weight:700; }

        .act-stats-row { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:28px; }
        .act-stat { padding:10px 18px; border-radius:12px; border:1.5px solid; text-align:center; min-width:80px; }
        .act-stat-v { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.2rem; }
        .act-stat-l { font-size:.68rem; font-weight:800; color:#6b7a99; text-transform:uppercase; letter-spacing:.06em; }

        .act-content-grid { display:grid; grid-template-columns:1fr 1fr; gap:40px; align-items:start; }
        .act-flip { direction:rtl; }
        .act-flip > * { direction:ltr; }

        .act-desc { font-size:.92rem; color:#4a5568; line-height:1.75; margin-bottom:20px; }
        .act-highlights-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:20px; }
        .act-hl {
          display:flex; align-items:flex-start; gap:10px;
          background:var(--hl); border-radius:12px; padding:12px 14px;
          border:1px solid var(--hc,#2347c5)20;
        }
        .act-hl-icon { font-size:1.2rem; width:34px; height:34px; border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .act-hl-label { font-weight:800; font-size:.8rem; margin-bottom:2px; }
        .act-hl-desc { font-size:.73rem; color:#6b7a99; line-height:1.5; }
        .act-quote {
          font-size:.88rem; font-style:italic; color:#4a5568; line-height:1.7;
          padding:14px 18px 14px 22px; border-left:4px solid; border-radius:0 12px 12px 0;
          margin:0;
        }
        .act-quote-mark { font-family:'Georgia',serif; font-size:2rem; font-style:normal; line-height:0.5; vertical-align:bottom; margin-right:4px; }

        .act-hero-img-wrap { border-radius:20px; overflow:hidden; border:2px solid; position:relative; aspect-ratio:4/3; }
        .act-hero-img { width:100%; height:100%; object-fit:cover; display:block; }
        .act-hero-grad { position:absolute; inset:0; }
        .act-hero-pill {
          position:absolute; bottom:14px; left:14px;
          color:#fff; font-family:'Baloo 2',cursive; font-weight:800; font-size:.8rem;
          padding:6px 14px; border-radius:100px;
          box-shadow:0 2px 10px rgba(0,0,0,.2);
        }
        .act-photo-strip { display:flex; gap:8px; margin-top:10px; }
        .act-photo-thumb { flex:1; border-radius:10px; overflow:hidden; aspect-ratio:4/3; }
        .act-photo-thumb img { width:100%; height:100%; object-fit:cover; display:block; transition:transform .4s; }
        .act-photo-thumb:hover img { transform:scale(1.06); }

        @media(max-width:820px) {
          .act-content-grid { grid-template-columns:1fr; }
          .act-flip { direction:ltr; }
          .act-highlights-grid { grid-template-columns:1fr; }
          .act-quick-nav { padding:0 16px; }
        }
        @media(max-width:500px) {
          .act-photo-strip { display:none; }
          .act-nav-btn { padding:12px 14px; font-size:.78rem; }
        }
      `}</style>

      <div className="act-section">
        {/* Page header */}
        <div className="act-page-header" ref={headerRef}>
          <div className={`act-page-eyebrow fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0s" }}>
            🎓 NVB Activities
          </div>
          <h1 className={`act-page-title fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.07s" }}>
            Beyond Academics — <span>Life at NVB</span>
          </h1>
          <p className={`act-page-sub fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.14s" }}>
            At NVB Public School, we believe in developing the whole child — through events, sports, culture, and competitions that shape confident, well-rounded individuals.
          </p>
        </div>

        {/* Sticky quick nav */}
        <nav className="act-quick-nav">
          <div className="act-nav-inner">
            {ACTIVITIES.map(a => (
              <button
                key={a.id}
                className={`act-nav-btn ${activeNav === a.id ? "active" : ""}`}
                style={{ "--nc": a.color }}
                onClick={() => scrollTo(a.id)}
              >
                {a.emoji} {a.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Activity blocks */}
        {ACTIVITIES.map((act, i) => (
          <ActivityBlock key={act.id} act={act} isEven={i % 2 === 0} />
        ))}
      </div>
    </>
  );
}