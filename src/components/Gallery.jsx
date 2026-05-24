import { useState, useEffect, useRef, useCallback } from "react";

/* ════════════════════════════════════════════
   IMAGE IMPORTS — exact filenames from ./images/
   ════════════════════════════════════════════ */

/* Academics images */
import acCampus   from "./images/ac_campus.jpg";
import acLab      from "./images/ac_lab.jpg";
import acLibrary  from "./images/ac_library.jpg";
import acStudents from "./images/ac_students.jpg";

/* Activities — Annual Function */
import afG1    from "./images/af_g1.jpg";
import afG2    from "./images/af_g2.jpg";
import afG3    from "./images/af_g3.jpg";
import afG4    from "./images/af_g4.jpg";
import afG5    from "./images/af_g5.jpg";
import afG6    from "./images/af_g6.jpg";
import afG7    from "./images/af_g7.jpg";
import afG8    from "./images/af_g8.jpg";
import afG9    from "./images/af_g9.png";
import afHero  from "./images/af_hero.jpg";

/* Activities — Competitions */
import coG1    from "./images/co_g1.jpg";
import coG2    from "./images/co_g2.jpg";
import coG3    from "./images/co_g3.jpg";
import coG4    from "./images/co_g4.jpg";
import coHero  from "./images/co_hero.jpg";

/* Activities — Cultural */
import cuG1    from "./images/cu_g1.jpg";
import cuG2    from "./images/cu_g2.jpg";
import cuG3    from "./images/cu_g3.jpg";
import cuHero  from "./images/cu_hero.jpg";

/* Activities — Sports Day */
import spG1    from "./images/sp_g1.jpg";
import spG2    from "./images/sp_g2.jpg";
import spHero  from "./images/sp_hero.jpg";

/* Hero */
import campusHero from "./images/campus_hero.jpg";

/* Gallery unique photos */
import gAf01   from "./images/g_af01.jpg";
import gAf02   from "./images/g_af02.jpg";
import gAf05   from "./images/g_af05 (1).jpg";
import gAf10   from "./images/g_af10.jpg";
import gAf16   from "./images/g_af16.jpg";
import gCa01   from "./images/g_ca01.jpg";
import gCa04   from "./images/g_ca04.jpg";
import gMc01   from "./images/g_mc01.jpg";
import gSp01   from "./images/g_sp01.jpg";

/* Infrastructure */
import infClG1    from "./images/inf_cl_g1.jpg";
import infClG2    from "./images/inf_cl_g2.jpg";
import infClHero  from "./images/inf_cl_hero.jpg";
import infLabG1   from "./images/inf_lab_g1.jpg";
import infLabG2   from "./images/inf_lab_g2.jpg";
import infLabHero from "./images/inf_lab_hero.jpg";
import infLibG1   from "./images/inf_lib_g1.jpg";
import infLibG2   from "./images/inf_lib_g2.jpg";
import infLibHero from "./images/inf_lib_hero.jpg";
import infSfG1    from "./images/inf_sf_g1.jpg";
import infSfG2    from "./images/inf_sf_g2.jpg";
import infSfHero  from "./images/inf_sf_hero.jpg";
import infSpG1    from "./images/inf_sp_g1.jpg";
import infSpG2    from "./images/inf_sp_g2.jpg";
import infSpHero  from "./images/inf_sp_hero.jpg";

/* ════════════════════════════════════════════
   CATEGORIES
   ════════════════════════════════════════════ */
const CATS = [
  { id:"all",      label:"All Photos",      emoji:"✨", color:"#2347c5", grad:["#1a2e6e","#2347c5"] },
  { id:"annual",   label:"Annual Function",  emoji:"🎭", color:"#ff7043", grad:["#e53935","#ff7043"] },
  { id:"sports",   label:"Sports Day",       emoji:"🏅", color:"#1565c0", grad:["#0d47a1","#1565c0"] },
  { id:"cultural", label:"Cultural Events",  emoji:"🎨", color:"#e91e63", grad:["#880e4f","#e91e63"] },
  { id:"campus",   label:"Campus & Infra",   emoji:"🏫", color:"#00897b", grad:["#00695c","#00897b"] },
  { id:"health",   label:"Health & Welfare", emoji:"💊", color:"#7b1fa2", grad:["#4a148c","#7b1fa2"] },
  { id:"result",   label:"Results",          emoji:"🏆", color:"#ffd54f", grad:["#f57f17","#ffd54f"] },
];

/* ════════════════════════════════════════════
   PHOTO DATA
   span: "normal" | "wide" (2-col) | "tall" (2-row)
   ════════════════════════════════════════════ */
const PHOTOS = [
  /* ─── Annual Function ─── */
  { id:1,  src:gAf01,    cat:"annual",  caption:"Classical dance — girls in red at Annual Function 2026",     span:"tall"   },
  { id:2,  src:afHero,   cat:"annual",  caption:"Annual Function — grand opening stage performance",          span:"wide"   },
  { id:3,  src:gAf02,    cat:"annual",  caption:"Giddha — blue & red costumes, Silver Jubilee celebration",   span:"wide"   },
  { id:4,  src:afG1,     cat:"annual",  caption:"Annual Function dance — girls in red traditional costumes",  span:"normal" },
  { id:5,  src:afG2,     cat:"annual",  caption:"Bhangra performance — energetic cultural ensemble",          span:"normal" },
  { id:6,  src:afG3,     cat:"annual",  caption:"NCC cadets — human pyramid display on stage",                span:"tall"   },
  { id:7,  src:afG4,     cat:"annual",  caption:"NCC cadet flag salute — patriotic tribute",                  span:"normal" },
  { id:8,  src:gAf05,    cat:"annual",  caption:"Pre-Primary students — golden group performance",            span:"wide"   },
  { id:9,  src:afG5,     cat:"annual",  caption:"Junior girls — colourful lehenga dance",                     span:"normal" },
  { id:10, src:afG6,     cat:"annual",  caption:"Boys Bhangra — green & orange traditional costumes",         span:"normal" },
  { id:11, src:afG7,     cat:"annual",  caption:"Pink tutus — junior students About Our School performance",  span:"wide"   },
  { id:12, src:afG8,     cat:"annual",  caption:"Chief guest welcome — Annual Function ceremony",             span:"normal" },
  { id:13, src:afG9,     cat:"annual",  caption:"Trophy distribution — young achievers on the podium",       span:"normal" },
  { id:14, src:gAf10,    cat:"annual",  caption:"Shiva dance — dramatic black costumes on LED stage",        span:"wide"   },
  { id:15, src:gAf16,    cat:"annual",  caption:"Saraswati solo — cultural fancy dress performance",          span:"tall"   },

  /* ─── Sports Day ─── */
  { id:16, src:gSp01,    cat:"sports",  caption:"Sports Day aerial — march-past and student parade",         span:"wide"   },
  { id:17, src:spHero,   cat:"sports",  caption:"Sports ground — volleyball court and open campus field",    span:"wide"   },
  { id:18, src:spG1,     cat:"sports",  caption:"March-past — students in disciplined formation",            span:"normal" },
  { id:19, src:spG2,     cat:"sports",  caption:"Athletes on the field — Annual Sports Day events",          span:"normal" },

  /* ─── Cultural Events ─── */
  { id:20, src:cuHero,   cat:"cultural",caption:"Cultural evening — Haryanvi folk dance performance",        span:"wide"   },
  { id:21, src:cuG1,     cat:"cultural",caption:"Folk dance — traditional Haryanvi costumes on stage",       span:"normal" },
  { id:22, src:cuG2,     cat:"cultural",caption:"Bhangra — energetic boys group dance",                      span:"tall"   },
  { id:23, src:cuG3,     cat:"cultural",caption:"Silver Jubilee cultural show — stage performance",          span:"wide"   },
  { id:24, src:coHero,   cat:"cultural",caption:"VisionSpring health awareness — competition day",           span:"wide"   },
  { id:25, src:coG1,     cat:"cultural",caption:"Award ceremony — student achievers felicitated",            span:"normal" },
  { id:26, src:coG2,     cat:"cultural",caption:"Health camp — students participating in wellness event",    span:"normal" },
  { id:27, src:coG3,     cat:"cultural",caption:"Medical check-up — students lined up for screening",       span:"normal" },
  { id:28, src:coG4,     cat:"cultural",caption:"Prize distribution — competition winners rewarded",         span:"normal" },

  /* ─── Campus & Infrastructure ─── */
  { id:29, src:gCa01,    cat:"campus",  caption:"NVB campus — front view of the main school building",      span:"wide"   },
  { id:30, src:campusHero, cat:"campus",caption:"Drone shot — campus layout and surroundings",              span:"wide"   },
  { id:31, src:infClHero,cat:"campus",  caption:"NVB multi-storey campus — modern school architecture",     span:"normal" },
  { id:32, src:infClG1,  cat:"campus",  caption:"Covered corridor & staircase — safe student movement",     span:"tall"   },
  { id:33, src:infClG2,  cat:"campus",  caption:"Aerial view — spacious and well-planned campus layout",    span:"normal" },
  { id:34, src:gCa04,    cat:"campus",  caption:"NVB Public School main gate — bold & proud entrance",      span:"wide"   },
  { id:35, src:infLabHero,cat:"campus", caption:"Science lab — red benches and blue dividers fully set up", span:"wide"   },
  { id:36, src:infLabG1, cat:"campus",  caption:"Lab apparatus — microscope and experiment instruments",    span:"normal" },
  { id:37, src:infLabG2, cat:"campus",  caption:"Chemistry bench — glassware and scientific apparatus",     span:"normal" },
  { id:38, src:infLibHero,cat:"campus", caption:"NVB Library — spacious reading hall with bookshelves",     span:"wide"   },
  { id:39, src:infLibG1, cat:"campus",  caption:"Book collection — academic, GK and competitive resources", span:"normal" },
  { id:40, src:infLibG2, cat:"campus",  caption:"Reading zone — comfortable seating for quiet study",       span:"normal" },
  { id:41, src:infSpHero,cat:"campus",  caption:"Sports ground aerial — volleyball court and open field",   span:"wide"   },
  { id:42, src:infSpG1,  cat:"campus",  caption:"Sports Day — march-past and athletics events",             span:"normal" },
  { id:43, src:infSpG2,  cat:"campus",  caption:"Ground view — spacious field for cricket and football",    span:"normal" },
  { id:44, src:infSfHero,cat:"campus",  caption:"NVB main gate — secure and prominent school entry",        span:"normal" },
  { id:45, src:infSfG1,  cat:"campus",  caption:"Sanitation facilities — clean and well maintained",        span:"normal" },
  { id:46, src:infSfG2,  cat:"campus",  caption:"School bus — safe daily transport for students",           span:"normal" },
  { id:47, src:acCampus, cat:"campus",  caption:"Campus surroundings — lush green school environment",      span:"wide"   },
  { id:48, src:acStudents,cat:"campus", caption:"Students on campus — everyday school life at NVB",         span:"normal" },
  { id:49, src:acLab,    cat:"campus",  caption:"Lab session — students in the science lab",                span:"normal" },
  { id:50, src:acLibrary,cat:"campus",  caption:"Library — students reading and studying",                  span:"normal" },

  /* ─── Health & Welfare ─── */
  { id:51, src:gMc01,    cat:"health",  caption:"Medical camp — health check-up day at NVB",               span:"wide"   },

  /* ─── Results ─── */
  { id:101, src:"https://res.cloudinary.com/dbqv4cbdy/video/upload/q_auto/f_auto/v1779615004/WhatsApp_Video_2026-05-21_at_7.59.45_PM_1_gwblux.mp4", type:"video", cat:"result", caption:"Student Result Testimonial", span:"tall" },
  { id:102, src:"https://res.cloudinary.com/dbqv4cbdy/video/upload/q_auto/f_auto/v1779615003/WhatsApp_Video_2026-05-21_at_7.59.44_PM_1_bejbte.mp4", type:"video", cat:"result", caption:"Student Result Testimonial", span:"tall" },
  { id:103, src:"https://res.cloudinary.com/dbqv4cbdy/video/upload/q_auto/f_auto/v1779615003/WhatsApp_Video_2026-05-21_at_7.59.45_PM_f12khu.mp4", type:"video", cat:"result", caption:"Student Result Testimonial", span:"tall" },
  { id:104, src:"https://res.cloudinary.com/dbqv4cbdy/video/upload/q_auto/f_auto/v1779615003/WhatsApp_Video_2026-05-21_at_7.59.44_PM_rcxuof.mp4", type:"video", cat:"result", caption:"Student Result Testimonial", span:"tall" },
];

/* ════════════════════════════════════════════
   HELPERS
   ════════════════════════════════════════════ */
function useInView(threshold = 0.05) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

/* ════════════════════════════════════════════
   LIGHTBOX
   ════════════════════════════════════════════ */
function Lightbox({ photos, idx, onClose, onNav }) {
  const photo = photos[idx];
  const cat   = CATS.find(c => c.id === photo.cat);

  useEffect(() => {
    const h = e => {
      if (e.key === "Escape")     onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft")  onNav(-1);
    };
    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [onClose, onNav]);

  return (
    <div className="glb-overlay" onClick={onClose}>
      <div className="glb-box" onClick={e => e.stopPropagation()}>
        <button className="glb-close" onClick={onClose}>✕</button>
        <button className="glb-arrow glb-prev" onClick={() => onNav(-1)}>‹</button>
        <button className="glb-arrow glb-next" onClick={() => onNav(1)}>›</button>

        <div className="glb-img-wrap">
          {photo.type === "video" ? (
            <video src={photo.src} className="glb-img" controls autoPlay key={photo.id} />
          ) : (
            <img src={photo.src} alt={photo.caption} className="glb-img" key={photo.id} />
          )}
        </div>

        <div className="glb-info">
          <div className="glb-cat-pill"
            style={{ background:`${cat.color}25`, color:cat.color, borderColor:`${cat.color}55` }}>
            {cat.emoji} {cat.label}
          </div>
          <p className="glb-caption">{photo.caption}</p>
          <div className="glb-counter">{idx + 1} / {photos.length}</div>
        </div>

        <div className="glb-thumbs">
          {photos.map((p, i) => (
            <button
              key={p.id}
              className={`glb-thumb ${i === idx ? "active" : ""}`}
              style={i === idx ? { borderColor: cat.color } : {}}
              onClick={() => onNav(i - idx)}
            >
              {p.type === "video" ? (
                <video src={p.src} />
              ) : (
                <img src={p.src} alt="" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════
   PHOTO CARD
   ════════════════════════════════════════════ */
function PhotoCard({ photo, globalIdx, onOpen, inView, delay }) {
  const cat = CATS.find(c => c.id === photo.cat);
  return (
    <div
      className={`gc-item gc-${photo.span} fade-up ${inView ? "vis" : ""}`}
      style={{ "--d": `${delay}s` }}
      onClick={() => onOpen(globalIdx)}
    >
      {photo.type === "video" ? (
        <video src={photo.src} className="gc-img" autoPlay muted loop playsInline />
      ) : (
        <img src={photo.src} alt={photo.caption} className="gc-img" loading="lazy" />
      )}
      <div className="gc-overlay">
        <div className="gc-overlay-top">
          <span className="gc-cat-pill" style={{ background:`${cat.color}cc` }}>
            {cat.emoji} {cat.label}
          </span>
          <span className="gc-zoom">⊕</span>
        </div>
        <p className="gc-caption">{photo.caption}</p>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════
   MAIN EXPORT
   ════════════════════════════════════════════ */
export default function Gallery() {
  const [activeCat, setActiveCat] = useState("all");
  const [lbIdx,     setLbIdx]     = useState(null);
  const [headerRef, headerInView] = useInView(0.1);
  const [gridRef,   gridInView]   = useInView(0.04);

  const filtered = activeCat === "all" ? PHOTOS : PHOTOS.filter(p => p.cat === activeCat);
  const openLb   = useCallback(i  => setLbIdx(i),  []);
  const closeLb  = useCallback(() => setLbIdx(null), []);
  const navLb    = useCallback(delta =>
    setLbIdx(i => (i + delta + filtered.length) % filtered.length),
  [filtered.length]);

  const count = id => id === "all" ? PHOTOS.length : PHOTOS.filter(p => p.cat === id).length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800&display=swap');

        /* ══ WRAPPER ══ */
        .gal-section {
          background:#06091a; font-family:'Nunito',sans-serif;
          position:relative; overflow:hidden;
        }
        .gal-section::before {
          content:''; position:absolute; inset:0; pointer-events:none;
          background:
            radial-gradient(ellipse 80% 50% at 20% 10%,rgba(255,112,67,.08) 0%,transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 80%,rgba(35,71,197,.10) 0%,transparent 60%),
            radial-gradient(ellipse 50% 30% at 50% 50%,rgba(123,31,162,.06) 0%,transparent 70%);
        }

        /* ══ HEADER ══ */
        .gal-header { position:relative; z-index:1; padding:72px 40px 0; text-align:center; }

        .gal-eyebrow {
          display:inline-flex; align-items:center; gap:8px;
          background:rgba(255,112,67,.12); border:1px solid rgba(255,112,67,.3);
          color:#ff9a7a; font-size:.72rem; font-weight:800;
          letter-spacing:.12em; text-transform:uppercase;
          padding:6px 18px; border-radius:100px; margin-bottom:18px;
        }
        .gal-dot {
          width:6px; height:6px; border-radius:50%;
          background:#ff7043; box-shadow:0 0 8px #ff7043;
          animation:gdot 2s ease-in-out infinite;
        }
        @keyframes gdot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.5)} }

        .gal-title {
          font-family:'Baloo 2',cursive; font-weight:900;
          font-size:clamp(2.2rem,5vw,3.6rem);
          color:#fff; line-height:1.08; margin-bottom:14px; letter-spacing:-.02em;
        }
        .gal-title span {
          background:linear-gradient(135deg,#ff7043,#ffd54f,#ff7043);
          background-size:200%;
          -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
          animation:gshine 3s linear infinite;
        }
        @keyframes gshine { 0%{background-position:0%} 100%{background-position:200%} }

        .gal-sub {
          color:rgba(255,255,255,.5); font-size:.97rem;
          line-height:1.7; max-width:600px; margin:0 auto 44px;
        }

        .gal-stats { display:flex; justify-content:center; gap:20px; margin-bottom:48px; flex-wrap:wrap; }
        .gal-stat {
          text-align:center; padding:14px 22px;
          background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);
          border-radius:16px; backdrop-filter:blur(8px);
        }
        .gal-stat-v { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.65rem; color:#ff7043; line-height:1; }
        .gal-stat-l { font-size:.68rem; font-weight:700; color:rgba(255,255,255,.4); text-transform:uppercase; letter-spacing:.08em; margin-top:3px; }

        /* ══ STICKY FILTER BAR ══ */
        .gal-filter-wrap {
          position:sticky; top:104px; z-index:80;
          background:rgba(6,9,26,.9); backdrop-filter:blur(18px) saturate(180%);
          border-bottom:1px solid rgba(255,255,255,.07);
          padding:0 40px;
        }
        .gal-filters {
          max-width:1280px; margin:0 auto;
          display:flex; align-items:center; gap:6px;
          overflow-x:auto; scrollbar-width:none; padding:13px 0;
        }
        .gal-filters::-webkit-scrollbar { display:none; }

        .gal-fbtn {
          display:flex; align-items:center; gap:6px;
          padding:9px 18px; border-radius:100px;
          border:1.5px solid rgba(255,255,255,.1);
          background:rgba(255,255,255,.04);
          color:rgba(255,255,255,.55);
          font-family:'Nunito',sans-serif; font-weight:700;
          font-size:.82rem; cursor:pointer; white-space:nowrap;
          transition:all .22s; position:relative; overflow:hidden;
        }
        .gal-fbtn::before {
          content:''; position:absolute; inset:0;
          background:var(--fg); opacity:0;
          transition:opacity .22s; border-radius:100px;
        }
        .gal-fbtn:hover { color:#fff; border-color:rgba(255,255,255,.22); }
        .gal-fbtn:hover::before { opacity:.14; }
        .gal-fbtn.on { color:#fff; border-color:transparent; box-shadow:0 4px 16px var(--fs); }
        .gal-fbtn.on::before { opacity:1; }
        .gal-fbtn > span { position:relative; z-index:1; display:flex; align-items:center; gap:6px; }
        .gal-fcount {
          background:rgba(255,255,255,.18); border-radius:100px;
          font-size:.65rem; font-weight:800; padding:1px 7px;
        }
        .gal-fbtn.on .gal-fcount { background:rgba(255,255,255,.25); }

        /* ══ MASONRY GRID ══ */
        .gal-grid-wrap {
          position:relative; z-index:1;
          max-width:1280px; margin:0 auto;
          padding:40px 40px 80px;
        }
        .gal-grid {
          display:grid;
          grid-template-columns:repeat(4,1fr);
          grid-auto-rows:210px;
          gap:12px;
        }

        .gc-item {
          position:relative; border-radius:16px; overflow:hidden; cursor:pointer;
          background:rgba(255,255,255,.03);
          transition:transform .28s cubic-bezier(.34,1.56,.64,1),box-shadow .28s;
        }
        .gc-item:hover { transform:translateY(-6px) scale(1.01); box-shadow:0 20px 50px rgba(0,0,0,.5); }
        .gc-normal { grid-column:span 1; grid-row:span 1; }
        .gc-wide   { grid-column:span 2; grid-row:span 1; }
        .gc-tall   { grid-column:span 1; grid-row:span 2; }

        .gc-img { width:100%; height:100%; object-fit:cover; display:block; transition:transform .5s ease; }
        .gc-item:hover .gc-img { transform:scale(1.08); }

        .gc-overlay {
          position:absolute; inset:0;
          background:linear-gradient(to top,rgba(0,0,0,.82) 0%,rgba(0,0,0,.12) 45%,transparent 70%);
          display:flex; flex-direction:column; justify-content:flex-end;
          padding:14px; opacity:0; transition:opacity .26s;
        }
        .gc-item:hover .gc-overlay { opacity:1; }

        .gc-overlay-top {
          position:absolute; top:12px; left:12px; right:12px;
          display:flex; justify-content:space-between; align-items:flex-start;
        }
        .gc-cat-pill {
          font-size:.62rem; font-weight:800; color:#fff;
          padding:4px 10px; border-radius:100px;
          letter-spacing:.04em; backdrop-filter:blur(4px);
        }
        .gc-zoom {
          font-size:1.3rem; color:rgba(255,255,255,.85);
          background:rgba(255,255,255,.12); backdrop-filter:blur(4px);
          width:30px; height:30px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          border:1px solid rgba(255,255,255,.2);
          transition:transform .2s,background .2s;
        }
        .gc-item:hover .gc-zoom { transform:scale(1.15); background:rgba(255,255,255,.22); }
        .gc-caption {
          color:#fff; font-size:.74rem; font-weight:700;
          line-height:1.4; margin:0; text-shadow:0 1px 4px rgba(0,0,0,.5);
        }

        .fade-up { opacity:0; transform:translateY(22px); transition:opacity .55s ease var(--d,0s),transform .55s ease var(--d,0s); }
        .fade-up.vis { opacity:1; transform:none; }

        .gal-empty { text-align:center; padding:80px 32px; color:rgba(255,255,255,.3); font-size:1rem; font-weight:600; }
        .gal-empty-ic { font-size:3rem; margin-bottom:12px; }

        /* ══ LIGHTBOX ══ */
        .glb-overlay {
          position:fixed; inset:0; z-index:1000;
          background:rgba(0,0,0,.96);
          display:flex; align-items:center; justify-content:center;
          flex-direction:column; padding:20px;
          animation:lbin .2s ease;
        }
        @keyframes lbin { from{opacity:0} to{opacity:1} }

        .glb-box {
          position:relative; width:100%; max-width:1100px;
          display:flex; flex-direction:column; align-items:center;
          max-height:95vh;
        }
        .glb-close {
          position:absolute; top:-44px; right:0;
          background:rgba(255,255,255,.08); border:1.5px solid rgba(255,255,255,.15);
          color:#fff; border-radius:50%; width:38px; height:38px;
          font-size:1rem; cursor:pointer;
          display:flex; align-items:center; justify-content:center;
          transition:background .2s,transform .2s; z-index:10;
        }
        .glb-close:hover { background:rgba(255,255,255,.2); transform:rotate(90deg); }

        .glb-arrow {
          position:fixed; top:50%; transform:translateY(-50%);
          background:rgba(255,255,255,.08); border:1.5px solid rgba(255,255,255,.15);
          color:#fff; border-radius:50%; width:52px; height:52px;
          font-size:2rem; cursor:pointer;
          display:flex; align-items:center; justify-content:center; line-height:1;
          transition:background .2s; z-index:10;
        }
        .glb-prev { left:20px; } .glb-next { right:20px; }
        .glb-arrow:hover { background:rgba(255,255,255,.2); }

        .glb-img-wrap {
          width:100%; display:flex; justify-content:center; align-items:center;
          max-height:68vh; border-radius:12px; overflow:hidden;
        }
        .glb-img {
          max-width:100%; max-height:68vh; object-fit:contain;
          border-radius:12px; box-shadow:0 24px 80px rgba(0,0,0,.6);
          animation:lbimg .22s ease;
        }
        @keyframes lbimg { from{opacity:0;transform:scale(.96)} to{opacity:1;transform:scale(1)} }

        .glb-info {
          width:100%; display:flex; align-items:center; gap:12px;
          padding:13px 4px 8px; flex-wrap:wrap;
        }
        .glb-cat-pill {
          font-size:.66rem; font-weight:800; letter-spacing:.06em;
          text-transform:uppercase; padding:5px 13px; border-radius:100px;
          border:1.5px solid; flex-shrink:0;
        }
        .glb-caption { color:rgba(255,255,255,.75); font-size:.87rem; font-weight:600; margin:0; flex:1; line-height:1.5; }
        .glb-counter { color:rgba(255,255,255,.3); font-size:.73rem; font-weight:800; flex-shrink:0; letter-spacing:.06em; }

        .glb-thumbs {
          width:100%; display:flex; gap:6px; overflow-x:auto;
          padding:4px 0 8px; scrollbar-width:thin;
          scrollbar-color:rgba(255,255,255,.15) transparent;
        }
        .glb-thumbs::-webkit-scrollbar { height:3px; }
        .glb-thumbs::-webkit-scrollbar-thumb { background:rgba(255,255,255,.15); border-radius:10px; }

        .glb-thumb {
          flex-shrink:0; width:52px; height:40px; border-radius:7px;
          overflow:hidden; cursor:pointer; border:2px solid transparent;
          padding:0; background:none; opacity:.45;
          transition:opacity .2s,border-color .2s,transform .2s;
        }
        .glb-thumb:hover { opacity:.8; }
        .glb-thumb.active { opacity:1; transform:scale(1.08); }
        .glb-thumb img { width:100%; height:100%; object-fit:cover; display:block; }

        /* ══ RESPONSIVE ══ */
        @media (max-width:1024px) { .gal-grid { grid-template-columns:repeat(3,1fr); } }
        @media (max-width:720px) {
          .gal-grid { grid-template-columns:repeat(2,1fr); grid-auto-rows:170px; }
          .gal-header,.gal-grid-wrap { padding-left:18px; padding-right:18px; }
          .gal-filter-wrap { padding:0 16px; }
          .glb-prev { left:8px; } .glb-next { right:8px; }
          .glb-arrow { width:40px; height:40px; font-size:1.5rem; }
        }
        @media (max-width:480px) {
          .gal-grid { grid-auto-rows:140px; }
          .gal-title { font-size:1.9rem; }
        }
      `}</style>

      <section className="gal-section" id="gallery">

        {/* HEADER */}
        <div className="gal-header" ref={headerRef}>
          <div className={`gal-eyebrow fade-up ${headerInView?"vis":""}`} style={{"--d":"0s"}}>
            <span className="gal-dot" /> NVB Photo Gallery
          </div>
          <h2 className={`gal-title fade-up ${headerInView?"vis":""}`} style={{"--d":"0.08s"}}>
            Every Moment.<br /><span>Captured Forever.</span>
          </h2>
          <p className={`gal-sub fade-up ${headerInView?"vis":""}`} style={{"--d":"0.16s"}}>
            From grand stage performances and sports championships to everyday campus life —
            every photograph here tells the story of NVB.
          </p>
          <div className={`gal-stats fade-up ${headerInView?"vis":""}`} style={{"--d":"0.22s"}}>
            {[
              { v:`${PHOTOS.length}+`, l:"Photos"           },
              { v:"6",                 l:"Categories"        },
              { v:"25+",              l:"Years of Memories"  },
              { v:"∞",                l:"Moments"            },
            ].map(s => (
              <div key={s.l} className="gal-stat">
                <div className="gal-stat-v">{s.v}</div>
                <div className="gal-stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* STICKY FILTER BAR */}
        <div className="gal-filter-wrap">
          <div className="gal-filters">
            {CATS.map(cat => (
              <button
                key={cat.id}
                className={`gal-fbtn ${activeCat===cat.id?"on":""}`}
                style={{
                  "--fg":`linear-gradient(135deg,${cat.grad[0]},${cat.grad[1]})`,
                  "--fs":`${cat.color}55`,
                }}
                onClick={() => setActiveCat(cat.id)}
              >
                <span>
                  {cat.emoji} {cat.label}
                  <span className="gal-fcount">{count(cat.id)}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* GRID */}
        <div className="gal-grid-wrap" ref={gridRef}>
          {filtered.length === 0
            ? <div className="gal-empty"><div className="gal-empty-ic">📷</div>No photos yet.</div>
            : (
              <div className="gal-grid">
                {filtered.map((photo, i) => (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    globalIdx={i}
                    onOpen={openLb}
                    inView={gridInView}
                    delay={Math.min(i * 0.04, 0.55)}
                  />
                ))}
              </div>
            )
          }
        </div>

        {/* LIGHTBOX */}
        {lbIdx !== null && (
          <Lightbox
            photos={filtered}
            idx={lbIdx}
            onClose={closeLb}
            onNav={navLb}
          />
        )}
      </section>
    </>
  );
}