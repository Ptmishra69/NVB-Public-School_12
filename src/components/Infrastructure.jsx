import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";   /* ← ADDED */

/* Infrastructure images */
import infClHero  from "./images/inf_cl_hero.jpg";
import infClG1    from "./images/inf_cl_g1.jpg";
import infClG2    from "./images/inf_cl_g2.jpg";
import infLabHero from "./images/inf_lab_hero.jpg";
import infLabG1   from "./images/inf_lab_g1.jpg";
import infLabG2   from "./images/inf_lab_g2.jpg";
import infLibHero from "./images/inf_lib_hero.jpg";
import infLibG1   from "./images/inf_lib_g1.jpg";
import infLibG2   from "./images/inf_lib_g2.jpg";
import infSpHero  from "./images/inf_sp_hero.jpg";
import infSpG1    from "./images/inf_sp_g1.jpg";
import infSpG2    from "./images/inf_sp_g2.jpg";
import infSfHero  from "./images/inf_sf_hero.jpg";
import infSfG1    from "./images/inf_sf_g1.jpg";
import infSfG2    from "./images/inf_sf_g2.jpg";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const FACILITIES = [
  {
    id: "classrooms",
    label: "Classrooms",
    emoji: "🏫",
    tagline: "Smart, Spacious & Student-Centred",
    color: "#2347c5",
    colorLight: "#e8f0fe",
    colorBorder: "#c5d5fa",
    gradient: "linear-gradient(135deg,#1a2e6e,#2347c5)",
    hero: infClHero,
    photos: [infClG1, infClG2],
    stats: [{ v: "20+", l: "Classrooms" }, { v: "Smart", l: "Boards" }, { v: "40+", l: "Per Class" }, { v: "AC/Fan", l: "Ventilated" }],
    overview: "Our bright, ventilated classrooms are designed for focused learning. Each room is equipped with modern furniture, proper lighting, and smart teaching aids that make lessons interactive and engaging.",
    features: [
      { icon: "📱", title: "Smart Class Boards",    desc: "Digital projector-based smart boards for interactive, visual learning." },
      { icon: "💡", title: "Natural Lighting",       desc: "Large windows ensure ample natural light and proper ventilation." },
      { icon: "🪑", title: "Ergonomic Furniture",    desc: "Student-friendly desks and chairs designed for all age groups." },
      { icon: "🔇", title: "Noise-Free Zones",       desc: "Well-insulated rooms maintain a calm, distraction-free environment." },
      { icon: "📚", title: "Subject Corners",        desc: "Dedicated display boards and learning corners for each subject." },
      { icon: "♿", title: "Accessible Design",      desc: "Ramps and accessible facilities for students with special needs." },
    ],
  },
  {
    id: "labs",
    label: "Labs",
    emoji: "🔬",
    tagline: "Hands-On Science & Technology",
    color: "#00897b",
    colorLight: "#e0f2f1",
    colorBorder: "#b2dfdb",
    gradient: "linear-gradient(135deg,#00695c,#00897b)",
    hero: infLabHero,
    photos: [infLabG1, infLabG2],
    stats: [{ v: "3", l: "Labs" }, { v: "Full", l: "Equipment" }, { v: "CBSE", l: "Standard" }, { v: "Safe", l: "Certified" }],
    overview: "Our Science and Computer Labs are fully equipped and maintained to the highest CBSE standards. Students get hands-on experience with experiments and technology from an early age.",
    features: [
      { icon: "⚗️", title: "Physics Lab",           desc: "Complete with optics kits, electrical apparatus, and measurement tools." },
      { icon: "🧪", title: "Chemistry Lab",          desc: "Fully equipped with glassware, chemicals, and safety protocols in place." },
      { icon: "🌱", title: "Biology Lab",            desc: "Microscopes, specimens, models, and dissection kits for life sciences." },
      { icon: "💻", title: "Computer Lab",           desc: "30+ computers with internet connectivity and updated software packages." },
      { icon: "🦺", title: "Safety Standards",       desc: "Fire extinguishers, first-aid kit, and proper ventilation in all labs." },
      { icon: "📋", title: "CBSE Compliance",        desc: "All labs maintained as per CBSE curriculum and safety guidelines." },
    ],
  },
  {
    id: "library",
    label: "Library",
    emoji: "📚",
    tagline: "A World of Knowledge Awaits",
    color: "#7b1fa2",
    colorLight: "#f3e5f5",
    colorBorder: "#ce93d8",
    gradient: "linear-gradient(135deg,#4a148c,#7b1fa2)",
    hero: infLibHero,
    photos: [infLibG1, infLibG2],
    stats: [{ v: "3000+", l: "Books" }, { v: "Quiet", l: "Reading Zone" }, { v: "All", l: "Subjects" }, { v: "Digital", l: "Resources" }],
    overview: "The NVB Library is a sanctuary of knowledge — a spacious, well-organised reading hall with an extensive collection of academic, literary, and reference books for students of all classes.",
    features: [
      { icon: "📖", title: "Extensive Collection",  desc: "3000+ books covering academics, GK, competitive exams, and literature." },
      { icon: "🪑", title: "Reading Tables",         desc: "Comfortable seating arrangements for individual and group study." },
      { icon: "🔇", title: "Quiet Zone",             desc: "A dedicated silent reading space for focused study and concentration." },
      { icon: "📰", title: "Newspapers & Journals",  desc: "Daily newspapers, educational magazines and periodicals available." },
      { icon: "🎯", title: "Reference Section",      desc: "Dictionaries, encyclopaedias, atlases and competitive exam guides." },
      { icon: "📋", title: "Issue & Return System",  desc: "Organised lending system allowing students to borrow books weekly." },
    ],
  },
  {
    id: "sports",
    label: "Sports Facilities",
    emoji: "🏅",
    tagline: "Space to Run, Compete & Excel",
    color: "#1565c0",
    colorLight: "#e3f2fd",
    colorBorder: "#90caf9",
    gradient: "linear-gradient(135deg,#0d47a1,#1565c0)",
    hero: infSpHero,
    photos: [infSpG1, infSpG2],
    stats: [{ v: "Large", l: "Ground" }, { v: "3+", l: "Sports" }, { v: "Annual", l: "Sports Day" }, { v: "Outdoor", l: "Courts" }],
    overview: "NVB Public School has a large open ground and dedicated sports facilities that allow students to develop physical fitness, teamwork, and competitive spirit throughout the academic year.",
    features: [
      { icon: "🏐", title: "Volleyball Court",      desc: "Marked volleyball court on the school ground for inter-house matches." },
      { icon: "🏃", title: "Athletics Track",        desc: "Sprint and relay track used for sports day and regular PT sessions." },
      { icon: "🤸", title: "Kabaddi & Kho-Kho",      desc: "Traditional Indian sports courts encouraging cultural sportsmanship." },
      { icon: "🏏", title: "Cricket Ground",         desc: "Open field used for cricket practice and inter-class tournaments." },
      { icon: "⚽", title: "Football Field",         desc: "Open ground suitable for football matches and training sessions." },
      { icon: "🥇", title: "PT Equipment",           desc: "Basic physical training equipment for warm-ups and fitness training." },
    ],
  },
  {
    id: "safety",
    label: "Safety & Transport",
    emoji: "🚌",
    tagline: "Safe Journeys, Secure Campus",
    color: "#ff7043",
    colorLight: "#fff3f0",
    colorBorder: "#ffab91",
    gradient: "linear-gradient(135deg,#e53935,#ff7043)",
    hero: infSfHero,
    photos: [infSfG1, infSfG2],
    stats: [{ v: "CCTV", l: "Surveillance" }, { v: "Bus", l: "Transport" }, { v: "Clean", l: "Washrooms" }, { v: "Safe", l: "Campus" }],
    overview: "The safety and well-being of every student is our highest priority. NVB Public School maintains a secure campus with CCTV surveillance, clean sanitation facilities, and reliable bus transport.",
    features: [
      { icon: "📹", title: "CCTV Surveillance",     desc: "24/7 camera coverage across all corridors, entrances, and grounds." },
      { icon: "🚌", title: "School Bus Service",     desc: "Dedicated buses covering major routes in and around Rohtak safely." },
      { icon: "🚿", title: "Clean Washrooms",        desc: "Separate, well-maintained washroom facilities for boys and girls." },
      { icon: "💧", title: "Safe Drinking Water",    desc: "Purified drinking water available at multiple points on campus." },
      { icon: "🔒", title: "Secure Entry Gate",      desc: "Controlled entry gate with security personnel monitoring all movement." },
      { icon: "🏥", title: "First Aid Ready",        desc: "First-aid kit and trained staff available on campus at all times." },
    ],
  },
];

/* ─────────────────────────────────────────
   HOOK
───────────────────────────────────────── */
function useInView(t = 0.06) {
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
   FACILITY BLOCK
───────────────────────────────────────── */
function FacilityBlock({ facility, isEven }) {
  const [ref, inView] = useInView(0.06);
  return (
    <div id={facility.id} ref={ref} style={{ padding: "72px 0", background: isEven ? "#fff" : "#f8faff", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 32px" }}>

        {/* Header */}
        <div className={`inf-header fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0s" }}>
          <div className="inf-ebox" style={{ background: facility.colorLight }}>
            {facility.emoji}
          </div>
          <div>
            <div className="inf-eyebrow" style={{ color: facility.color }}>
              <span className="inf-edot" style={{ background: facility.color }} />
              NVB Infrastructure
            </div>
            <h2 className="inf-title">{facility.label}</h2>
            <div className="inf-tagline" style={{ color: facility.color }}>{facility.tagline}</div>
          </div>
          <div className="inf-stats">
            {facility.stats.map(s => (
              <div key={s.l} className="inf-stat" style={{ background: facility.colorLight, borderColor: facility.colorBorder }}>
                <div className="inf-stat-v" style={{ color: facility.color }}>{s.v}</div>
                <div className="inf-stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="inf-rule" style={{ background: facility.colorBorder }} />

        {/* Grid — alternating */}
        <div className={`inf-grid ${!isEven ? "inf-flip" : ""}`}>

          {/* Text */}
          <div className={`fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
            <p className="inf-overview">{facility.overview}</p>
            <div className="inf-feat-label" style={{ color: facility.color }}>
              <span className="inf-edot" style={{ background: facility.color }} />
              Key Features & Highlights
            </div>
            <div className="inf-feat-grid">
              {facility.features.map((f, i) => (
                <div key={f.title} className={`inf-feat fade-up ${inView ? "vis" : ""}`} style={{ "--d": `${0.16 + i * 0.07}s` }}>
                  <div className="inf-ficon" style={{ background: facility.colorLight }}>{f.icon}</div>
                  <div>
                    <div className="inf-ftitle" style={{ color: facility.color }}>{f.title}</div>
                    <p className="inf-fdesc">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Photos */}
          <div className={`fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.12s" }}>
            <div className="inf-hero-wrap" style={{ borderColor: facility.colorBorder }}>
              <img src={facility.hero} alt={facility.label} className="inf-hero-img" />
              <div className="inf-hero-grad" style={{ background: `linear-gradient(to top,${facility.color}88,transparent)` }} />
              <div className="inf-hero-pill" style={{ background: facility.gradient }}>
                {facility.emoji} {facility.label}
              </div>
            </div>
            {facility.photos.length > 0 && (
              <div className="inf-photo-strip">
                {facility.photos.map((ph, i) => (
                  <div key={i} className="inf-photo-thumb">
                    <img src={ph} alt={`${facility.label} ${i + 1}`} />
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
export default function Infrastructure() {
  const location               = useLocation();   /* ← ADDED */
  const [activeNav, setActiveNav] = useState("classrooms");
  const [headerRef, headerInView] = useInView(0.1);

  /* ← ADDED: scroll to section from navbar */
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

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveNav(e.target.id); }),
      { threshold: 0.3 }
    );
    FACILITIES.forEach(f => { const el = document.getElementById(f.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800&display=swap');
        .inf-section { font-family:'Nunito',sans-serif; }

        .fade-up { opacity:0; transform:translateY(20px); transition:opacity .55s ease var(--d,0s),transform .55s ease var(--d,0s); }
        .fade-up.vis { opacity:1; transform:none; }

        /* Page header */
        .inf-page-header {
          background:linear-gradient(135deg,#1a2e6e,#2347c5);
          padding:72px 32px 60px; text-align:center; color:#fff;
          position:relative; overflow:hidden;
        }
        .inf-page-header::before {
          content:''; position:absolute; inset:0; pointer-events:none;
          background-image: linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),
            linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);
          background-size:50px 50px;
        }
        .inf-page-eyebrow {
          display:inline-flex; align-items:center; gap:8px;
          background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.25);
          color:#fff; font-size:.72rem; font-weight:800;
          letter-spacing:.12em; text-transform:uppercase;
          padding:6px 18px; border-radius:100px; margin-bottom:16px;
        }
        .inf-page-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:clamp(2rem,5vw,3.2rem); color:#fff; margin-bottom:10px; }
        .inf-page-title span { color:#ffd54f; }
        .inf-page-sub { color:rgba(255,255,255,.7); font-size:.95rem; max-width:560px; margin:0 auto; line-height:1.7; }

        /* Quick nav */
        .inf-quick-nav {
          position:sticky; top:0; z-index:100;
          background:rgba(255,255,255,.97); backdrop-filter:blur(12px);
          border-bottom:1px solid #e8ecf4; box-shadow:0 2px 16px rgba(26,46,110,.07);
          padding:0 32px;
        }
        .inf-nav-inner {
          max-width:1140px; margin:0 auto;
          display:flex; align-items:center; gap:0;
          overflow-x:auto; scrollbar-width:none;
        }
        .inf-nav-inner::-webkit-scrollbar { display:none; }
        .inf-nav-btn {
          display:flex; align-items:center; gap:7px;
          padding:15px 22px; font-family:'Baloo 2',cursive;
          font-weight:700; font-size:.86rem; color:#6b7a99;
          background:none; border:none; cursor:pointer;
          border-bottom:3px solid transparent; transition:all .2s;
          white-space:nowrap; flex-shrink:0;
        }
        .inf-nav-btn:hover { color:#1a2e6e; }
        .inf-nav-btn.active { color:var(--nc); border-bottom-color:var(--nc); }

        /* Block styles */
        .inf-header { display:flex; align-items:flex-start; gap:16px; margin-bottom:20px; flex-wrap:wrap; }
        .inf-ebox { font-size:2rem; width:56px; height:56px; border-radius:16px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .inf-eyebrow { display:flex; align-items:center; gap:6px; font-size:.7rem; font-weight:800; letter-spacing:.1em; text-transform:uppercase; margin-bottom:4px; }
        .inf-edot { width:5px; height:5px; border-radius:50%; display:inline-block; flex-shrink:0; }
        .inf-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:clamp(1.6rem,3vw,2.2rem); color:#1a2236; margin-bottom:4px; }
        .inf-tagline { font-size:.9rem; font-weight:700; }
        .inf-stats { display:flex; gap:10px; flex-wrap:wrap; margin-left:auto; }
        .inf-stat { padding:10px 16px; border-radius:12px; border:1.5px solid; text-align:center; min-width:72px; }
        .inf-stat-v { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.1rem; }
        .inf-stat-l { font-size:.65rem; font-weight:800; color:#6b7a99; text-transform:uppercase; letter-spacing:.06em; }
        .inf-rule { height:1.5px; margin:16px 0 28px; }

        .inf-grid { display:grid; grid-template-columns:1fr 1fr; gap:40px; align-items:start; }
        .inf-flip { direction:rtl; }
        .inf-flip > * { direction:ltr; }

        .inf-overview { font-size:.92rem; color:#4a5568; line-height:1.75; margin-bottom:18px; }
        .inf-feat-label { display:flex; align-items:center; gap:8px; font-size:.75rem; font-weight:800; letter-spacing:.08em; text-transform:uppercase; margin-bottom:14px; }
        .inf-feat-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
        .inf-feat { display:flex; align-items:flex-start; gap:10px; background:#f8faff; border-radius:12px; padding:12px 14px; border:1px solid #e8ecf4; }
        .inf-ficon { font-size:1.15rem; width:34px; height:34px; border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .inf-ftitle { font-weight:800; font-size:.8rem; margin-bottom:2px; }
        .inf-fdesc { font-size:.72rem; color:#6b7a99; line-height:1.5; }

        .inf-hero-wrap { border-radius:20px; overflow:hidden; border:2px solid; position:relative; aspect-ratio:4/3; margin-bottom:10px; }
        .inf-hero-img { width:100%; height:100%; object-fit:cover; display:block; }
        .inf-hero-grad { position:absolute; inset:0; }
        .inf-hero-pill { position:absolute; bottom:14px; left:14px; color:#fff; font-family:'Baloo 2',cursive; font-weight:800; font-size:.8rem; padding:6px 14px; border-radius:100px; box-shadow:0 2px 10px rgba(0,0,0,.2); }
        .inf-photo-strip { display:flex; gap:8px; }
        .inf-photo-thumb { flex:1; border-radius:10px; overflow:hidden; aspect-ratio:4/3; }
        .inf-photo-thumb img { width:100%; height:100%; object-fit:cover; display:block; transition:transform .4s; }
        .inf-photo-thumb:hover img { transform:scale(1.06); }

        @media(max-width:820px) {
          .inf-grid { grid-template-columns:1fr; }
          .inf-flip { direction:ltr; }
          .inf-feat-grid { grid-template-columns:1fr; }
          .inf-quick-nav { padding:0 16px; }
          .inf-stats { margin-left:0; }
        }
      `}</style>

      <div className="inf-section">
        {/* Page header */}
        <div className="inf-page-header" ref={headerRef}>
          <div className={`inf-page-eyebrow fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0s" }}>
            🏫 NVB Infrastructure
          </div>
          <h1 className={`inf-page-title fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.07s" }}>
            World-Class <span>Facilities</span>
          </h1>
          <p className={`inf-page-sub fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.14s" }}>
            A modern, safe and well-equipped campus designed to give every NVB student the best possible environment to learn, grow, and thrive.
          </p>
        </div>

        {/* Sticky quick nav */}
        <nav className="inf-quick-nav">
          <div className="inf-nav-inner">
            {FACILITIES.map(f => (
              <button
                key={f.id}
                className={`inf-nav-btn ${activeNav === f.id ? "active" : ""}`}
                style={{ "--nc": f.color }}
                onClick={() => scrollTo(f.id)}
              >
                {f.emoji} {f.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Facility blocks */}
        {FACILITIES.map((fac, i) => (
          <FacilityBlock key={fac.id} facility={fac} isEven={i % 2 === 0} />
        ))}
      </div>
    </>
  );
}