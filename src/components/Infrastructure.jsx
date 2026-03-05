import { useState, useEffect, useRef } from "react";

import infClHero from "./images/inf_cl_hero.jpg";
import infClG1   from "./images/inf_cl_g1.jpg";
import infClG2   from "./images/inf_cl_g2.jpg";
import infLabHero from "./images/inf_lab_hero.jpg";
import infLabG1  from "./images/inf_lab_g1.jpg";
import infLabG2  from "./images/inf_lab_g2.jpg";
import infLibHero from "./images/inf_lib_hero.jpg";
import infLibG1  from "./images/inf_lib_g1.jpg";
import infLibG2  from "./images/inf_lib_g2.jpg";
import infSpHero from "./images/inf_sp_hero.jpg";
import infSpG1   from "./images/inf_sp_g1.jpg";
import infSpG2   from "./images/inf_sp_g2.jpg";
import infSfHero from "./images/inf_sf_hero.jpg";
import infSfG1   from "./images/inf_sf_g1.jpg";
import infSfG2   from "./images/inf_sf_g2.jpg";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const FACILITIES = [
  {
    id: "classrooms",
    label: "Classrooms",
    emoji: "🏫",
    color: "#2347c5",
    grad: ["#1a2e6e", "#2347c5"],
    darkBg: "#060f2e",
    tagline: "Where Every Lesson Comes Alive",
    overview: "Spacious, well-ventilated classrooms designed to inspire curiosity and focus. Each room is equipped with modern furniture, natural lighting and digital learning tools — creating the ideal environment for academic excellence.",
    longDesc: "From the ground floor to the upper halls, every classroom at NVB is built with student comfort in mind. Bright walls, organised displays and a focused atmosphere make each room a space where students want to learn and teachers love to teach.",
    stats: [{ v:"20+", l:"Classrooms" }, { v:"35–40", l:"Per Room" }, { v:"Smart", l:"Boards" }, { v:"100%", l:"Ventilated" }],
    features: [
      { icon:"🖥️", title:"Smart Boards",        desc:"Interactive digital boards for engaging, multimedia-rich lessons across all subjects." },
      { icon:"💡", title:"Natural Lighting",      desc:"Large windows designed for optimal natural light and a calm, focused atmosphere." },
      { icon:"🪑", title:"Ergonomic Furniture",  desc:"Age-appropriate desks and chairs ensuring comfort and posture throughout the day." },
      { icon:"❄️", title:"Climate Controlled",   desc:"Fans and ventilation systems maintaining a comfortable temperature year-round." },
      { icon:"📡", title:"Digital Connectivity", desc:"Classrooms wired for projectors and audio systems for rich multimedia teaching." },
      { icon:"🔇", title:"Quiet & Focused",      desc:"Room layout and design minimise distractions and maximise concentration." },
    ],
    gallery: [
      { img: infClHero, caption: "NVB campus — multi-storey building with modern architecture" },
      { img: infClG1,   caption: "Covered corridor and staircase — safe student movement" },
      { img: infClG2,   caption: "Aerial campus view — spacious and well-planned layout" },
    ],
  },
  {
    id: "labs",
    label: "Labs",
    emoji: "🔬",
    color: "#00897b",
    grad: ["#00695c", "#00c853"],
    darkBg: "#001a17",
    tagline: "Hands-On Science & Technology",
    overview: "Our modern laboratories give students the opportunity to experience science and technology beyond textbooks. Equipped with quality instruments guided by expert faculty, labs turn theory into discovery.",
    longDesc: "The science and computer labs at NVB are fully equipped and maintained to the highest standard. Students from Class 6 onwards have regular practical sessions that reinforce theoretical concepts and build scientific thinking and digital literacy.",
    stats: [{ v:"4", l:"Labs" }, { v:"30+", l:"Computers" }, { v:"Fast", l:"Internet" }, { v:"Safe", l:"Environment" }],
    features: [
      { icon:"⚗️", title:"Physics Lab",          desc:"Mechanics, optics, electricity and modern physics experiments for Classes 9–12." },
      { icon:"🧪", title:"Chemistry Lab",         desc:"Fully stocked with reagents, glassware and safety equipment for practical chemistry." },
      { icon:"🌿", title:"Biology Lab",           desc:"Microscopes, specimens, charts and dissection kits for life science exploration." },
      { icon:"💻", title:"Computer Lab",          desc:"Modern PCs with high-speed internet, programming tools and MS Office for all classes." },
      { icon:"🦺", title:"Safety First",          desc:"All labs equipped with fire extinguishers, first aid kits and safety guidelines." },
      { icon:"👨‍🔬", title:"Expert Lab Staff",     desc:"Dedicated lab assistants trained to support practical sessions safely and effectively." },
    ],
    gallery: [
      { img: infLabHero, caption: "Science lab — red benches, blue dividers and full equipment" },
      { img: infLabG1,   caption: "Lab apparatus — microscope and experiment kits" },
      { img: infLabG2,   caption: "Lab workspace with glassware and scientific instruments" },
    ],
  },
  {
    id: "library",
    label: "Library",
    emoji: "📚",
    color: "#f57f17",
    grad: ["#e65100", "#ffc107"],
    darkBg: "#1a0c00",
    tagline: "Knowledge Without Boundaries",
    overview: "The NVB Library is a quiet sanctuary of knowledge — stocked with thousands of books spanning academics, literature, science, history and beyond. A dedicated reading zone invites students to explore and grow.",
    longDesc: "Lined with well-organised shelves, motivational displays and a comfortable reading area, the library is a cherished space for NVB students. It supports academic learning, independent research and a lifelong love of reading.",
    stats: [{ v:"2000+", l:"Books" }, { v:"Quiet", l:"Study Zone" }, { v:"Daily", l:"Newspapers" }, { v:"All", l:"Classes" }],
    features: [
      { icon:"📖", title:"Academic Collection",   desc:"Complete CBSE textbooks and reference material for all classes and subjects." },
      { icon:"📰", title:"Newspapers & Journals", desc:"Daily newspapers and educational journals for current awareness and broader knowledge." },
      { icon:"🎯", title:"Competitive Exam Books",desc:"Books for NTSE, Olympiads, JEE, NEET and other competitive examinations." },
      { icon:"🌍", title:"General Knowledge",     desc:"Encyclopaedias, atlases, GK books and magazines for a well-rounded education." },
      { icon:"🪑", title:"Quiet Reading Zone",    desc:"Peaceful seating area for reading, self-study and personal research sessions." },
      { icon:"🔖", title:"Book Lending System",   desc:"Organised system allowing students to borrow books for home reading and project work." },
    ],
    gallery: [
      { img: infLibHero, caption: "NVB Library — spacious hall with reading tables and bookshelves" },
      { img: infLibG1,   caption: "Book collection — academic, GK and competitive exam resources" },
      { img: infLibG2,   caption: "Reading zone — comfortable seating for quiet study" },
    ],
  },
  {
    id: "sports",
    label: "Sports Facilities",
    emoji: "⚽",
    color: "#e53935",
    grad: ["#b71c1c", "#ff5722"],
    darkBg: "#1a0505",
    tagline: "Play Hard. Train Harder.",
    overview: "A sprawling sports ground and well-maintained facilities support the physical development of every NVB student. We firmly believe sport builds character — discipline, teamwork and perseverance are built right here.",
    longDesc: "The NVB sports ground hosts our Annual Sports Day, daily PT sessions and inter-house competitions throughout the year. The large open field provides ample space for cricket, football, volleyball and athletics, ensuring every student stays physically active.",
    stats: [{ v:"Large", l:"Ground" }, { v:"5+", l:"Sports" }, { v:"Daily", l:"PT Classes" }, { v:"Annual", l:"Sports Day" }],
    features: [
      { icon:"🏏", title:"Cricket Ground",        desc:"Full-sized cricket field with pitch, boundary markings and practice nets." },
      { icon:"⚽", title:"Football Field",        desc:"Marked football ground with goal posts for practice and inter-house matches." },
      { icon:"🏐", title:"Volleyball Court",      desc:"Concrete volleyball court with net posts for competitive play and PE classes." },
      { icon:"🏃", title:"Athletics Track",       desc:"Running track used for sprints, relay training and Annual Sports Day events." },
      { icon:"🏸", title:"Indoor Sports Area",    desc:"Covered space for badminton, table tennis and indoor recreational activities." },
      { icon:"🏋️", title:"Daily PT Sessions",     desc:"Structured physical training for all classes building strength and stamina." },
    ],
    gallery: [
      { img: infSpHero, caption: "NVB sports ground — volleyball court and open field" },
      { img: infSpG1,   caption: "Annual Sports Day — march-past and athletics events" },
      { img: infSpG2,   caption: "Ground view — spacious field for cricket and football" },
    ],
  },
  {
    id: "safety",
    label: "Safety & Transport",
    emoji: "🔒",
    color: "#6a1b9a",
    grad: ["#4a148c", "#ab47bc"],
    darkBg: "#0e0018",
    tagline: "Safe Today. Secure Tomorrow.",
    overview: "The safety and well-being of every student is our absolute highest priority. NVB is equipped with comprehensive security infrastructure and a reliable transport network — giving every parent complete peace of mind.",
    longDesc: "From the moment a student arrives at our prominently secured main gate to when they return home safely, NVB maintains a vigilant and caring environment. Our CCTV systems, trained staff and clean facilities reflect our unwavering commitment to student welfare.",
    stats: [{ v:"CCTV", l:"Surveillance" }, { v:"Clean", l:"Sanitation" }, { v:"Bus", l:"Routes" }, { v:"24/7", l:"Security" }],
    features: [
      { icon:"📹", title:"CCTV Surveillance",        desc:"High-definition cameras across all corridors, classrooms and entry points." },
      { icon:"🚪", title:"Controlled Entry & Exit",  desc:"No student leaves campus without authorised guardian pickup — verified every day." },
      { icon:"👮", title:"Trained Security Staff",   desc:"Dedicated security personnel present throughout school hours, every day." },
      { icon:"🚌", title:"School Bus Service",       desc:"Reliable buses covering major routes in and around Rohtak with trained drivers." },
      { icon:"🧯", title:"Fire Safety Equipment",    desc:"Fire extinguishers, smoke detectors and clearly marked emergency exits." },
      { icon:"💧", title:"Safe Drinking Water",      desc:"Purified RO water dispensers regularly maintained and tested for student health." },
    ],
    gallery: [
      { img: infSfHero, caption: "NVB Public School main gate — secure and prominent entry" },
      { img: infSfG1,   caption: "Clean sanitation facilities — well maintained washrooms" },
      { img: infSfG2,   caption: "School bus at campus — safe transport for students" },
    ],
  },
];

/* ─────────────────────────────────────────
   HOOK
───────────────────────────────────────── */
function useInView(threshold = 0.08) {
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

/* ─────────────────────────────────────────
   LIGHTBOX
───────────────────────────────────────── */
function Lightbox({ images, startIdx, onClose }) {
  const [idx, setIdx] = useState(startIdx);
  useEffect(() => {
    const h = e => {
      if (e.key === "Escape")      onClose();
      if (e.key === "ArrowRight")  setIdx(i => (i + 1) % images.length);
      if (e.key === "ArrowLeft")   setIdx(i => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [images, onClose]);
  const img = images[idx];
  return (
    <div className="inf-lb-overlay" onClick={onClose}>
      <div className="inf-lb-box" onClick={e => e.stopPropagation()}>
        <button className="inf-lb-close" onClick={onClose}>✕</button>
        <button className="inf-lb-prev" onClick={() => setIdx(i => (i - 1 + images.length) % images.length)}>‹</button>
        <img src={img.img} alt={img.caption} className="inf-lb-img" />
        <button className="inf-lb-next" onClick={() => setIdx(i => (i + 1) % images.length)}>›</button>
        <div className="inf-lb-caption">{img.caption}</div>
        <div className="inf-lb-counter">{idx + 1} / {images.length}</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   GALLERY
───────────────────────────────────────── */
function Gallery({ images, color, inView }) {
  const [lb, setLb] = useState(null);
  return (
    <>
      {lb !== null && <Lightbox images={images} startIdx={lb} onClose={() => setLb(null)} />}
      <div className="inf-gal-grid">
        {images.map((img, i) => (
          <div
            key={i}
            className={`inf-gal-item fade-up ${inView ? "vis" : ""}`}
            style={{ "--d": `${0.05 * i}s` }}
            onClick={() => setLb(i)}
          >
            <img src={img.img} alt={img.caption} className="inf-gal-img" />
            <div className="inf-gal-overlay" style={{ background: `linear-gradient(to top, ${color}dd 0%, transparent 55%)` }}>
              <span className="inf-gal-caption">{img.caption}</span>
              <span className="inf-gal-zoom">🔍</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ─────────────────────────────────────────
   FACILITY BLOCK
───────────────────────────────────────── */
function FacilityBlock({ facility: f, inView }) {
  return (
    <div className="inf-block" id={`inf-${f.id}`}>

      {/* Hero */}
      <div className={`inf-hero fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <img src={f.hero} alt={f.tagline} className="inf-hero-img" />
        <div className="inf-hero-overlay" style={{ background: `linear-gradient(120deg, ${f.darkBg}f0 0%, ${f.darkBg}99 55%, ${f.darkBg}33 100%)` }} />
        <div className="inf-hero-content">
          <div className="inf-hero-badge" style={{ background: `${f.color}28`, borderColor: `${f.color}55`, color: f.color }}>
            {f.emoji} {f.label}
          </div>
          <h2 className="inf-hero-title">{f.tagline}</h2>
          <p className="inf-hero-desc">{f.overview}</p>
          <div className="inf-hero-stats">
            {f.stats.map(s => (
              <div key={s.l} className="inf-stat">
                <div className="inf-stat-val" style={{ color: f.color }}>{s.v}</div>
                <div className="inf-stat-lbl">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About strip */}
      <div className={`inf-about fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        <div className="inf-about-bar" style={{ background: `linear-gradient(135deg, ${f.grad[0]}, ${f.grad[1]})` }} />
        <p className="inf-about-text">{f.longDesc}</p>
      </div>

      {/* Features grid */}
      <div className={`inf-sec-label fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.14s" }}>
        <span className="inf-dot" style={{ background: f.color }} /> Key Features
      </div>
      <div className="inf-features-grid">
        {f.features.map((ft, i) => (
          <div
            key={ft.title}
            className={`inf-feat-card fade-up ${inView ? "vis" : ""}`}
            style={{ "--d": `${0.18 + i * 0.06}s`, "--fc": f.color }}
          >
            <div className="inf-feat-icon">{ft.icon}</div>
            <div className="inf-feat-title">{ft.title}</div>
            <div className="inf-feat-desc">{ft.desc}</div>
          </div>
        ))}
      </div>

      {/* Gallery */}
      <div className={`inf-sec-label fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.35s" }}>
        <span className="inf-dot" style={{ background: f.color }} /> Photo Gallery
        <span className="inf-gal-hint">Click any photo to preview in full</span>
      </div>
      <Gallery images={f.gallery} color={f.color} inView={inView} />
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
export default function Infrastructure() {
  const [activeNav, setActiveNav] = useState("classrooms");
  const [navStuck,  setNavStuck]  = useState(false);
  const [headerRef, headerInView] = useInView(0.1);
  const [bodyRef,   bodyInView]   = useInView(0.03);
  const sectionRef = useRef(null);

  /* sticky logic — same pattern as Activities */
  useEffect(() => {
    const handle = () => {
      const sec = sectionRef.current; if (!sec) return;
      const { top, bottom } = sec.getBoundingClientRect();
      setNavStuck(top <= 104 && bottom > 164);
    };
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  /* highlight active section as user scrolls */
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveNav(e.target.dataset.infId); }),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    FACILITIES.forEach(f => {
      const el = document.getElementById(`inf-${f.id}`);
      if (el) { el.dataset.infId = f.id; obs.observe(el); }
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = id => {
    const el = document.getElementById(`inf-${id}`); if (!el) return;
    const offset = navStuck ? 166 : 112;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
    setActiveNav(id);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;500;600;700;800&display=swap');
        :root { --main-nav: 104px; }

        .inf-section { background: #f7f9ff; font-family: 'Nunito', sans-serif; }

        /* ── HEADER ── */
        .inf-header {
          background: linear-gradient(135deg, #0b163a 0%, #1a2e6e 100%);
          padding: 72px 0 0; text-align: center; position: relative; overflow: hidden;
        }
        .inf-header::before {
          content: ''; position: absolute; inset: 0;
          background-image: radial-gradient(rgba(56,182,255,0.07) 1.5px, transparent 1.5px);
          background-size: 28px 28px;
        }
        .inf-hdr-inner { position: relative; z-index: 1; max-width: 720px; margin: 0 auto; padding: 0 32px; }
        .inf-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(56,182,255,0.12); border: 1px solid rgba(56,182,255,0.25);
          color: #38b6ff; font-size: 0.72rem; font-weight: 800;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 6px 18px; border-radius: 100px; margin-bottom: 16px;
        }
        .inf-eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: #38b6ff; }
        .inf-main-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(2rem, 4vw, 3rem); color: #fff; line-height: 1.12; margin-bottom: 14px;
        }
        .inf-main-title span { color: #38b6ff; }
        .inf-main-sub { color: rgba(255,255,255,0.6); font-size: 0.97rem; line-height: 1.7; margin-bottom: 44px; }

        /* ── Overview cards — centred squares, UNCHANGED shape ── */
        .inf-overview-cards {
          display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;
          padding: 0 32px 52px; position: relative; z-index: 1;
        }
        .inf-ov-card {
          width: 170px; background: rgba(255,255,255,0.07);
          border: 2px solid rgba(255,255,255,0.1);
          border-radius: 18px; padding: 22px 14px 18px;
          cursor: pointer; text-align: center;
          transition: all 0.25s; backdrop-filter: blur(4px);
        }
        .inf-ov-card:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,0.12);
          border-color: rgba(255,255,255,0.2);
        }
        .inf-ov-card.active {
          background: var(--cc); border-color: transparent;
          transform: translateY(-6px);
          box-shadow: 0 12px 36px var(--cs);
        }
        .inf-ov-emoji  { font-size: 2rem; margin-bottom: 8px; }
        .inf-ov-label  { font-family: 'Baloo 2', cursive; font-weight: 800; font-size: 0.82rem; color: #fff; line-height: 1.25; margin-bottom: 4px; }
        .inf-ov-tag    { font-size: 0.67rem; font-weight: 600; color: rgba(255,255,255,0.55); font-style: italic; }

        /* ── STICKY SUBNAV — transparent/invisible until stuck ── */
        .inf-subnav { background: transparent; z-index: 90; transition: background 0.3s, box-shadow 0.3s; }
        .inf-subnav.stuck {
          position: fixed; top: var(--main-nav); left: 0; right: 0;
          background: #fff;
          box-shadow: 0 4px 20px rgba(35,71,197,0.12);
          border-bottom: 2px solid rgba(35,71,197,0.1);
        }
        .inf-subnav-inner {
          max-width: 1180px; margin: 0 auto; padding: 0 32px;
          display: flex; align-items: center; justify-content: center;
          overflow-x: auto; scrollbar-width: none;
        }
        .inf-subnav-inner::-webkit-scrollbar { display: none; }

        /* Buttons: zero-size invisible when not stuck, expand when stuck */
        .inf-nav-btn {
          display: flex; align-items: center; gap: 7px;
          padding: 0; height: 0; overflow: hidden; opacity: 0;
          font-size: 0; border: none; background: none; cursor: pointer;
          white-space: nowrap; color: #6272a4;
          font-family: 'Nunito', sans-serif; font-weight: 700;
          border-bottom: 3px solid transparent; margin-bottom: -2px;
          transition: padding 0.28s, height 0.28s, opacity 0.28s, font-size 0.28s, color 0.2s;
        }
        .inf-subnav.stuck .inf-nav-btn {
          padding: 15px 20px; height: auto; opacity: 1; font-size: 0.84rem; overflow: visible;
        }
        .inf-subnav.stuck .inf-nav-btn:hover { color: #1a2e6e; }
        .inf-subnav.stuck .inf-nav-btn.active {
          color: var(--nb-color, #2347c5);
          border-bottom-color: var(--nb-color, #2347c5);
        }
        .inf-subnav-spacer { height: 52px; display: none; }
        .inf-subnav-spacer.visible { display: block; }

        /* ── CONTENT ── */
        .inf-content { max-width: 1180px; margin: 0 auto; padding: 0 32px 80px; }

        .fade-up { opacity: 0; transform: translateY(22px); transition: opacity 0.6s ease var(--d,0s), transform 0.6s ease var(--d,0s); }
        .fade-up.vis { opacity: 1; transform: translateY(0); }

        /* ── FACILITY BLOCK ── */
        .inf-block { padding-top: 56px; }
        .inf-block:first-child { padding-top: 44px; }

        .inf-hero {
          position: relative; border-radius: 22px; overflow: hidden;
          height: 440px; box-shadow: 0 16px 48px rgba(0,0,0,0.18);
        }
        .inf-hero-img {
          width: 100%; height: 100%; object-fit: cover; object-position: center 40%;
          display: block; transition: transform 7s ease;
        }
        .inf-hero:hover .inf-hero-img { transform: scale(1.04); }
        .inf-hero-overlay { position: absolute; inset: 0; }
        .inf-hero-content {
          position: absolute; left: 44px; top: 50%; transform: translateY(-50%);
          max-width: 520px; z-index: 2;
        }
        .inf-hero-badge {
          display: inline-flex; align-items: center; gap: 6px;
          border: 1.5px solid; border-radius: 100px;
          font-size: 0.72rem; font-weight: 800; letter-spacing: 0.08em;
          text-transform: uppercase; padding: 5px 14px; margin-bottom: 14px;
        }
        .inf-hero-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(1.7rem, 3vw, 2.6rem); color: #fff;
          line-height: 1.1; margin-bottom: 12px;
        }
        .inf-hero-desc { color: rgba(255,255,255,0.72); font-size: 0.88rem; line-height: 1.65; margin-bottom: 24px; }
        .inf-hero-stats { display: flex; gap: 28px; }
        .inf-stat { text-align: center; }
        .inf-stat-val { font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 1.35rem; line-height: 1; }
        .inf-stat-lbl { font-size: 0.68rem; font-weight: 700; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 0.06em; margin-top: 3px; }

        .inf-about {
          display: flex; background: #fff; border-radius: 14px; overflow: hidden;
          border: 1px solid rgba(35,71,197,0.08); box-shadow: 0 3px 12px rgba(35,71,197,0.05);
        }
        .inf-about-bar { width: 5px; flex-shrink: 0; }
        .inf-about-text { padding: 20px 24px; font-size: 0.91rem; color: #3a4665; line-height: 1.72; }

        .inf-sec-label {
          display: flex; align-items: center; gap: 8px;
          font-size: 0.75rem; font-weight: 800; color: #8892b0;
          letter-spacing: 0.1em; text-transform: uppercase; margin-top: 4px;
        }
        .inf-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .inf-gal-hint {
          margin-left: auto; font-size: 0.72rem; color: #a0aec0;
          font-weight: 600; letter-spacing: 0; text-transform: none; font-style: italic;
        }

        .inf-features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .inf-feat-card {
          background: #fff; border-radius: 14px; padding: 20px 18px;
          border: 1px solid rgba(35,71,197,0.08);
          box-shadow: 0 2px 10px rgba(35,71,197,0.04);
          border-top: 3px solid var(--fc);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .inf-feat-card:hover { transform: translateY(-3px); box-shadow: 0 6px 20px rgba(35,71,197,0.1); }
        .inf-feat-icon  { font-size: 1.7rem; margin-bottom: 10px; }
        .inf-feat-title { font-weight: 800; font-size: 0.88rem; color: #1a2e6e; margin-bottom: 5px; }
        .inf-feat-desc  { font-size: 0.78rem; color: #6272a4; line-height: 1.55; }

        /* Gallery */
        .inf-gal-grid {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px;
        }
        .inf-gal-item {
          position: relative; border-radius: 14px; overflow: hidden; cursor: pointer;
          aspect-ratio: 4/3; box-shadow: 0 3px 12px rgba(0,0,0,0.1);
          transition: transform 0.22s, box-shadow 0.22s;
        }
        .inf-gal-item:hover { transform: translateY(-4px) scale(1.01); box-shadow: 0 10px 28px rgba(0,0,0,0.18); }
        .inf-gal-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s; }
        .inf-gal-item:hover .inf-gal-img { transform: scale(1.06); }
        .inf-gal-overlay {
          position: absolute; inset: 0; display: flex;
          flex-direction: column; justify-content: flex-end;
          padding: 14px 16px; opacity: 0; transition: opacity 0.25s;
        }
        .inf-gal-item:hover .inf-gal-overlay { opacity: 1; }
        .inf-gal-caption { color: #fff; font-size: 0.78rem; font-weight: 700; line-height: 1.4; }
        .inf-gal-zoom {
          position: absolute; top: 12px; right: 12px;
          background: rgba(255,255,255,0.15); backdrop-filter: blur(4px);
          border-radius: 50%; width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.9rem; border: 1px solid rgba(255,255,255,0.2);
        }

        .inf-divider { height: 1px; background: rgba(35,71,197,0.08); margin: 12px 0 0; }

        /* Lightbox */
        .inf-lb-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.93);
          z-index: 1000; display: flex; align-items: center; justify-content: center;
          animation: lbFadeIn 0.2s ease;
        }
        @keyframes lbFadeIn { from { opacity: 0; } to { opacity: 1; } }
        .inf-lb-box {
          position: relative; max-width: 90vw; max-height: 90vh;
          display: flex; flex-direction: column; align-items: center;
        }
        .inf-lb-img { max-width: 90vw; max-height: 80vh; object-fit: contain; border-radius: 8px; box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
        .inf-lb-close {
          position: absolute; top: -44px; right: 0;
          background: rgba(255,255,255,0.1); border: 1.5px solid rgba(255,255,255,0.2);
          color: #fff; border-radius: 50%; width: 36px; height: 36px;
          font-size: 1rem; cursor: pointer; display: flex; align-items: center; justify-content: center;
          transition: background 0.2s;
        }
        .inf-lb-close:hover { background: rgba(255,255,255,0.22); }
        .inf-lb-prev, .inf-lb-next {
          position: fixed; top: 50%; transform: translateY(-50%);
          background: rgba(255,255,255,0.1); border: 1.5px solid rgba(255,255,255,0.2);
          color: #fff; border-radius: 50%; width: 48px; height: 48px;
          font-size: 1.8rem; cursor: pointer; display: flex;
          align-items: center; justify-content: center; line-height: 1;
          transition: background 0.2s;
        }
        .inf-lb-prev { left: 20px; } .inf-lb-next { right: 20px; }
        .inf-lb-prev:hover, .inf-lb-next:hover { background: rgba(255,255,255,0.22); }
        .inf-lb-caption { color: rgba(255,255,255,0.75); font-size: 0.85rem; margin-top: 12px; text-align: center; max-width: 600px; font-weight: 600; }
        .inf-lb-counter { color: rgba(255,255,255,0.4); font-size: 0.75rem; margin-top: 6px; font-weight: 700; }

        /* RESPONSIVE */
        @media (max-width: 960px) {
          .inf-features-grid { grid-template-columns: repeat(2, 1fr); }
          .inf-hero { height: 340px; }
          .inf-hero-content { left: 24px; max-width: 80%; }
        }
        @media (max-width: 640px) {
          .inf-content { padding: 0 16px 60px; }
          .inf-hdr-inner { padding: 0 16px; }
          .inf-overview-cards { gap: 8px; padding: 0 14px 44px; }
          .inf-ov-card { width: 130px; padding: 16px 10px 14px; }
          .inf-ov-emoji { font-size: 1.6rem; }
          .inf-hero { height: 260px; }
          .inf-hero-stats { gap: 14px; }
          .inf-features-grid { grid-template-columns: 1fr; }
          .inf-gal-grid { grid-template-columns: repeat(2, 1fr); }
          .inf-subnav-inner { justify-content: flex-start; }
          .inf-subnav.stuck .inf-nav-btn { padding: 13px 12px; font-size: 0.76rem; }
          .inf-lb-prev { left: 8px; } .inf-lb-next { right: 8px; }
        }
      `}</style>

      <section className="inf-section" id="infrastructure" ref={sectionRef}>

        {/* ── Header ── */}
        <div className="inf-header" ref={headerRef}>
          <div className="inf-hdr-inner">
            <div className={`inf-eyebrow fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0s" }}>
              <span className="inf-eyebrow-dot" /> Our Campus
            </div>
            <h2 className={`inf-main-title fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
              Built for Learning,<br /><span>Designed for Excellence</span>
            </h2>
            <p className={`inf-main-sub fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.2s" }}>
              Every corner of the NVB campus is thoughtfully designed to support
              academic growth, physical development, creative expression and the safety of every child.
            </p>
          </div>

          {/* Overview cards — centred square cards, shape unchanged */}
          <div className={`inf-overview-cards fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.3s" }}>
            {FACILITIES.map(f => (
              <button
                key={f.id}
                className={`inf-ov-card ${activeNav === f.id ? "active" : ""}`}
                style={{
                  "--cc": `linear-gradient(135deg, ${f.grad[0]}, ${f.grad[1]})`,
                  "--cs": `${f.color}55`
                }}
                onClick={() => scrollTo(f.id)}
              >
                <div className="inf-ov-emoji">{f.emoji}</div>
                <div className="inf-ov-label">{f.label}</div>
                <div className="inf-ov-tag">{f.tagline}</div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Sticky subnav: invisible until scroll, morphs into thin bar ── */}
        <div className={`inf-subnav ${navStuck ? "stuck" : ""}`}>
          <div className="inf-subnav-inner">
            {FACILITIES.map(f => (
              <button
                key={f.id}
                className={`inf-nav-btn ${activeNav === f.id ? "active" : ""}`}
                style={{ "--nb-color": f.color }}
                onClick={() => scrollTo(f.id)}
              >
                <span>{f.emoji}</span> {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className={`inf-subnav-spacer ${navStuck ? "visible" : ""}`} />

        {/* ── Facility blocks ── */}
        <div className="inf-content" ref={bodyRef}>
          {FACILITIES.map((f, i) => (
            <div key={f.id}>
              <FacilityBlock facility={f} inView={bodyInView} />
              {i < FACILITIES.length - 1 && <div className="inf-divider" />}
            </div>
          ))}
        </div>

      </section>
    </>
  );
}