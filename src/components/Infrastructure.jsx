import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const FACILITIES = [
  {
    id: "classrooms",
    label: "Classrooms",
    emoji: "🏫",
    color: "#2347c5",
    colorLight: "#f0f4ff",
    colorBorder: "#c8d8f8",
    gradient: "linear-gradient(135deg,#1a2e6e,#2347c5)",
    tagline: "Where Every Lesson Comes Alive",
    overview:
      "Spacious, well-ventilated classrooms designed to inspire curiosity and focus. Each room is equipped with modern furniture, natural lighting, and digital learning tools — creating the ideal environment for academic excellence at every level.",
    features: [
      { icon: "🖥️", title: "Smart Boards",         desc: "Interactive digital boards for engaging, multimedia-rich lessons across all subjects." },
      { icon: "💡", title: "Natural Lighting",       desc: "Large windows designed for optimal natural light, creating a calm, focused atmosphere." },
      { icon: "🪑", title: "Ergonomic Furniture",   desc: "Age-appropriate desks and chairs ensuring comfort and posture throughout the school day." },
      { icon: "❄️", title: "Climate Controlled",    desc: "Fans and ventilation systems maintaining a comfortable temperature year-round." },
      { icon: "📡", title: "Digital Connectivity",  desc: "Classrooms wired for projectors and audio systems for rich multimedia teaching." },
      { icon: "🔇", title: "Quiet & Focused",       desc: "Room layout and design minimise distractions and maximise focus in every session." },
    ],
    stats: [
      { v: "20+",   l: "Classrooms" },
      { v: "35–40", l: "Students/Room" },
      { v: "Smart", l: "Boards" },
      { v: "100%",  l: "Ventilated" },
    ],
    photos: [
      { label: "Main Classroom View",  hint: "Wide angle of seating & board" },
      { label: "Smart Board in Use",   hint: "Teacher demonstrating on board" },
      { label: "Classroom Corridor",   hint: "Outside view & doorway" },
      { label: "Students at Desks",    hint: "Students focused on lesson" },
    ],
  },
  {
    id: "labs",
    label: "Labs",
    emoji: "🔬",
    color: "#00897b",
    colorLight: "#f0faf6",
    colorBorder: "#b2dfdb",
    gradient: "linear-gradient(135deg,#00695c,#00c853)",
    tagline: "Hands-On Science & Technology",
    overview:
      "Our modern laboratories give students the opportunity to experience science and technology beyond textbooks. Equipped with quality instruments and guided by expert faculty, labs turn theory into discovery and build a foundation for future innovators.",
    features: [
      { icon: "⚗️", title: "Physics Lab",           desc: "Mechanics, optics, electricity and modern physics experiments for Classes 9–12." },
      { icon: "🧪", title: "Chemistry Lab",          desc: "Fully stocked with reagents, glassware and safety equipment for practical chemistry." },
      { icon: "🌿", title: "Biology Lab",            desc: "Microscopes, specimens, charts and dissection kits for life science exploration." },
      { icon: "💻", title: "Computer Lab",           desc: "Modern PCs with high-speed internet, programming tools and MS Office for all classes." },
      { icon: "🦺", title: "Safety First",           desc: "All labs equipped with fire extinguishers, first aid kits and safety guidelines." },
      { icon: "👨‍🔬", title: "Expert Lab Staff",      desc: "Dedicated lab assistants trained to support practical sessions safely and effectively." },
    ],
    stats: [
      { v: "4",    l: "Labs" },
      { v: "30+",  l: "Computers" },
      { v: "Fast", l: "Internet" },
      { v: "Safe", l: "Environment" },
    ],
    photos: [
      { label: "Science Lab Overview", hint: "Full lab with all equipment" },
      { label: "Chemistry Bench",      hint: "Close-up of apparatus & reagents" },
      { label: "Computer Lab",         hint: "Row of computers with students" },
      { label: "Biology Specimens",    hint: "Microscope and bio models" },
    ],
  },
  {
    id: "library",
    label: "Library",
    emoji: "📚",
    color: "#f57f17",
    colorLight: "#fff8e1",
    colorBorder: "#ffe082",
    gradient: "linear-gradient(135deg,#e65100,#ffc107)",
    tagline: "Knowledge Without Boundaries",
    overview:
      "The NVB Library is a quiet sanctuary of knowledge — stocked with thousands of books spanning academics, literature, science, history and beyond. A dedicated reading zone invites students to explore, imagine and grow beyond the boundaries of the syllabus.",
    features: [
      { icon: "📖", title: "Academic Collection",    desc: "Complete CBSE/State Board textbooks and reference material for all classes." },
      { icon: "📰", title: "Newspapers & Journals",  desc: "Daily newspapers and educational journals for current awareness and broader knowledge." },
      { icon: "🎯", title: "Competitive Exam Books", desc: "Books for NTSE, Olympiads, JEE, NEET and other competitive examinations." },
      { icon: "🌍", title: "General Knowledge",      desc: "Encyclopaedias, atlases, GK books and magazines for a well-rounded education." },
      { icon: "🪑", title: "Quiet Reading Zone",     desc: "Peaceful seating area for reading, self-study and personal research sessions." },
      { icon: "🔖", title: "Book Lending System",    desc: "Organised system allowing students to borrow books for home reading and project work." },
    ],
    stats: [
      { v: "2000+", l: "Books" },
      { v: "Quiet", l: "Study Zone" },
      { v: "Daily", l: "Newspapers" },
      { v: "All",   l: "Classes" },
    ],
    photos: [
      { label: "Library Hall",         hint: "Wide view of bookshelves & aisles" },
      { label: "Reading Zone",         hint: "Students reading at tables" },
      { label: "Book Collection",      hint: "Shelves organised by subject" },
      { label: "Library Desk",         hint: "Librarian and issue counter" },
    ],
  },
  {
    id: "sports",
    label: "Sports Facilities",
    emoji: "⚽",
    color: "#e53935",
    colorLight: "#fff5f5",
    colorBorder: "#ffcdd2",
    gradient: "linear-gradient(135deg,#b71c1c,#ff5722)",
    tagline: "Play Hard. Train Harder.",
    overview:
      "A sprawling sports ground and well-maintained facilities support the physical development of every NVB student. We firmly believe sport is not a break from learning — it IS learning. Fitness, discipline and teamwork are built right here on our field.",
    features: [
      { icon: "🏏", title: "Cricket Ground",         desc: "Full-sized cricket field with pitch, boundary markings and practice nets." },
      { icon: "⚽", title: "Football Field",         desc: "Marked football ground with goal posts for practice and inter-house matches." },
      { icon: "🏐", title: "Volleyball Court",       desc: "Concrete volleyball court with net posts for competitive play and PE classes." },
      { icon: "🏃", title: "Athletics Track",        desc: "Running track used for sprints, relay training and Annual Sports Day events." },
      { icon: "🏸", title: "Indoor Sports Area",     desc: "Covered space for badminton, table tennis and indoor recreational activities." },
      { icon: "🏋️", title: "Daily PT Sessions",      desc: "Structured physical training for all classes building strength, flexibility and stamina." },
    ],
    stats: [
      { v: "Large", l: "Ground" },
      { v: "5+",    l: "Sports" },
      { v: "Daily", l: "PT Classes" },
      { v: "Annual",l: "Sports Day" },
    ],
    photos: [
      { label: "Main Sports Ground",    hint: "Wide view of entire ground" },
      { label: "Cricket Practice Nets", hint: "Students practising batting" },
      { label: "Football Field",        hint: "Goal post and field marking" },
      { label: "Athletics Track",       hint: "Students during sprint event" },
    ],
  },
  {
    id: "safety",
    label: "Safety & Transport",
    emoji: "🔒",
    color: "#6a1b9a",
    colorLight: "#f5eeff",
    colorBorder: "#ce93d8",
    gradient: "linear-gradient(135deg,#4a148c,#ab47bc)",
    tagline: "Safe Today. Secure Tomorrow.",
    overview:
      "The safety and well-being of every student is our absolute highest priority. NVB is equipped with comprehensive security infrastructure and a reliable transport network — giving every parent complete peace of mind from the moment their child leaves home.",
    features: [
      { icon: "📹", title: "CCTV Surveillance",       desc: "High-definition cameras across all corridors, classrooms and entry points." },
      { icon: "🚪", title: "Controlled Entry & Exit", desc: "No student leaves campus without authorised guardian pickup — verified every day." },
      { icon: "👮", title: "Trained Security Staff",  desc: "Dedicated security personnel present throughout school hours, every single day." },
      { icon: "🚌", title: "School Bus Service",      desc: "Reliable buses covering major routes in and around Rohtak with trained drivers." },
      { icon: "🧯", title: "Fire Safety Equipment",   desc: "Fire extinguishers, smoke detectors and clearly marked emergency exits across campus." },
      { icon: "💧", title: "Safe Drinking Water",     desc: "Purified RO water dispensers regularly maintained and tested for student health." },
    ],
    stats: [
      { v: "24/7",   l: "CCTV Active" },
      { v: "Safe",   l: "Bus Routes" },
      { v: "Secure", l: "Campus" },
      { v: "RO",     l: "Pure Water" },
    ],
    photos: [
      { label: "CCTV Monitor Room",     hint: "Screens showing camera feeds" },
      { label: "School Bus",            hint: "Bus at school gate with students" },
      { label: "School Main Gate",      hint: "Entrance with security staff" },
      { label: "Water Purifier Unit",   hint: "RO dispenser installation" },
    ],
  },
];

/* ─────────────────────────────────────────
   HOOK
───────────────────────────────────────── */
function useInView(threshold = 0.07) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

/* ─────────────────────────────────────────
   PHOTO PLACEHOLDER
───────────────────────────────────────── */
function PhotoPH({ label, hint, color, colorLight, colorBorder, emoji }) {
  return (
    <div className="infph" style={{ "--pc": color, "--pl": colorLight, "--pb": colorBorder }}>
      {/* Corner brackets */}
      <span className="infph-c infph-tl" /><span className="infph-c infph-tr" />
      <span className="infph-c infph-bl" /><span className="infph-c infph-br" />
      <div className="infph-body">
        <div className="infph-icon">{emoji}</div>
        <div className="infph-name">{label}</div>
        <div className="infph-hint">{hint}</div>
        <div className="infph-badge">📷 Client Photo</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   FACILITY BLOCK
───────────────────────────────────────── */
function FacilityBlock({ facility, index, inView }) {
  const isEven = index % 2 === 0;
  return (
    <div
      className="infb"
      id={facility.id}
      style={{ background: isEven ? "#ffffff" : "#f8faff" }}
    >
      <div className="infb-stripe" style={{ background: facility.gradient }} />
      <div className="infb-inner">

        {/* Header */}
        <div className={`infb-header fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0s" }}>
          <div className="infb-header-l">
            <div className="infb-ebox" style={{ background: facility.colorLight, borderColor: facility.colorBorder }}>
              {facility.emoji}
            </div>
            <div>
              <div className="infb-eyebrow" style={{ color: facility.color }}>
                <span className="infb-edot" style={{ background: facility.color }} />
                Facility {String(index + 1).padStart(2, "0")} · Infrastructure
              </div>
              <h3 className="infb-title">{facility.label}</h3>
              <div className="infb-tagline" style={{ color: facility.color }}>{facility.tagline}</div>
            </div>
          </div>
          <div className="infb-stats">
            {facility.stats.map(s => (
              <div key={s.l} className="infb-stat" style={{ background: facility.colorLight, borderColor: facility.colorBorder }}>
                <div className="infb-stat-v" style={{ color: facility.color }}>{s.v}</div>
                <div className="infb-stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="infb-rule" style={{ background: facility.colorBorder }} />

        {/* Content grid — alternating */}
        <div className={`infb-grid ${!isEven ? "infb-flip" : ""}`}>

          {/* Text */}
          <div className={`fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
            <p className="infb-overview">{facility.overview}</p>
            <div className="infb-feat-label" style={{ color: facility.color }}>
              <span className="infb-edot" style={{ background: facility.color }} />
              Key Features & Highlights
            </div>
            <div className="infb-feat-grid">
              {facility.features.map((f, i) => (
                <div
                  key={f.title}
                  className={`infb-feat fade-up ${inView ? "vis" : ""}`}
                  style={{ "--d": `${0.16 + i * 0.07}s`, "--fc": facility.color, "--fl": facility.colorLight, "--fb": facility.colorBorder }}
                >
                  <div className="infb-ficon" style={{ background: facility.colorLight }}>{f.icon}</div>
                  <div>
                    <div className="infb-ftitle" style={{ color: facility.color }}>{f.title}</div>
                    <p className="infb-fdesc">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Photos */}
          <div className={`fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.14s" }}>
            <div className="infb-photo-head">
              <span style={{ color: facility.color }}>📸</span> Photo Gallery
              <span className="infb-photo-sub">— Replace with client photos</span>
            </div>
            <div className="infb-pgrid">
              <div className="infb-pg-big">
                <PhotoPH {...facility.photos[0]} color={facility.color} colorLight={facility.colorLight} colorBorder={facility.colorBorder} emoji={facility.emoji} />
              </div>
              <div className="infb-pg-sm">
                <PhotoPH {...facility.photos[1]} color={facility.color} colorLight={facility.colorLight} colorBorder={facility.colorBorder} emoji={facility.emoji} />
              </div>
              <div className="infb-pg-sm">
                <PhotoPH {...facility.photos[2]} color={facility.color} colorLight={facility.colorLight} colorBorder={facility.colorBorder} emoji={facility.emoji} />
              </div>
              <div className="infb-pg-wide">
                <PhotoPH {...facility.photos[3]} color={facility.color} colorLight={facility.colorLight} colorBorder={facility.colorBorder} emoji={facility.emoji} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN
───────────────────────────────────────── */
export default function Infrastructure() {
  const [activeNav, setActiveNav] = useState("classrooms");
  const [headerRef, headerInView] = useInView(0.1);
  const [sectionViews, setSectionViews] = useState({});

  useEffect(() => {
    const obs = [];
    FACILITIES.forEach(f => {
      const el = document.getElementById(f.id);
      if (!el) return;
      const o1 = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActiveNav(f.id); }, { threshold: 0.2 });
      o1.observe(el); obs.push(o1);
      const o2 = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSectionViews(p => ({ ...p, [f.id]: true })); o2.disconnect(); } }, { threshold: 0.06 });
      o2.observe(el); obs.push(o2);
    });
    return () => obs.forEach(o => o.disconnect());
  }, []);

  const scrollTo = id => {
    const el = document.getElementById(id);
    if (el) { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" }); setActiveNav(id); }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800;900&family=Nunito:wght@400;500;600;700;800&display=swap');

        .inf-section { background:#fff; font-family:'Nunito',sans-serif; position:relative; overflow:hidden; }
        .inf-section::before {
          content:''; position:absolute; inset:0; pointer-events:none; z-index:0;
          background:
            radial-gradient(circle at 8% 12%, rgba(35,71,197,0.04) 0%, transparent 40%),
            radial-gradient(circle at 92% 88%, rgba(255,112,67,0.04) 0%, transparent 40%),
            linear-gradient(rgba(35,71,197,0.02) 1px,transparent 1px),
            linear-gradient(90deg,rgba(35,71,197,0.02) 1px,transparent 1px);
          background-size:100% 100%,100% 100%,54px 54px,54px 54px;
        }

        .fade-up {
          opacity:0; transform:translateY(26px);
          transition:opacity .6s ease var(--d,0s),transform .6s ease var(--d,0s);
        }
        .fade-up.vis { opacity:1; transform:translateY(0); }

        /* ── HEADER ── */
        .inf-hdr { position:relative; z-index:1; padding:90px 32px 0; text-align:center; max-width:1180px; margin:0 auto; }
        .inf-eyebrow {
          display:inline-flex; align-items:center; gap:8px;
          background:rgba(35,71,197,0.07); border:1px solid rgba(35,71,197,0.18);
          color:#2347c5; font-size:.77rem; font-weight:800; letter-spacing:2.5px;
          text-transform:uppercase; padding:6px 18px; border-radius:100px; margin-bottom:20px;
        }
        .inf-edot-pulse {
          width:7px; height:7px; border-radius:50%; background:#2347c5;
          animation:infBlink 1.6s ease-in-out infinite;
        }
        @keyframes infBlink{0%,100%{opacity:1}50%{opacity:.2}}
        .inf-htitle {
          font-family:'Baloo 2',cursive; font-weight:900;
          font-size:clamp(2rem,4.5vw,3.2rem); color:#1a2e6e;
          line-height:1.08; margin-bottom:14px;
        }
        .inf-htitle span { color:#2347c5; }
        .inf-hsub { color:#6b7a99; font-size:1rem; line-height:1.75; max-width:520px; margin:0 auto 48px; }

        /* Overview cards */
        .inf-ovcards {
          display:grid; grid-template-columns:repeat(5,1fr); gap:12px; padding-bottom:52px;
        }
        @media(max-width:860px){ .inf-ovcards{grid-template-columns:repeat(3,1fr);} }
        @media(max-width:520px){ .inf-ovcards{grid-template-columns:repeat(2,1fr);} }
        .inf-ovcard {
          border-radius:18px; padding:20px 14px; text-align:center;
          cursor:pointer; border:2px solid #e2e8f8; background:#fff;
          transition:all .25s;
        }
        .inf-ovcard:hover { transform:translateY(-4px); box-shadow:0 8px 24px rgba(0,0,0,.07); }
        .inf-ovcard.inf-active { transform:translateY(-4px); box-shadow:0 6px 22px rgba(0,0,0,.12); }
        .inf-ovec { font-size:2rem; display:block; margin-bottom:8px; }
        .inf-ovname { font-family:'Baloo 2',cursive; font-weight:800; font-size:.82rem; line-height:1.25; }
        .inf-ovarr { font-size:.7rem; margin-top:4px; font-weight:700; opacity:.7; }

        /* ── STICKY NAV ── */
        .inf-snav {
          position:sticky; top:0; z-index:100;
          background:rgba(255,255,255,.96); backdrop-filter:blur(12px);
          border-bottom:1px solid #e2e8f8; box-shadow:0 2px 14px rgba(26,46,110,.06);
          padding:0 32px;
        }
        .inf-srow {
          max-width:1180px; margin:0 auto; display:flex;
          overflow-x:auto; scrollbar-width:none; gap:0;
        }
        .inf-srow::-webkit-scrollbar{display:none;}
        .inf-sbtn {
          display:flex; align-items:center; gap:7px; padding:15px 22px;
          white-space:nowrap; flex-shrink:0;
          font-family:'Baloo 2',cursive; font-weight:700; font-size:.87rem;
          color:#6b7a99; background:none; border:none; cursor:pointer;
          border-bottom:2.5px solid transparent; transition:all .22s;
        }
        .inf-sbtn:hover { color:#1a2e6e; }
        .inf-sbtn.inf-active { color:var(--nc)!important; border-bottom-color:var(--nc); }

        /* ── FACILITY BLOCKS ── */
        .infb { position:relative; z-index:1; border-bottom:1px solid #edf0fa; }
        .infb-stripe { height:4px; }
        .infb-inner { max-width:1180px; margin:0 auto; padding:56px 32px 68px; }
        @media(max-width:520px){ .infb-inner{padding:36px 20px 52px;} }

        .infb-header {
          display:flex; align-items:flex-start; justify-content:space-between;
          gap:24px; flex-wrap:wrap; margin-bottom:28px;
        }
        .infb-header-l { display:flex; align-items:flex-start; gap:18px; }
        .infb-ebox {
          width:64px; height:64px; border-radius:18px; flex-shrink:0;
          display:flex; align-items:center; justify-content:center;
          font-size:2rem; border:2px solid;
        }
        .infb-eyebrow {
          display:flex; align-items:center; gap:8px; font-size:.72rem;
          font-weight:800; letter-spacing:2px; text-transform:uppercase; margin-bottom:5px;
        }
        .infb-edot { width:7px; height:7px; border-radius:50%; flex-shrink:0; }
        .infb-title {
          font-family:'Baloo 2',cursive; font-weight:900;
          font-size:clamp(1.7rem,3.5vw,2.5rem); color:#1a2e6e; line-height:1.05; margin-bottom:4px;
        }
        .infb-tagline { font-size:.9rem; font-weight:700; font-style:italic; }
        .infb-stats { display:flex; gap:10px; flex-wrap:wrap; align-items:flex-start; }
        .infb-stat {
          border:1.5px solid; border-radius:12px; padding:10px 16px;
          text-align:center; min-width:72px; transition:transform .2s;
        }
        .infb-stat:hover { transform:translateY(-2px); }
        .infb-stat-v { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.2rem; line-height:1; }
        .infb-stat-l { font-size:.68rem; color:#6b7a99; font-weight:700; text-transform:uppercase; letter-spacing:.5px; margin-top:2px; }
        .infb-rule { height:1px; margin-bottom:36px; opacity:.35; }

        /* main grid */
        .infb-grid { display:grid; grid-template-columns:1fr 1fr; gap:52px; align-items:start; }
        .infb-flip { direction:rtl; }
        .infb-flip>* { direction:ltr; }
        @media(max-width:900px){ .infb-grid,.infb-flip{ grid-template-columns:1fr; direction:ltr!important; } }

        .infb-overview { font-size:.97rem; color:#3a4460; line-height:1.82; margin-bottom:30px; }
        .infb-feat-label {
          display:flex; align-items:center; gap:9px; font-weight:800;
          font-size:.76rem; letter-spacing:2.5px; text-transform:uppercase; margin-bottom:16px;
        }
        .infb-feat-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
        @media(max-width:1100px){ .infb-feat-grid{grid-template-columns:1fr;} }

        .infb-feat {
          display:flex; align-items:flex-start; gap:12px;
          background:#fff; border:1.5px solid #e8ecf8;
          border-radius:14px; padding:14px;
          transition:all .22s; position:relative; overflow:hidden;
        }
        .infb-feat::after {
          content:''; position:absolute; left:0; top:0; bottom:0; width:3px;
          background:var(--fc); transform:scaleY(0); transform-origin:bottom; transition:transform .25s; border-radius:14px 0 0 14px;
        }
        .infb-feat:hover { border-color:var(--fb); box-shadow:0 5px 16px rgba(0,0,0,.07); transform:translateX(3px); }
        .infb-feat:hover::after { transform:scaleY(1); }
        .infb-ficon {
          width:38px; height:38px; border-radius:10px; flex-shrink:0;
          display:flex; align-items:center; justify-content:center; font-size:1.2rem;
        }
        .infb-ftitle { font-family:'Baloo 2',cursive; font-weight:800; font-size:.87rem; margin-bottom:3px; }
        .infb-fdesc { font-size:.8rem; color:#6b7a99; line-height:1.55; }

        /* photo side */
        .infb-photo-head {
          display:flex; align-items:center; gap:8px; flex-wrap:wrap;
          font-family:'Baloo 2',cursive; font-weight:800; font-size:.9rem;
          color:#1a2e6e; margin-bottom:14px;
        }
        .infb-photo-sub { font-family:'Nunito',sans-serif; font-size:.75rem; color:#a0aec0; font-style:italic; font-weight:600; }

        .infb-pgrid {
          display:grid;
          grid-template-columns:1.55fr 1fr;
          grid-template-rows:190px 190px;
          gap:10px;
        }
        .infb-pg-big  { grid-row:span 2; }
        .infb-pg-wide { grid-column:span 2; height:130px; }
        @media(max-width:600px){
          .infb-pgrid{ grid-template-columns:1fr 1fr; grid-template-rows:145px 145px; }
          .infb-pg-big{ grid-row:span 1; }
          .infb-pg-wide{ grid-column:span 2; height:105px; }
        }

        /* ── PHOTO PLACEHOLDER ── */
        .infph {
          width:100%; height:100%;
          border-radius:14px; overflow:hidden;
          background:var(--pl); border:2px dashed var(--pb);
          position:relative; transition:all .25s; cursor:default;
        }
        .infph:hover {
          border-style:solid; border-color:var(--pc);
          box-shadow:0 6px 20px rgba(0,0,0,.07); transform:scale(1.015);
        }
        /* corner ticks */
        .infph-c {
          position:absolute; width:12px; height:12px;
          border-color:var(--pc); border-style:solid; opacity:.5; pointer-events:none;
        }
        .infph-tl { top:7px; left:7px; border-width:2px 0 0 2px; }
        .infph-tr { top:7px; right:7px; border-width:2px 2px 0 0; }
        .infph-bl { bottom:7px; left:7px; border-width:0 0 2px 2px; }
        .infph-br { bottom:7px; right:7px; border-width:0 2px 2px 0; }

        .infph-body {
          width:100%; height:100%; min-height:80px;
          display:flex; flex-direction:column; align-items:center; justify-content:center;
          gap:5px; padding:14px; text-align:center;
        }
        .infph-icon { font-size:1.7rem; }
        .infph-name { font-family:'Baloo 2',cursive; font-weight:800; font-size:.78rem; color:var(--pc); line-height:1.3; }
        .infph-hint { font-size:.68rem; color:#a0aec0; line-height:1.35; }
        .infph-badge { font-size:.62rem; font-weight:700; color:var(--pc); opacity:.55; letter-spacing:.5px; margin-top:2px; text-transform:uppercase; }

        /* ── BOTTOM CTA ── */
        .inf-cta {
          position:relative; z-index:1;
          background:linear-gradient(135deg,#1a2e6e,#2347c5);
          padding:72px 32px; text-align:center; overflow:hidden;
        }
        .inf-cta-d { position:absolute; border-radius:50%; background:rgba(255,255,255,.04); pointer-events:none; }
        .inf-cta-d1 { width:480px; height:480px; top:-150px; right:-80px; }
        .inf-cta-d2 { width:300px; height:300px; bottom:-80px; left:4%; }
        .inf-cta-in { max-width:620px; margin:0 auto; position:relative; z-index:1; }
        .inf-cta-badge {
          display:inline-flex; align-items:center; gap:8px;
          background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.2);
          color:#fff; font-size:.77rem; font-weight:800; letter-spacing:2px;
          text-transform:uppercase; padding:6px 18px; border-radius:100px; margin-bottom:22px;
        }
        .inf-cta-title {
          font-family:'Baloo 2',cursive; font-weight:900; color:#fff;
          font-size:clamp(1.6rem,3.5vw,2.4rem); line-height:1.12; margin-bottom:14px;
        }
        .inf-cta-title span { color:#ffc107; }
        .inf-cta-text { color:rgba(255,255,255,.72); font-size:.97rem; line-height:1.75; margin-bottom:30px; }
        .inf-cta-btns { display:flex; justify-content:center; gap:14px; flex-wrap:wrap; }
        .inf-cta-ba {
          font-family:'Baloo 2',cursive; font-weight:800; font-size:.95rem;
          color:#1a2e6e; background:linear-gradient(135deg,#ffc107,#ff9800);
          padding:14px 30px; border-radius:100px; text-decoration:none;
          box-shadow:0 5px 20px rgba(255,193,7,.38); transition:all .22s;
        }
        .inf-cta-ba:hover { transform:translateY(-3px); box-shadow:0 8px 26px rgba(255,193,7,.48); }
        .inf-cta-bb {
          font-family:'Baloo 2',cursive; font-weight:800; font-size:.95rem;
          color:#fff; background:rgba(255,255,255,.1); border:1.5px solid rgba(255,255,255,.28);
          padding:14px 30px; border-radius:100px; text-decoration:none; transition:all .22s;
        }
        .inf-cta-bb:hover { background:rgba(255,255,255,.18); transform:translateY(-2px); }

        @media(max-width:520px){
          .inf-hdr{padding:60px 20px 0;}
          .inf-snav{padding:0 16px;}
          .inf-cta{padding:52px 20px;}
        }
      `}</style>

      <section className="inf-section" id="infrastructure">

        {/* Header */}
        <div className="inf-hdr" ref={headerRef}>
          <div className={`inf-eyebrow fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0s" }}>
            <span className="inf-edot-pulse" /> NVB Campus · Infrastructure
          </div>
          <h2 className={`inf-htitle fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
            Built for Learning,<br /><span>Designed for Excellence</span>
          </h2>
          <p className={`inf-hsub fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.2s" }}>
            Every corner of the NVB campus is thoughtfully designed to support
            academic growth, physical development, creative expression, and the
            safety of every child.
          </p>

          {/* Overview cards */}
          <div className={`inf-ovcards fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.28s" }}>
            {FACILITIES.map(f => (
              <button
                key={f.id}
                className={`inf-ovcard ${activeNav === f.id ? "inf-active" : ""}`}
                onClick={() => scrollTo(f.id)}
                style={activeNav === f.id
                  ? { background: f.colorLight, borderColor: f.colorBorder, boxShadow: `0 6px 22px ${f.color}22` }
                  : {}}
              >
                <span className="inf-ovec">{f.emoji}</span>
                <div className="inf-ovname" style={{ color: activeNav === f.id ? f.color : "#1a2e6e" }}>{f.label}</div>
                <div className="inf-ovarr" style={{ color: f.color }}>{activeNav === f.id ? "▲ Viewing" : "↓ Jump to"}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Sticky nav */}
        <div className="inf-snav">
          <div className="inf-srow">
            {FACILITIES.map(f => (
              <button
                key={f.id}
                className={`inf-sbtn ${activeNav === f.id ? "inf-active" : ""}`}
                style={{ "--nc": f.color }}
                onClick={() => scrollTo(f.id)}
              >
                <span>{f.emoji}</span>{f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Facility blocks */}
        {FACILITIES.map((f, i) => (
          <FacilityBlock key={f.id} facility={f} index={i} inView={!!sectionViews[f.id]} />
        ))}

        {/* Bottom CTA */}
        <div className="inf-cta">
          <div className="inf-cta-d inf-cta-d1" /><div className="inf-cta-d inf-cta-d2" />
          <div className="inf-cta-in">
            <div className="inf-cta-badge">🏫 Visit Our Campus</div>
            <h3 className="inf-cta-title">See It for Yourself —<br /><span>Schedule a Campus Tour</span></h3>
            <p className="inf-cta-text">
              Photos only tell half the story. Come visit NVB Public School and walk through our
              classrooms, labs, library and sports ground in person. Our team will be delighted to show you around.
            </p>
            <div className="inf-cta-btns">
              <a href="#contact" className="inf-cta-ba">📍 Book a Campus Visit</a>
              <a href="#apply"   className="inf-cta-bb">🎓 Apply for Admission</a>
            </div>
          </div>
        </div>

      </section>
    </>
  );
}
