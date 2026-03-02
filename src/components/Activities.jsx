import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const ACTIVITIES_DATA = [
  {
    id: "annual",
    label: "Annual Function",
    emoji: "🎭",
    color: "#ff7043",
    colorDark: "#bf360c",
    colorLight: "#fff3f0",
    gradientFrom: "#ff7043",
    gradientTo: "#ff5722",
    darkBg: "#2a0d05",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&auto=format&fit=crop&q=80",
    imageAlt: "Students performing at annual function",
    tagline: "A Night to Remember",
    desc: "Our Grand Annual Function is the most awaited celebration of the academic year — a spectacular showcase of talent, hard work, and creativity where every student takes centre stage.",
    longDesc: "From dramatic performances and classical dances to musical recitals and award ceremonies, the Annual Function brings together students, parents, faculty, and the entire NVB community for an unforgettable evening. Every class participates, every achievement is recognised, and every child shines.",
    highlights: [
      { icon: "🎬", label: "Drama & Theatre",     desc: "Original stage plays and skits performed by students across all classes." },
      { icon: "💃", label: "Dance Performances",  desc: "Classical, folk and fusion dance routines choreographed and rehearsed with dedication." },
      { icon: "🎵", label: "Music & Singing",      desc: "Vocal performances, instrumental recitals and group choir presentations." },
      { icon: "🏅", label: "Award Ceremony",       desc: "Academic toppers, sports champions and special achievers are honoured on stage." },
      { icon: "👨‍👩‍👧", label: "Parent Participation", desc: "Parents are invited as honoured guests to witness their child's talent and achievements." },
      { icon: "🎤", label: "Chief Guest Address",  desc: "Distinguished guest speakers and dignitaries grace the occasion every year." },
    ],
    quote: "Every child deserves a moment to shine — Annual Function is that moment.",
    stats: [
      { v: "500+", l: "Audience" },
      { v: "200+", l: "Performers" },
      { v: "1 Day", l: "Grand Event" },
      { v: "All", l: "Classes" },
    ],
  },
  {
    id: "sports",
    label: "Sports Day",
    emoji: "🏅",
    color: "#1565c0",
    colorDark: "#0d47a1",
    colorLight: "#e8f0fe",
    gradientFrom: "#1565c0",
    gradientTo: "#0d47a1",
    darkBg: "#040d20",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&auto=format&fit=crop&q=80",
    imageAlt: "Students competing on Sports Day",
    tagline: "Sweat, Spirit & Victory",
    desc: "Annual Sports Day at NVB is a full day of athletic excellence — celebrating physical fitness, sportsmanship, team spirit, and the thrill of healthy competition among all students.",
    longDesc: "From the disciplined march-past to the exciting relay races and field events, Sports Day reflects our deep belief that a healthy body nurtures a healthy mind. Inter-house competition adds excitement while building team identity and school pride.",
    highlights: [
      { icon: "🏃", label: "Track Events",         desc: "100m, 200m, 400m sprints and relay races for all age groups." },
      { icon: "⚽", label: "Field & Team Sports",   desc: "Football, volleyball, kabaddi and cricket matches between houses." },
      { icon: "🎽", label: "March Past",            desc: "A disciplined and spirited march past by all students opens the event." },
      { icon: "🥊", label: "Athletics Events",      desc: "Long jump, high jump, shot put and other field events for seniors." },
      { icon: "🏡", label: "Inter-House Contest",   desc: "Four school houses compete for the coveted Sports Day trophy." },
      { icon: "🥇", label: "Medal Ceremony",        desc: "Medals, trophies and certificates awarded to winners and runners-up." },
    ],
    quote: "Sports build character, courage, and the will to never give up.",
    stats: [
      { v: "4", l: "Houses" },
      { v: "15+", l: "Events" },
      { v: "300+", l: "Athletes" },
      { v: "1 Day", l: "Full Event" },
    ],
  },
  {
    id: "cultural",
    label: "Cultural Events",
    emoji: "🎨",
    color: "#7b1fa2",
    colorDark: "#4a148c",
    colorLight: "#f3e5f5",
    gradientFrom: "#7b1fa2",
    gradientTo: "#4a148c",
    darkBg: "#120820",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=900&auto=format&fit=crop&q=80",
    imageAlt: "Students celebrating cultural events",
    tagline: "Celebrate Every Culture",
    desc: "Cultural events at NVB are vibrant celebrations of our rich heritage, diverse traditions, and shared national identity — fostering pride, unity, and artistic expression in every student.",
    longDesc: "From the patriotic grandeur of Republic Day and Independence Day to the colourful joy of Diwali, Holi and Basant Panchami — every festival is an opportunity for students to connect with their roots, express creatively, and celebrate together as one school family.",
    highlights: [
      { icon: "🇮🇳", label: "Republic & Independence Day", desc: "Flag hoisting, patriotic performances and guest address on national days." },
      { icon: "🪔", label: "Diwali Celebrations",   desc: "Rangoli competitions, lamp lighting and cultural performances." },
      { icon: "🎨", label: "Art Exhibitions",        desc: "Student artwork displayed and judged across painting, craft and collage." },
      { icon: "🌺", label: "Basant Panchami / Holi", desc: "Seasonal festivals celebrated with colour, music and traditional customs." },
      { icon: "🎤", label: "Inter-Class Competitions", desc: "Elocution, poetry, fancy dress and debate during cultural week." },
      { icon: "🥁", label: "Folk Music & Dance",     desc: "Traditional Haryanvi and other folk art forms showcased by students." },
    ],
    quote: "Culture is the soul of a nation — we celebrate it every day at NVB.",
    stats: [
      { v: "10+", l: "Festivals" },
      { v: "Year", l: "Round Events" },
      { v: "All", l: "Classes" },
      { v: "∞", l: "Creativity" },
    ],
  },
  {
    id: "competitions",
    label: "Competitions",
    emoji: "🏆",
    color: "#00695c",
    colorDark: "#004d40",
    colorLight: "#e0f2f1",
    gradientFrom: "#00695c",
    gradientTo: "#004d40",
    darkBg: "#001a15",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900&auto=format&fit=crop&q=80",
    imageAlt: "Students participating in academic competitions",
    tagline: "Compete. Excel. Grow.",
    desc: "Competitions at NVB sharpen students' minds, build confidence, and encourage them to push beyond their limits — both within school and on inter-school and national platforms.",
    longDesc: "We believe competitions are not just about winning — they're about preparation, perseverance and growth. NVB students regularly participate in a wide range of academic, creative and sports competitions, bringing home laurels and invaluable life experiences.",
    highlights: [
      { icon: "🎙️", label: "Debate & Elocution",   desc: "Intra and inter-school debate competitions developing oratory and critical thinking." },
      { icon: "🔬", label: "Science Olympiad",       desc: "Students participate in NTSE, SOF and other national science competitions." },
      { icon: "🧮", label: "Quiz Competitions",      desc: "General knowledge, current affairs and subject-specific quiz bowls." },
      { icon: "🖌️", label: "Drawing & Craft",        desc: "Art, painting and handcraft competitions for all age groups." },
      { icon: "✍️", label: "Essay & Poem Writing",   desc: "Written expression competitions that develop language and creativity." },
      { icon: "💻", label: "Tech & STEM Events",     desc: "Model-making, science fair and coding competitions for upper classes." },
    ],
    quote: "Champions are not born — they are built through practice, persistence and passion.",
    stats: [
      { v: "20+", l: "Competition Types" },
      { v: "Inter", l: "School Level" },
      { v: "Nat'l", l: "Olympiads" },
      { v: "🏆", l: "Awards Won" },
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
   SINGLE ACTIVITY BLOCK
───────────────────────────────────────── */
function ActivityBlock({ activity, index }) {
  const [ref, inView] = useInView(0.07);
  const isEven = index % 2 === 0;

  return (
    <div className="act-block" ref={ref} id={activity.id}>

      {/* ── Hero banner ── */}
      <div
        className={`act-hero fade-in-hero ${inView ? "vis" : ""}`}
        style={{ "--delay": "0s" }}
      >
        {/* Background image */}
        <div className="act-hero-img-wrap">
          <img
            src={activity.image}
            alt={activity.imageAlt}
            className="act-hero-img"
          />
          <div className="act-hero-img-overlay" style={{
            background: `linear-gradient(120deg, ${activity.darkBg}f0 0%, ${activity.darkBg}b0 50%, ${activity.darkBg}70 100%)`
          }} />
        </div>

        {/* Decorative shapes */}
        <div className="act-hero-shape act-shape-1" style={{ background: activity.color + "18" }} />
        <div className="act-hero-shape act-shape-2" style={{ background: activity.color + "10" }} />
        <div className="act-hero-grid" />

        {/* Content overlay */}
        <div className="act-hero-content">
          <div className="act-hero-inner">
            <div
              className={`act-hero-left ${inView ? "act-slide-left" : ""}`}
              style={{ animationDelay: "0.15s" }}
            >
              {/* Number + emoji */}
              <div className="act-hero-num-row">
                <div className="act-num-badge" style={{ background: activity.color + "30", borderColor: activity.color + "60", color: activity.color }}>
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="act-emoji-badge">{activity.emoji}</div>
              </div>

              <h2 className="act-hero-title">{activity.label}</h2>
              <div className="act-hero-tagline" style={{ color: activity.color }}>
                — {activity.tagline}
              </div>
              <p className="act-hero-desc">{activity.desc}</p>

              {/* Stats row */}
              <div className="act-hero-stats">
                {activity.stats.map((s) => (
                  <div key={s.l} className="act-stat" style={{ borderColor: activity.color + "40" }}>
                    <div className="act-stat-v" style={{ color: activity.color }}>{s.v}</div>
                    <div className="act-stat-l">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: quote card */}
            <div
              className={`act-hero-right ${inView ? "act-slide-right" : ""}`}
              style={{ animationDelay: "0.3s" }}
            >
              <div className="act-quote-card" style={{ borderColor: activity.color + "50" }}>
                <div className="act-quote-mark" style={{ color: activity.color }}>"</div>
                <p className="act-quote-text">{activity.quote}</p>
                <div className="act-quote-bar" style={{ background: `linear-gradient(90deg, ${activity.gradientFrom}, ${activity.gradientTo})` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Details section ── */}
      <div className="act-details" style={{ background: activity.colorLight }}>
        <div className="act-details-inner">

          {/* Long description */}
          <div className={`act-long-desc fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
            <div className="act-section-label" style={{ color: activity.color }}>
              <span className="act-label-dot" style={{ background: activity.color }} />
              About This Event
            </div>
            <p className="act-long-text">{activity.longDesc}</p>
          </div>

          {/* Highlights grid */}
          <div className={`act-highlights-label fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.18s" }}>
            <span className="act-label-dot" style={{ background: activity.color }} />
            <span style={{ color: activity.colorDark, fontWeight: 800, fontSize: "0.78rem", letterSpacing: "2.5px", textTransform: "uppercase" }}>
              Key Highlights
            </span>
          </div>

          <div className="act-highlights-grid">
            {activity.highlights.map((h, i) => (
              <div
                key={h.label}
                className={`act-highlight-card fade-up ${inView ? "vis" : ""}`}
                style={{
                  "--d": `${0.22 + i * 0.08}s`,
                  "--hc": activity.color,
                  "--hcl": activity.colorLight,
                }}
              >
                <div className="act-hl-icon" style={{ background: activity.color + "18" }}>{h.icon}</div>
                <div className="act-hl-body">
                  <div className="act-hl-title" style={{ color: activity.colorDark }}>{h.label}</div>
                  <p className="act-hl-desc">{h.desc}</p>
                </div>
                <div className="act-hl-bar" style={{ background: `linear-gradient(90deg, ${activity.gradientFrom}, ${activity.gradientTo})` }} />
              </div>
            ))}
          </div>

          {/* Photo placeholder strip */}
          <div className={`act-photo-strip fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.72s" }}>
            <div className="act-photo-strip-label">
              <span>📸</span> Event Photo Gallery
              <span className="act-photo-placeholder-tag">— Photos coming from client</span>
            </div>
            <div className="act-photo-placeholders">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="act-photo-ph"
                  style={{ background: `linear-gradient(135deg, ${activity.color}15, ${activity.color}30)`, borderColor: activity.color + "30" }}
                >
                  <div className="act-photo-ph-icon">{activity.emoji}</div>
                  <div className="act-photo-ph-text">Photo {i + 1}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Divider between blocks */}
      {index < ACTIVITIES_DATA.length - 1 && (
        <div className="act-block-divider">
          <div className="act-divider-line" style={{ background: `linear-gradient(90deg, transparent, ${activity.color}40, ${ACTIVITIES_DATA[index + 1].color}40, transparent)` }} />
          <div className="act-divider-dot" style={{ background: `linear-gradient(135deg, ${activity.color}, ${ACTIVITIES_DATA[index + 1].color})` }}>
            ✦
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
export default function Activities() {
  const [activeNav, setActiveNav] = useState("annual");
  const [headerRef, headerInView] = useInView(0.1);

  // Smooth scroll to activity block
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 90;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
      setActiveNav(id);
    }
  };

  // Track which section is in view for nav highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    ACTIVITIES_DATA.forEach((a) => {
      const el = document.getElementById(a.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800;900&family=Nunito:wght@400;500;600;700;800&family=Lora:ital,wght@1,400;1,600&display=swap');

        /* ── wrapper ── */
        .activities-section {
          background: #fff;
          font-family: 'Nunito', sans-serif;
          position: relative;
        }

        /* ── animations ── */
        .fade-up {
          opacity: 0; transform: translateY(26px);
          transition: opacity 0.6s ease var(--d,0s), transform 0.6s ease var(--d,0s);
        }
        .fade-up.vis { opacity:1; transform:translateY(0); }

        .fade-in-hero { opacity:0; transition: opacity 0.7s ease var(--delay,0s); }
        .fade-in-hero.vis { opacity:1; }

        .act-slide-left {
          opacity:0; transform:translateX(-40px);
          animation: none;
        }
        .act-slide-left.act-slide-left {
          animation: slideFromLeft 0.8s ease forwards;
        }
        @keyframes slideFromLeft {
          from { opacity:0; transform:translateX(-40px); }
          to   { opacity:1; transform:translateX(0); }
        }
        .act-slide-right {
          animation: slideFromRight 0.8s ease forwards;
        }
        @keyframes slideFromRight {
          from { opacity:0; transform:translateX(40px); }
          to   { opacity:1; transform:translateX(0); }
        }

        /* ── Section header ── */
        .act-section-header {
          text-align: center;
          padding: 90px 32px 0;
          max-width: 1180px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }
        .act-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(255,112,67,0.09); border: 1px solid rgba(255,112,67,0.22);
          color: #ff7043; font-size: 0.77rem; font-weight: 800;
          letter-spacing: 2.5px; text-transform: uppercase;
          padding: 6px 18px; border-radius: 100px; margin-bottom: 20px;
        }
        .act-eyebrow-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #ff7043; animation: actBlink 1.6s ease-in-out infinite;
        }
        @keyframes actBlink { 0%,100%{opacity:1}50%{opacity:0.2} }
        .act-main-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(2rem,4vw,3.2rem); color: #1a2e6e;
          line-height: 1.08; margin-bottom: 16px;
        }
        .act-main-title span { color: #ff7043; }
        .act-main-sub {
          color: #6b7a99; font-size: 1rem;
          max-width: 540px; margin: 0 auto 40px; line-height: 1.7;
        }

        /* ── Sticky quick-nav ── */
        .act-quick-nav {
          position: sticky;
          top: 0; z-index: 100;
          background: rgba(255,255,255,0.96);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #e8ecf4;
          padding: 0 32px;
          box-shadow: 0 2px 16px rgba(26,46,110,0.07);
        }
        .act-nav-inner {
          max-width: 1180px; margin: 0 auto;
          display: flex; align-items: center; gap: 0;
          overflow-x: auto; scrollbar-width: none;
        }
        .act-nav-inner::-webkit-scrollbar { display: none; }
        .act-nav-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 16px 24px; font-family: 'Baloo 2', cursive;
          font-weight: 700; font-size: 0.88rem; color: #6b7a99;
          background: none; border: none; cursor: pointer;
          border-bottom: 3px solid transparent;
          transition: all 0.22s; white-space: nowrap; position: relative;
          flex-shrink: 0;
        }
        .act-nav-btn:hover { color: #1a2e6e; }
        .act-nav-btn.active { color: var(--nc); border-bottom-color: var(--nc); }
        .act-nav-icon { font-size: 1.1rem; }

        /* ── Activity block ── */
        .act-block { overflow: hidden; }

        /* Hero */
        .act-hero {
          position: relative; min-height: 480px;
          display: flex; align-items: center;
          overflow: hidden;
        }
        .act-hero-img-wrap {
          position: absolute; inset: 0;
        }
        .act-hero-img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: center;
          filter: brightness(0.55) saturate(0.8);
        }
        .act-hero-img-overlay {
          position: absolute; inset: 0;
        }
        .act-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          pointer-events: none;
        }
        .act-hero-shape {
          position: absolute; border-radius: 50%;
          pointer-events: none;
        }
        .act-shape-1 { width: 500px; height: 500px; right: -100px; top: -100px; }
        .act-shape-2 { width: 300px; height: 300px; left: 30%; bottom: -80px; }

        .act-hero-content {
          position: relative; z-index: 2;
          width: 100%; padding: 60px 32px;
        }
        .act-hero-inner {
          max-width: 1180px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 360px;
          gap: 48px; align-items: center;
        }
        @media(max-width:900px){ .act-hero-inner{grid-template-columns:1fr;} }

        .act-hero-num-row {
          display: flex; align-items: center; gap: 12px; margin-bottom: 20px;
        }
        .act-num-badge {
          font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 0.88rem;
          border: 1.5px solid; padding: 4px 14px; border-radius: 100px;
          letter-spacing: 1px;
        }
        .act-emoji-badge { font-size: 2.2rem; }

        .act-hero-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(2rem,4.5vw,3.5rem); color: white;
          line-height: 1.05; margin-bottom: 8px;
        }
        .act-hero-tagline {
          font-family: 'Lora', serif; font-style: italic;
          font-size: 1.05rem; margin-bottom: 18px; font-weight: 600;
        }
        .act-hero-desc {
          color: rgba(255,255,255,0.82); font-size: 0.97rem;
          line-height: 1.75; max-width: 540px; margin-bottom: 28px;
        }
        .act-hero-stats {
          display: flex; gap: 0; flex-wrap: wrap;
        }
        .act-stat {
          padding: 10px 20px; border-right: 1px solid;
          text-align: center; min-width: 80px;
        }
        .act-stat:first-child { padding-left: 0; }
        .act-stat:last-child { border-right: none; }
        .act-stat-v {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: 1.5rem; line-height: 1;
        }
        .act-stat-l {
          font-size: 0.7rem; color: rgba(255,255,255,0.55);
          font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.5px; margin-top: 2px;
        }

        /* Quote card */
        .act-quote-card {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(16px);
          border: 1.5px solid;
          border-radius: 20px; padding: 30px 28px;
          position: relative; overflow: hidden;
        }
        .act-quote-mark {
          font-family: 'Lora', serif; font-size: 5rem;
          line-height: 0.5; margin-bottom: 12px; display: block;
          opacity: 0.7;
        }
        .act-quote-text {
          font-family: 'Lora', serif; font-style: italic;
          font-size: 1rem; color: rgba(255,255,255,0.9);
          line-height: 1.8;
        }
        .act-quote-bar {
          height: 4px; border-radius: 4px; margin-top: 20px; width: 60px;
        }

        /* Details section */
        .act-details { padding: 56px 32px 64px; }
        .act-details-inner { max-width: 1180px; margin: 0 auto; }

        .act-section-label {
          display: flex; align-items: center; gap: 9px;
          font-weight: 800; font-size: 0.78rem; letter-spacing: 2.5px;
          text-transform: uppercase; margin-bottom: 14px;
        }
        .act-label-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }

        .act-long-text {
          font-size: 0.98rem; color: #3a4460; line-height: 1.82;
          max-width: 800px; margin-bottom: 44px;
        }

        .act-highlights-label {
          display: flex; align-items: center; gap: 9px;
          margin-bottom: 20px;
        }

        .act-highlights-grid {
          display: grid; grid-template-columns: repeat(3,1fr);
          gap: 18px; margin-bottom: 44px;
        }
        @media(max-width:860px){ .act-highlights-grid{grid-template-columns:repeat(2,1fr);} }
        @media(max-width:540px){ .act-highlights-grid{grid-template-columns:1fr;} }

        .act-highlight-card {
          background: white; border-radius: 18px; padding: 24px 20px;
          display: flex; align-items: flex-start; gap: 16px;
          box-shadow: 0 3px 14px rgba(0,0,0,0.05);
          border: 1.5px solid rgba(0,0,0,0.05);
          position: relative; overflow: hidden;
          transition: transform 0.25s, box-shadow 0.25s;
        }
        .act-highlight-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 28px rgba(0,0,0,0.1);
          border-color: var(--hc) !important;
        }
        .act-hl-icon {
          width: 46px; height: 46px; border-radius: 12px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.4rem;
        }
        .act-hl-title {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          font-size: 0.95rem; margin-bottom: 5px;
        }
        .act-hl-desc { font-size: 0.84rem; color: #6b7a99; line-height: 1.6; }
        .act-hl-bar {
          position: absolute; bottom: 0; left: 0; right: 0;
          height: 3px; transform: scaleX(0); transform-origin: left;
          transition: transform 0.3s ease; border-radius: 0 0 18px 18px;
        }
        .act-highlight-card:hover .act-hl-bar { transform: scaleX(1); }

        /* Photo strip */
        .act-photo-strip {
          background: white; border-radius: 20px; padding: 24px 28px;
          border: 1.5px dashed rgba(0,0,0,0.12);
        }
        .act-photo-strip-label {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          color: #1a2e6e; font-size: 0.95rem;
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 18px; flex-wrap: wrap;
        }
        .act-photo-placeholder-tag {
          font-family: 'Nunito', sans-serif; font-weight: 600;
          font-size: 0.78rem; color: #a0aec0; font-style: italic;
        }
        .act-photo-placeholders {
          display: grid; grid-template-columns: repeat(4,1fr); gap: 12px;
        }
        @media(max-width:600px){ .act-photo-placeholders{grid-template-columns:repeat(2,1fr);} }
        .act-photo-ph {
          aspect-ratio: 4/3; border-radius: 14px;
          display: flex; flex-direction: column; align-items: center;
          justify-content: center; gap: 8px;
          border: 2px dashed; transition: all 0.22s; cursor: default;
        }
        .act-photo-ph:hover { transform: scale(1.03); }
        .act-photo-ph-icon { font-size: 1.8rem; }
        .act-photo-ph-text { font-size: 0.72rem; font-weight: 700; color: #a0aec0; }

        /* Block divider */
        .act-block-divider {
          position: relative; height: 60px;
          display: flex; align-items: center; justify-content: center;
          background: white;
        }
        .act-divider-line {
          position: absolute; left: 0; right: 0; height: 1px; top: 50%;
        }
        .act-divider-dot {
          width: 36px; height: 36px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: white; font-size: 0.9rem; position: relative; z-index: 1;
          box-shadow: 0 4px 14px rgba(0,0,0,0.18);
        }

        /* ── Bottom CTA strip ── */
        .act-bottom-cta {
          background: linear-gradient(135deg,#1a2e6e,#2347c5);
          padding: 64px 32px;
          text-align: center;
          position: relative; overflow: hidden;
        }
        .act-bottom-cta-deco {
          position: absolute; border-radius: 50%;
          pointer-events: none;
        }
        .act-cta-deco1 { width: 400px; height: 400px; background: rgba(255,255,255,0.03); top:-100px; right:-80px; }
        .act-cta-deco2 { width: 250px; height: 250px; background: rgba(255,255,255,0.04); bottom:-60px; left:5%; }
        .act-cta-inner { max-width: 620px; margin: 0 auto; position: relative; z-index: 1; }
        .act-cta-emoji { font-size: 3rem; display: block; margin-bottom: 16px; }
        .act-cta-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          color: white; font-size: clamp(1.5rem,3vw,2.2rem);
          line-height: 1.15; margin-bottom: 14px;
        }
        .act-cta-title span { color: #ffc107; }
        .act-cta-text { color: rgba(255,255,255,0.75); font-size: 0.97rem; line-height: 1.7; margin-bottom: 28px; }
        .act-cta-buttons { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; }
        .act-cta-btn-primary {
          font-family: 'Baloo 2', cursive; font-weight: 800; font-size: 1rem;
          color: #1a2e6e; background: linear-gradient(135deg,#ffc107,#ff9800);
          padding: 14px 32px; border-radius: 100px; text-decoration: none;
          box-shadow: 0 5px 20px rgba(255,193,7,0.4); transition: all 0.22s;
        }
        .act-cta-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 8px 26px rgba(255,193,7,0.5); }
        .act-cta-btn-secondary {
          font-family: 'Baloo 2', cursive; font-weight: 800; font-size: 1rem;
          color: white; background: rgba(255,255,255,0.1);
          border: 1.5px solid rgba(255,255,255,0.3);
          padding: 14px 32px; border-radius: 100px; text-decoration: none; transition: all 0.22s;
        }
        .act-cta-btn-secondary:hover { background: rgba(255,255,255,0.2); transform: translateY(-2px); }

        @media(max-width:520px){
          .act-hero-content { padding: 40px 20px; }
          .act-details { padding: 36px 20px 48px; }
          .act-section-header { padding: 60px 20px 0; }
          .act-quick-nav { padding: 0 16px; }
        }
      `}</style>

      <section className="activities-section" id="activities">

        {/* ── Section Header ── */}
        <div className="act-section-header" ref={headerRef}>
          <div className={`act-eyebrow fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0s" }}>
            <span className="act-eyebrow-dot" /> School Life at NVB
          </div>
          <h2 className={`act-main-title fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
            Beyond the Classroom —<br />
            <span>Life at NVB is Vibrant</span>
          </h2>
          <p className={`act-main-sub fade-up ${headerInView ? "vis" : ""}`} style={{ "--d": "0.2s" }}>
            From grand annual celebrations to inter-school competitions, cultural
            festivals and sports championships — NVB students live, learn and
            grow through every experience.
          </p>

          {/* Activity overview cards */}
          <div
            className={`fade-up ${headerInView ? "vis" : ""}`}
            style={{
              "--d": "0.3s",
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "14px",
              marginBottom: "0",
              paddingBottom: "48px",
            }}
          >
            {ACTIVITIES_DATA.map((a) => (
              <button
                key={a.id}
                onClick={() => scrollTo(a.id)}
                style={{
                  background: activeNav === a.id
                    ? `linear-gradient(135deg,${a.gradientFrom},${a.gradientTo})`
                    : "white",
                  border: `2px solid ${activeNav === a.id ? "transparent" : "#e2e8f8"}`,
                  borderRadius: "18px",
                  padding: "20px 16px",
                  cursor: "pointer",
                  transition: "all 0.25s",
                  boxShadow: activeNav === a.id
                    ? `0 6px 22px ${a.color}40`
                    : "0 2px 10px rgba(0,0,0,0.05)",
                  transform: activeNav === a.id ? "translateY(-3px)" : "none",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "8px" }}>{a.emoji}</div>
                <div style={{
                  fontFamily: "'Baloo 2', cursive", fontWeight: 800,
                  fontSize: "0.9rem",
                  color: activeNav === a.id ? "white" : "#1a2e6e",
                  lineHeight: 1.2,
                }}>
                  {a.label}
                </div>
                <div style={{
                  fontSize: "0.72rem", fontWeight: 600, marginTop: "4px",
                  color: activeNav === a.id ? "rgba(255,255,255,0.75)" : "#a0aec0",
                  fontStyle: "italic",
                }}>
                  {a.tagline}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Sticky quick-nav ── */}
        <div className="act-quick-nav">
          <div className="act-nav-inner">
            {ACTIVITIES_DATA.map((a) => (
              <button
                key={a.id}
                className={`act-nav-btn ${activeNav === a.id ? "active" : ""}`}
                style={{ "--nc": a.color }}
                onClick={() => scrollTo(a.id)}
              >
                <span className="act-nav-icon">{a.emoji}</span>
                {a.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Activity Blocks ── */}
        {ACTIVITIES_DATA.map((activity, index) => (
          <ActivityBlock key={activity.id} activity={activity} index={index} />
        ))}

        {/* ── Bottom CTA ── */}
        <div className="act-bottom-cta">
          <div className="act-bottom-cta-deco act-cta-deco1" />
          <div className="act-bottom-cta-deco act-cta-deco2" />
          <div className="act-cta-inner">
            <span className="act-cta-emoji">🌟</span>
            <h3 className="act-cta-title">
              Want Your Child to Be Part of<br />
              <span>These Incredible Moments?</span>
            </h3>
            <p className="act-cta-text">
              Join the NVB family and give your child a school life full of
              celebrations, achievements, and memories that last a lifetime.
              Admissions open for session 2026–27.
            </p>
            <div className="act-cta-buttons">
              <a href="#apply" className="act-cta-btn-primary">🎓 Apply for Admission</a>
              <a href="#contact" className="act-cta-btn-secondary">📞 Contact Us</a>
            </div>
          </div>
        </div>

      </section>
    </>
  );
}
