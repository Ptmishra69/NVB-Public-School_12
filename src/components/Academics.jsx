import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   DATA  (from schoolData.js — inlined here)
───────────────────────────────────────── */
const HIGHLIGHTS = [
  { icon: "🖥️", title: "Smart Classrooms",        desc: "Digital boards, projectors and interactive tools that transform every lesson into an engaging experience." },
  { icon: "🔬", title: "Science & Computer Labs",  desc: "Well-equipped Physics, Chemistry, Biology and Computer labs for hands-on experimental learning." },
  { icon: "📚", title: "Library & Resources",      desc: "Extensive collection of academic books, references, newspapers and digital study materials." },
  { icon: "📊", title: "Performance Tracking",     desc: "Regular assessments, unit tests and detailed progress reports to monitor every student's growth." },
  { icon: "🧭", title: "Career Counselling",       desc: "Dedicated guidance counsellors helping students navigate stream selection and future career paths." },
  { icon: "💡", title: "Conceptual Learning",      desc: "Our academic framework encourages deep understanding over rote memorization, building lasting foundations." },
];

const CLASSES = [
  {
    level: "Pre-Primary",
    range: "Nursery · LKG · UKG",
    color: "#ff7043",
    gradient: "linear-gradient(135deg,#ff7043,#ff8a65)",
    lightBg: "#fff3f0",
    icon: "🌱",
    age: "3 – 5 years",
    focus: "Play-based learning, motor skills, social development, foundational numeracy & literacy.",
    subjects: ["Environmental Awareness", "Pre-Math", "Pre-Reading", "Art & Craft", "Music & Movement"],
  },
  {
    level: "Primary",
    range: "Class 1 – 5",
    color: "#ffa000",
    gradient: "linear-gradient(135deg,#ffc107,#ffa000)",
    lightBg: "#fffbea",
    icon: "📖",
    age: "6 – 10 years",
    focus: "Core subject foundations in language, mathematics, science and social studies.",
    subjects: ["English", "Hindi", "Mathematics", "EVS / Science", "Computer Basics", "GK & Value Education"],
  },
  {
    level: "Middle School",
    range: "Class 6 – 8",
    color: "#2347c5",
    gradient: "linear-gradient(135deg,#2347c5,#38b6ff)",
    lightBg: "#f0f4ff",
    icon: "🔭",
    age: "11 – 13 years",
    focus: "Broadened curriculum with introduction to separate science disciplines and social sciences.",
    subjects: ["English", "Hindi / Sanskrit", "Mathematics", "Science", "Social Science", "Computer Science"],
  },
  {
    level: "Secondary",
    range: "Class 9 – 10",
    color: "#00897b",
    gradient: "linear-gradient(135deg,#00897b,#00c853)",
    lightBg: "#f0faf6",
    icon: "📐",
    age: "14 – 15 years",
    focus: "Board-oriented preparation with regular practicals, assessments and mock examinations.",
    subjects: ["English", "Hindi", "Mathematics", "Science (Phy/Chem/Bio)", "Social Science", "IT / Computer"],
  },
  {
    level: "Senior Secondary",
    range: "Class 11 – 12",
    color: "#1a2e6e",
    gradient: "linear-gradient(135deg,#1a2e6e,#2347c5)",
    lightBg: "#f0f4ff",
    icon: "🎓",
    age: "16 – 17 years",
    focus: "Stream-specific specialisation with board exam prep, career guidance and practicals.",
    subjects: ["Stream Subjects", "English (Core)", "Optional Language", "Project Work", "Practicals"],
  },
];

const STREAMS = [
  {
    name: "Science Stream",
    icon: "🔬",
    color: "#2347c5",
    gradientFrom: "#1a2e6e",
    gradientTo: "#2347c5",
    tagline: "For future engineers, doctors & researchers",
    compulsory: ["Physics", "Chemistry", "English (Core)"],
    elective: ["Biology", "Mathematics", "Computer Science", "Informatics Practices"],
    careers: ["Engineering", "Medicine", "Research", "Architecture", "Pharmacy", "Data Science"],
    highlight: "PCMB / PCMC options available",
  },
  {
    name: "Commerce Stream",
    icon: "📊",
    color: "#00897b",
    gradientFrom: "#00695c",
    gradientTo: "#00c853",
    tagline: "For future CAs, economists & entrepreneurs",
    compulsory: ["Accountancy", "Business Studies", "English (Core)"],
    elective: ["Economics", "Mathematics", "Informatics Practices", "Entrepreneurship"],
    careers: ["CA / CMA", "MBA", "Banking", "Finance", "Economics", "Entrepreneurship"],
    highlight: "Mathematics optional for flexibility",
  },
  {
    name: "Arts & Humanities",
    icon: "🎨",
    color: "#ff7043",
    gradientFrom: "#e64a19",
    gradientTo: "#ff7043",
    tagline: "For future lawyers, educators & civil servants",
    compulsory: ["English (Core)", "Hindi / Sanskrit"],
    elective: ["History", "Geography", "Political Science", "Sociology", "Home Science", "Fine Arts"],
    careers: ["Law", "Civil Services (UPSC)", "Teaching", "Journalism", "Social Work", "Fine Arts"],
    highlight: "Broadest career flexibility",
  },
];

const CALENDAR_TERMS = [
  {
    term: "Term I",
    months: "April – September",
    color: "#2347c5",
    events: [
      { month: "April",     event: "Academic Session Begins · Orientation Day" },
      { month: "May",       event: "Unit Test I · Summer Vacation (Mid-May)" },
      { month: "June",      event: "School Reopens · First Term Continues" },
      { month: "July",      event: "Unit Test II · Parent-Teacher Meeting" },
      { month: "August",    event: "Independence Day Celebration · Half-Yearly Preparation" },
      { month: "September", event: "Half-Yearly / Term I Examinations" },
    ],
  },
  {
    term: "Term II",
    months: "October – March",
    color: "#ff7043",
    events: [
      { month: "October",  event: "Dussehra Break · Term II Begins · Cultural Events" },
      { month: "November", event: "Unit Test III · Diwali Vacation" },
      { month: "December", event: "Annual Function · Sports Day · Winter Vacation" },
      { month: "January",  event: "School Reopens · Republic Day Celebration · Pre-Boards" },
      { month: "February", event: "Unit Test IV · Revision · Board Exam Preparation" },
      { month: "March",    event: "Annual / Board Examinations · Session Ends" },
    ],
  },
];

/* ─────────────────────────────────────────
   INTERSECTION OBSERVER HOOK
───────────────────────────────────────── */
function useInView(threshold = 0.1) {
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
   TAB PAGES
───────────────────────────────────────── */

/* ── 1. Curriculum Overview ── */
function CurriculumOverview({ show }) {
  return (
    <div className="ac-tab-panel">
      {/* Hero intro strip */}
      <div className={`co-hero fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="co-hero-left">
          <div className="co-board-badge">📋 CBSE / State Board Aligned</div>
          <h3 className="co-hero-heading">
            A Curriculum Built for<br />
            <span className="co-hero-accent">Understanding, Not Memorising</span>
          </h3>
          <p className="co-hero-text">
            We offer a structured and comprehensive curriculum that goes beyond
            textbooks. Our academic framework blends conceptual depth, practical
            skills and holistic development — preparing students not just for
            exams, but for life.
          </p>
          <div className="co-stats-row">
            {[
              { v: "Pre-K–12", l: "All Classes" },
              { v: "3 Streams", l: "Sci · Com · Arts" },
              { v: "6+",        l: "Core Facilities" },
              { v: "2 Terms",   l: "Academic Year" },
            ].map((s) => (
              <div className="co-stat" key={s.l}>
                <span className="co-stat-v">{s.v}</span>
                <span className="co-stat-l">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="co-hero-right">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&auto=format&fit=crop&q=80"
            alt="Students learning in classroom"
            className="co-hero-img"
          />
          <div className="co-hero-img-overlay" />
          <div className="co-hero-img-tag">🎓 Smart Learning at NVB</div>
        </div>
      </div>

      {/* Key Highlights */}
      <div className={`co-highlights-label fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.15s" }}>
        <span className="ac-label-dot" style={{ background: "#2347c5" }} /> Key Highlights
      </div>
      <div className="co-grid">
        {HIGHLIGHTS.map((h, i) => (
          <div
            key={h.title}
            className={`co-card fade-up ${show ? "vis" : ""}`}
            style={{ "--d": `${0.2 + i * 0.08}s` }}
          >
            <div className="co-card-icon">{h.icon}</div>
            <h4 className="co-card-title">{h.title}</h4>
            <p className="co-card-desc">{h.desc}</p>
            <div className="co-card-shine" />
          </div>
        ))}
      </div>

      {/* Bottom philosophy strip */}
      <div className={`co-philosophy fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.75s" }}>
        <div className="co-phil-icon">💡</div>
        <div>
          <div className="co-phil-title">Our Teaching Philosophy</div>
          <p className="co-phil-text">
            Our academic framework encourages <strong>conceptual understanding</strong> rather
            than rote learning — building students who think critically, question
            intelligently, and apply knowledge creatively in every situation.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── 2. Classes Offered ── */
function ClassesOffered({ show }) {
  const [activeClass, setActiveClass] = useState(0);
  const cls = CLASSES[activeClass];

  return (
    <div className="ac-tab-panel">
      <div className={`cl-intro fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ac-sub-label">
          <span className="ac-label-dot" style={{ background: "#ffc107" }} /> From First Steps to Final Year
        </div>
        <h3 className="cl-heading">
          Education for <span style={{ color: "#2347c5" }}>Every Stage</span> of Growing Up
        </h3>
        <p className="cl-subtext">
          NVB Public School provides a seamless learning journey from Pre-Primary
          through Senior Secondary — each stage carefully designed for that age group's
          developmental needs.
        </p>
      </div>

      {/* Level selector tabs */}
      <div className={`cl-selector fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.12s" }}>
        {CLASSES.map((c, i) => (
          <button
            key={c.level}
            className={`cl-sel-btn ${activeClass === i ? "active" : ""}`}
            style={activeClass === i ? { background: c.gradient, borderColor: "transparent" } : {}}
            onClick={() => setActiveClass(i)}
          >
            <span className="cl-sel-icon">{c.icon}</span>
            <span className="cl-sel-label">{c.level}</span>
            <span className="cl-sel-range">{c.range}</span>
          </button>
        ))}
      </div>

      {/* Class detail card */}
      <div className="cl-detail-wrap" key={activeClass}>
        <div className="cl-detail-card">
          {/* Left panel */}
          <div className="cl-detail-left" style={{ background: cls.gradient }}>
            <div className="cl-detail-icon">{cls.icon}</div>
            <h3 className="cl-detail-level">{cls.level}</h3>
            <div className="cl-detail-range">{cls.range}</div>
            <div className="cl-detail-age-badge">
              <span>👤</span> Age: {cls.age}
            </div>
            <div className="cl-detail-focus-label">Learning Focus</div>
            <p className="cl-detail-focus">{cls.focus}</p>

            {/* Decorative circles */}
            <div className="cl-deco-circle cl-deco-c1" />
            <div className="cl-deco-circle cl-deco-c2" />
          </div>

          {/* Right panel */}
          <div className="cl-detail-right">
            <div className="cl-subjects-label">
              <span className="ac-label-dot" style={{ background: cls.color }} />
              Subjects Covered
            </div>
            <div className="cl-subjects-grid">
              {cls.subjects.map((sub, i) => (
                <div
                  key={sub}
                  className="cl-subject-chip"
                  style={{ "--cc": cls.color, "--cb": cls.lightBg, animationDelay: `${i * 0.06}s` }}
                >
                  <span className="cl-chip-dot" style={{ background: cls.color }} />
                  {sub}
                </div>
              ))}
            </div>

            {/* Progress indicator */}
            <div className="cl-progress-section">
              <div className="cl-progress-label">School Journey Progress</div>
              <div className="cl-progress-track">
                {CLASSES.map((c, i) => (
                  <div
                    key={i}
                    className={`cl-progress-step ${i <= activeClass ? "done" : ""} ${i === activeClass ? "current" : ""}`}
                    style={i <= activeClass ? { background: cls.color } : {}}
                    onClick={() => setActiveClass(i)}
                    title={c.level}
                  >
                    <span>{c.icon}</span>
                  </div>
                ))}
                <div
                  className="cl-progress-bar"
                  style={{ width: `${(activeClass / (CLASSES.length - 1)) * 100}%`, background: cls.color }}
                />
              </div>
              <div className="cl-progress-labels">
                <span>Nursery</span><span>Class 12</span>
              </div>
            </div>

            {/* CTA */}
            <a href="#apply" className="cl-cta" style={{ background: cls.gradient }}>
              Apply for {cls.level} Admission →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 3. Streams Offered ── */
function StreamsOffered({ show }) {
  const [activeStream, setActiveStream] = useState(0);

  return (
    <div className="ac-tab-panel">
      <div className={`fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ac-sub-label">
          <span className="ac-label-dot" style={{ background: "#ff7043" }} /> Class 11 – 12 Specialisations
        </div>
        <h3 className="cl-heading">
          Choose Your <span style={{ color: "#2347c5" }}>Stream,</span> Shape Your Future
        </h3>
        <p className="cl-subtext">
          Senior Secondary students choose from three comprehensive streams —
          each designed to align with their strengths, interests and career aspirations.
        </p>
      </div>

      {/* Stream nav pills */}
      <div className={`st-nav fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        {STREAMS.map((s, i) => (
          <button
            key={s.name}
            className={`st-nav-btn ${activeStream === i ? "active" : ""}`}
            style={activeStream === i ? { background: `linear-gradient(135deg,${s.gradientFrom},${s.gradientTo})`, color: "#fff", borderColor: "transparent" } : {}}
            onClick={() => setActiveStream(i)}
          >
            <span>{s.icon}</span> {s.name}
          </button>
        ))}
      </div>

      {/* Stream detail */}
      {STREAMS.map((s, i) => (
        activeStream === i && (
          <div className="st-detail" key={i}>
            {/* Top header */}
            <div className="st-header" style={{ background: `linear-gradient(135deg,${s.gradientFrom},${s.gradientTo})` }}>
              <div className="st-header-left">
                <div className="st-big-icon">{s.icon}</div>
                <div>
                  <h3 className="st-name">{s.name}</h3>
                  <p className="st-tagline">{s.tagline}</p>
                  <div className="st-highlight-badge">{s.highlight}</div>
                </div>
              </div>
              <div className="st-header-deco">
                <div className="st-deco-ring st-deco-r1" />
                <div className="st-deco-ring st-deco-r2" />
              </div>
            </div>

            {/* 3-col content */}
            <div className="st-cols">
              {/* Compulsory subjects */}
              <div className="st-col">
                <div className="st-col-header" style={{ color: s.color }}>
                  <span className="st-col-icon">📌</span> Compulsory Subjects
                </div>
                <div className="st-subject-list">
                  {s.compulsory.map((sub) => (
                    <div key={sub} className="st-subject-item st-compulsory">
                      <div className="st-subject-dot" style={{ background: s.color }} />
                      {sub}
                    </div>
                  ))}
                </div>
              </div>

              {/* Elective subjects */}
              <div className="st-col">
                <div className="st-col-header" style={{ color: s.color }}>
                  <span className="st-col-icon">🔀</span> Elective Options
                  <span className="st-pick-note">(pick 2)</span>
                </div>
                <div className="st-subject-list">
                  {s.elective.map((sub) => (
                    <div key={sub} className="st-subject-item st-elective">
                      <div className="st-subject-dot" style={{ background: s.color, opacity: 0.5 }} />
                      {sub}
                    </div>
                  ))}
                </div>
              </div>

              {/* Career paths */}
              <div className="st-col">
                <div className="st-col-header" style={{ color: s.color }}>
                  <span className="st-col-icon">🚀</span> Career Paths
                </div>
                <div className="st-careers-grid">
                  {s.careers.map((c) => (
                    <div
                      key={c}
                      className="st-career-chip"
                      style={{ borderColor: s.color + "44", color: s.color, background: s.color + "0e" }}
                    >
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="st-bottom-cta">
              <div className="st-cta-text">
                <strong>Interested in {s.name}?</strong> Contact our academic counsellor for stream-specific guidance.
              </div>
              <a href="#contact" className="st-cta-btn" style={{ background: `linear-gradient(135deg,${s.gradientFrom},${s.gradientTo})` }}>
                Talk to Counsellor →
              </a>
            </div>
          </div>
        )
      ))}
    </div>
  );
}

/* ── 4. Academic Calendar ── */
function AcademicCalendar({ show }) {
  return (
    <div className="ac-tab-panel">
      <div className={`fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ac-sub-label">
          <span className="ac-label-dot" style={{ background: "#00897b" }} /> Session 2026 – 2027
        </div>
        <h3 className="cl-heading">
          Academic <span style={{ color: "#2347c5" }}>Calendar</span>
        </h3>
        <p className="cl-subtext">
          Our academic year is divided into two terms, each with structured unit tests,
          examinations, celebrations and parent interactions.
        </p>
      </div>

      {/* Term cards */}
      <div className="cal-terms-grid">
        {CALENDAR_TERMS.map((term, ti) => (
          <div
            key={term.term}
            className={`cal-term-card fade-up ${show ? "vis" : ""}`}
            style={{ "--d": `${0.15 + ti * 0.1}s` }}
          >
            <div className="cal-term-header" style={{ background: `linear-gradient(135deg, ${term.color}, ${term.color}cc)` }}>
              <div className="cal-term-name">{term.term}</div>
              <div className="cal-term-months">{term.months}</div>
            </div>
            <div className="cal-events">
              {term.events.map((ev) => (
                <div key={ev.month} className="cal-event-row">
                  <div className="cal-month" style={{ color: term.color }}>{ev.month}</div>
                  <div className="cal-event-line" style={{ background: term.color + "22" }}>
                    <div className="cal-event-dot" style={{ background: term.color }} />
                    <span>{ev.event}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder notice */}
      <div className={`cal-placeholder fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.4s" }}>
        <div className="cal-ph-icon">📅</div>
        <div>
          <div className="cal-ph-title">Detailed Academic Calendar — Coming Soon</div>
          <p className="cal-ph-text">
            The complete month-by-month academic calendar with exact exam dates,
            holidays, PTMs and event schedules will be published here.
            Please contact the school office or check back closer to the session start.
          </p>
          <div className="cal-ph-actions">
            <a href="#contact" className="cal-ph-btn-primary">📞 Contact School Office</a>
            <a href="#notices" className="cal-ph-btn-secondary">🔔 Check Notices</a>
          </div>
        </div>
      </div>

      {/* Holiday quick note */}
      <div className={`cal-holiday-note fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.55s" }}>
        <span>🏖️</span>
        <span><strong>Major Vacations:</strong> Summer (Mid-May – June) · Diwali Break (Oct–Nov) · Winter Break (Dec–Jan)</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
const TABS = [
  { id: "curriculum", label: "Curriculum Overview", icon: "📋" },
  { id: "classes",    label: "Classes Offered",     icon: "🏫" },
  { id: "streams",    label: "Streams Offered",     icon: "🎯" },
  { id: "calendar",   label: "Academic Calendar",   icon: "📅" },
];

export default function Academics() {
  const [activeTab, setActiveTab]   = useState("curriculum");
  const [tabShow, setTabShow]       = useState(false);
  const [sectionRef, sectionInView] = useInView(0.08);

  useEffect(() => {
    setTabShow(false);
    const t = setTimeout(() => setTabShow(true), 80);
    return () => clearTimeout(t);
  }, [activeTab]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800;900&family=Nunito:wght@400;500;600;700;800&display=swap');

        /* ── wrapper ── */
        .ac-section {
          background: #ffffff;
          padding: 90px 0 110px;
          font-family: 'Nunito', sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* bg decoration */
        .ac-bg-pattern {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            radial-gradient(circle at 8% 20%, rgba(35,71,197,0.04) 0%, transparent 40%),
            radial-gradient(circle at 92% 80%, rgba(255,112,67,0.04) 0%, transparent 40%),
            linear-gradient(rgba(35,71,197,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(35,71,197,0.025) 1px, transparent 1px);
          background-size: 100% 100%, 100% 100%, 48px 48px, 48px 48px;
        }

        .ac-inner { max-width: 1180px; margin: 0 auto; padding: 0 32px; position: relative; z-index: 1; }

        /* ── shared animations ── */
        .fade-up {
          opacity: 0; transform: translateY(26px);
          transition: opacity 0.6s ease var(--d,0s), transform 0.6s ease var(--d,0s);
        }
        .fade-up.vis { opacity: 1; transform: translateY(0); }

        /* ── Section header ── */
        .ac-header { text-align: center; margin-bottom: 52px; }
        .ac-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(35,71,197,0.07); border: 1px solid rgba(35,71,197,0.18);
          color: #2347c5; font-size: 0.77rem; font-weight: 800;
          letter-spacing: 2.5px; text-transform: uppercase;
          padding: 6px 18px; border-radius: 100px; margin-bottom: 20px;
        }
        .ac-eyebrow-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #2347c5; animation: acDotBlink 1.6s ease-in-out infinite;
        }
        @keyframes acDotBlink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        .ac-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(2rem, 4vw, 3rem); color: #1a2e6e; line-height: 1.1; margin-bottom: 14px;
        }
        .ac-title span { color: #2347c5; }
        .ac-subtitle { color: #6b7a99; font-size: 1rem; max-width: 540px; margin: 0 auto; line-height: 1.7; }

        /* ── Tab bar ── */
        .ac-tab-bar {
          display: flex; justify-content: center; gap: 6px;
          margin-bottom: 48px; flex-wrap: wrap;
          background: #f4f6ff; border-radius: 16px; padding: 6px;
          max-width: 720px; margin-left: auto; margin-right: auto;
        }
        .ac-tab-btn {
          flex: 1; min-width: 140px;
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          padding: 12px 14px; border-radius: 12px;
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.84rem;
          cursor: pointer; border: none; background: transparent;
          color: #6b7a99; transition: all 0.22s ease;
        }
        .ac-tab-btn:hover { color: #2347c5; background: rgba(35,71,197,0.07); }
        .ac-tab-btn.active {
          background: #1a2e6e; color: white;
          box-shadow: 0 4px 16px rgba(26,46,110,0.22);
        }
        .ac-tab-icon { font-size: 1.3rem; }
        .ac-tab-label { white-space: nowrap; }

        /* ── Tab panel ── */
        .ac-tab-panel { animation: acPanelIn 0.38s ease forwards; }
        @keyframes acPanelIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }

        /* shared sub-label */
        .ac-sub-label {
          display: flex; align-items: center; gap: 9px;
          font-weight: 800; font-size: 0.78rem; letter-spacing: 2.5px;
          text-transform: uppercase; color: #1a2e6e; margin-bottom: 18px;
        }
        .ac-label-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }

        /* ══════════════════════════
           CURRICULUM OVERVIEW
        ══════════════════════════ */
        .co-hero {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 40px; align-items: center; margin-bottom: 52px;
          background: linear-gradient(135deg,#f0f4ff,#f8faff);
          border-radius: 24px; padding: 40px; overflow: hidden;
          border: 1px solid #e2e8f8;
        }
        @media(max-width:860px){ .co-hero{grid-template-columns:1fr;} }

        .co-board-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(35,71,197,0.1); color: #2347c5;
          font-weight: 800; font-size: 0.78rem; letter-spacing: 1.5px;
          padding: 6px 16px; border-radius: 100px; margin-bottom: 20px;
        }
        .co-hero-heading {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(1.5rem,3vw,2.1rem); color: #1a2e6e;
          line-height: 1.15; margin-bottom: 16px;
        }
        .co-hero-accent { color: #2347c5; }
        .co-hero-text { color: #6b7a99; font-size: 0.96rem; line-height: 1.75; margin-bottom: 28px; }

        .co-stats-row { display: flex; gap: 28px; flex-wrap: wrap; }
        .co-stat { display: flex; flex-direction: column; }
        .co-stat-v {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: 1.5rem; color: #1a2e6e; line-height: 1;
        }
        .co-stat-l { font-size: 0.72rem; color: #6b7a99; font-weight: 700; margin-top: 2px; }

        .co-hero-right { position: relative; border-radius: 18px; overflow: hidden; }
        .co-hero-img { width: 100%; aspect-ratio: 4/3; object-fit: cover; display: block; }
        .co-hero-img-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(26,46,110,0.55) 0%, transparent 55%);
        }
        .co-hero-img-tag {
          position: absolute; bottom: 14px; left: 14px;
          background: rgba(255,255,255,0.15); backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.3); color: white;
          font-weight: 700; font-size: 0.8rem;
          padding: 6px 14px; border-radius: 100px;
        }

        .co-highlights-label { margin-bottom: 20px; }

        .co-grid {
          display: grid; grid-template-columns: repeat(3,1fr); gap: 20px;
          margin-bottom: 36px;
        }
        @media(max-width:900px){ .co-grid{grid-template-columns:repeat(2,1fr);} }
        @media(max-width:560px){ .co-grid{grid-template-columns:1fr;} }

        .co-card {
          background: #f8faff; border: 1.5px solid #e2e8f8;
          border-radius: 18px; padding: 26px 22px;
          transition: all 0.25s; cursor: default; position: relative; overflow: hidden;
        }
        .co-card:hover {
          background: white; border-color: #2347c5;
          transform: translateY(-5px);
          box-shadow: 0 10px 32px rgba(35,71,197,0.12);
        }
        .co-card-icon { font-size: 2.2rem; margin-bottom: 12px; display: block; }
        .co-card-title {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          color: #1a2e6e; font-size: 1rem; margin-bottom: 8px;
        }
        .co-card-desc { font-size: 0.86rem; color: #6b7a99; line-height: 1.65; }
        .co-card-shine {
          position: absolute; inset: 0;
          background: linear-gradient(135deg,rgba(35,71,197,0) 0%,rgba(35,71,197,0.04) 100%);
          opacity: 0; transition: opacity 0.25s; border-radius: 18px;
        }
        .co-card:hover .co-card-shine { opacity: 1; }

        .co-philosophy {
          display: flex; align-items: flex-start; gap: 20px;
          background: linear-gradient(135deg,#1a2e6e,#2347c5);
          border-radius: 20px; padding: 28px 32px; color: white;
        }
        .co-phil-icon { font-size: 2.5rem; flex-shrink: 0; margin-top: 2px; }
        .co-phil-title {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          font-size: 1.05rem; margin-bottom: 10px; color: #ffc107;
        }
        .co-phil-text { font-size: 0.95rem; line-height: 1.75; color: rgba(255,255,255,0.85); }
        .co-phil-text strong { color: #fff; font-weight: 800; }

        /* ══════════════════════════
           CLASSES OFFERED
        ══════════════════════════ */
        .cl-intro { margin-bottom: 36px; }
        .cl-heading {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(1.6rem,3vw,2.3rem); color: #1a2e6e;
          line-height: 1.15; margin-bottom: 12px; margin-top: 10px;
        }
        .cl-subtext { color: #6b7a99; font-size: 0.97rem; line-height: 1.75; max-width: 620px; }

        .cl-selector {
          display: flex; gap: 10px; margin-bottom: 32px; flex-wrap: wrap;
        }
        .cl-sel-btn {
          display: flex; flex-direction: column; align-items: center;
          gap: 3px; padding: 14px 18px; border-radius: 14px;
          background: #f4f6ff; border: 2px solid #e2e8f8;
          cursor: pointer; transition: all 0.22s; min-width: 110px;
          flex: 1;
        }
        .cl-sel-btn:hover { border-color: #2347c5; transform: translateY(-2px); }
        .cl-sel-btn.active { color: white; box-shadow: 0 6px 20px rgba(0,0,0,0.18); }
        .cl-sel-icon { font-size: 1.4rem; }
        .cl-sel-label {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          font-size: 0.82rem; color: inherit;
          white-space: nowrap;
        }
        .cl-sel-range { font-size: 0.7rem; color: inherit; opacity: 0.75; white-space: nowrap; }
        .cl-sel-btn:not(.active) .cl-sel-label { color: #1a2e6e; }
        .cl-sel-btn:not(.active) .cl-sel-range { color: #6b7a99; opacity: 1; }

        .cl-detail-wrap { animation: acPanelIn 0.35s ease; }
        .cl-detail-card {
          display: grid; grid-template-columns: 280px 1fr;
          border-radius: 22px; overflow: hidden;
          box-shadow: 0 10px 40px rgba(26,46,110,0.12);
          border: 1px solid #e2e8f8;
          min-height: 380px;
        }
        @media(max-width:780px){ .cl-detail-card{grid-template-columns:1fr;} }

        .cl-detail-left {
          padding: 36px 28px; color: white; position: relative; overflow: hidden;
        }
        .cl-detail-icon { font-size: 3rem; display: block; margin-bottom: 14px; position: relative; z-index: 1; }
        .cl-detail-level {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: 1.6rem; color: white; line-height: 1; margin-bottom: 4px; position: relative; z-index: 1;
        }
        .cl-detail-range { font-size: 0.85rem; color: rgba(255,255,255,0.75); margin-bottom: 18px; position: relative; z-index: 1; }
        .cl-detail-age-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.3);
          color: white; font-size: 0.8rem; font-weight: 700;
          padding: 5px 14px; border-radius: 100px; margin-bottom: 22px; position: relative; z-index: 1;
        }
        .cl-detail-focus-label {
          font-size: 0.7rem; letter-spacing: 2px; text-transform: uppercase;
          color: rgba(255,255,255,0.6); font-weight: 700; margin-bottom: 8px; position: relative; z-index: 1;
        }
        .cl-detail-focus { font-size: 0.88rem; color: rgba(255,255,255,0.85); line-height: 1.65; position: relative; z-index: 1; }
        .cl-deco-circle {
          position: absolute; border-radius: 50%;
          background: rgba(255,255,255,0.07); pointer-events: none;
        }
        .cl-deco-c1 { width: 200px; height: 200px; bottom: -60px; right: -60px; }
        .cl-deco-c2 { width: 120px; height: 120px; top: -30px; right: 20px; }

        .cl-detail-right { background: white; padding: 36px 32px; }
        .cl-subjects-label { margin-bottom: 18px; }
        .cl-subjects-grid { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 32px; }
        .cl-subject-chip {
          display: flex; align-items: center; gap: 8px;
          background: var(--cb); color: var(--cc);
          font-weight: 700; font-size: 0.85rem;
          padding: 8px 16px; border-radius: 100px;
          border: 1.5px solid var(--cc);
          animation: chipIn 0.3s ease both;
        }
        @keyframes chipIn { from{opacity:0;transform:scale(0.85)} to{opacity:1;transform:scale(1)} }
        .cl-chip-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }

        .cl-progress-section { margin-bottom: 28px; }
        .cl-progress-label {
          font-size: 0.75rem; font-weight: 800; letter-spacing: 1.5px;
          text-transform: uppercase; color: #6b7a99; margin-bottom: 14px;
        }
        .cl-progress-track {
          position: relative; display: flex;
          justify-content: space-between; align-items: center;
          background: #f0f2fa; border-radius: 100px; padding: 4px;
          height: 52px;
        }
        .cl-progress-bar {
          position: absolute; left: 4px; top: 50%; transform: translateY(-50%);
          height: 10px; border-radius: 100px; transition: all 0.4s ease;
          pointer-events: none;
        }
        .cl-progress-step {
          width: 42px; height: 42px; border-radius: 50%;
          background: #e2e8f8; display: flex; align-items: center;
          justify-content: center; font-size: 1.1rem; cursor: pointer;
          transition: all 0.25s; position: relative; z-index: 1;
          border: 2px solid transparent;
        }
        .cl-progress-step.done { color: white; }
        .cl-progress-step.current {
          transform: scale(1.2);
          box-shadow: 0 4px 14px rgba(0,0,0,0.18);
          border-color: white;
        }
        .cl-progress-labels {
          display: flex; justify-content: space-between;
          font-size: 0.72rem; color: #a0aec0; font-weight: 600; margin-top: 6px;
        }

        .cl-cta {
          display: inline-flex; align-items: center;
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.92rem;
          color: white; padding: 12px 26px; border-radius: 100px;
          text-decoration: none; box-shadow: 0 5px 18px rgba(0,0,0,0.18);
          transition: all 0.22s;
        }
        .cl-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.22); }

        /* ══════════════════════════
           STREAMS OFFERED
        ══════════════════════════ */
        .st-nav {
          display: flex; gap: 12px; margin-bottom: 32px; flex-wrap: wrap;
        }
        .st-nav-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 12px 24px; border-radius: 100px;
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.9rem;
          cursor: pointer; border: 2px solid #e2e8f8; background: #f8faff;
          color: #1a2e6e; transition: all 0.22s;
        }
        .st-nav-btn:hover { border-color: #2347c5; transform: translateY(-2px); }
        .st-nav-btn.active { box-shadow: 0 5px 20px rgba(0,0,0,0.18); }

        .st-detail {
          border-radius: 22px; overflow: hidden;
          box-shadow: 0 10px 40px rgba(26,46,110,0.1);
          border: 1px solid #e2e8f8;
          animation: acPanelIn 0.35s ease;
        }
        .st-header {
          padding: 36px 40px; position: relative; overflow: hidden;
          display: flex; align-items: center; justify-content: space-between;
        }
        .st-header-left { display: flex; align-items: flex-start; gap: 20px; position: relative; z-index: 1; }
        .st-big-icon { font-size: 3.5rem; flex-shrink: 0; }
        .st-name {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(1.4rem,2.5vw,1.9rem); color: white; margin-bottom: 6px;
        }
        .st-tagline { font-size: 0.9rem; color: rgba(255,255,255,0.8); margin-bottom: 12px; }
        .st-highlight-badge {
          display: inline-block; background: rgba(255,255,255,0.2);
          border: 1px solid rgba(255,255,255,0.35); color: white;
          font-size: 0.77rem; font-weight: 700; padding: 5px 14px; border-radius: 100px;
        }
        .st-header-deco { position: absolute; right: 0; top: 0; bottom: 0; z-index: 0; width: 200px; }
        .st-deco-ring {
          position: absolute; border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.12);
        }
        .st-deco-r1 { width: 220px; height: 220px; right: -60px; top: -60px; }
        .st-deco-r2 { width: 140px; height: 140px; right: 20px; bottom: -40px; }

        .st-cols {
          display: grid; grid-template-columns: repeat(3,1fr);
          background: white; padding: 32px 40px; gap: 32px;
        }
        @media(max-width:860px){ .st-cols{grid-template-columns:1fr;} }

        .st-col-header {
          font-family: 'Baloo 2', cursive; font-weight: 800; font-size: 0.9rem;
          display: flex; align-items: center; gap: 8px;
          margin-bottom: 16px; padding-bottom: 12px; border-bottom: 2px solid #f0f2fa;
        }
        .st-col-icon { font-size: 1rem; }
        .st-pick-note {
          font-size: 0.72rem; font-weight: 700; color: #a0aec0;
          background: #f4f6ff; padding: 2px 8px; border-radius: 100px; margin-left: auto;
        }
        .st-subject-list { display: flex; flex-direction: column; gap: 10px; }
        .st-subject-item {
          display: flex; align-items: center; gap: 10px;
          font-size: 0.88rem; color: #2d3a57; font-weight: 600;
          padding: 10px 12px; border-radius: 10px;
        }
        .st-compulsory { background: #f8faff; border: 1px solid #e2e8f8; }
        .st-elective { background: #fff; border: 1px dashed #e2e8f8; }
        .st-subject-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }

        .st-careers-grid { display: flex; flex-wrap: wrap; gap: 8px; }
        .st-career-chip {
          font-size: 0.8rem; font-weight: 700; padding: 6px 14px;
          border-radius: 100px; border: 1.5px solid; transition: all 0.18s;
        }
        .st-career-chip:hover { transform: translateY(-2px); }

        .st-bottom-cta {
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 14px;
          background: #f8faff; border-top: 1px solid #e2e8f8;
          padding: 20px 40px;
        }
        .st-cta-text { font-size: 0.9rem; color: #6b7a99; }
        .st-cta-text strong { color: #1a2e6e; }
        .st-cta-btn {
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.88rem;
          color: white; padding: 11px 24px; border-radius: 100px;
          text-decoration: none; box-shadow: 0 4px 14px rgba(0,0,0,0.16);
          transition: all 0.22s; white-space: nowrap;
        }
        .st-cta-btn:hover { transform: translateY(-2px); box-shadow: 0 7px 20px rgba(0,0,0,0.2); }

        /* ══════════════════════════
           ACADEMIC CALENDAR
        ══════════════════════════ */
        .cal-terms-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 24px; margin-bottom: 32px;
        }
        @media(max-width:720px){ .cal-terms-grid{grid-template-columns:1fr;} }

        .cal-term-card {
          border-radius: 20px; overflow: hidden;
          box-shadow: 0 4px 20px rgba(26,46,110,0.08);
          border: 1px solid #e2e8f8;
        }
        .cal-term-header {
          padding: 20px 24px; color: white;
          display: flex; align-items: center; justify-content: space-between;
        }
        .cal-term-name {
          font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 1.2rem;
        }
        .cal-term-months { font-size: 0.82rem; color: rgba(255,255,255,0.8); font-weight: 700; }
        .cal-events { background: white; padding: 16px 20px; }
        .cal-event-row {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 10px 0; border-bottom: 1px solid #f4f6ff;
        }
        .cal-event-row:last-child { border-bottom: none; }
        .cal-month {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          font-size: 0.8rem; min-width: 70px; padding-top: 2px; flex-shrink: 0;
        }
        .cal-event-line {
          flex: 1; display: flex; align-items: flex-start; gap: 8px;
          background: var(--eb); padding: 6px 10px; border-radius: 8px;
        }
        .cal-event-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }
        .cal-event-line span { font-size: 0.83rem; color: #3a4460; font-weight: 600; line-height: 1.5; }

        /* Placeholder notice */
        .cal-placeholder {
          display: flex; align-items: flex-start; gap: 20px;
          background: linear-gradient(135deg,#fff8e1,#fffbf0);
          border: 2px dashed #ffc107; border-radius: 20px; padding: 30px 32px;
          margin-bottom: 20px;
        }
        .cal-ph-icon { font-size: 2.8rem; flex-shrink: 0; }
        .cal-ph-title {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          color: #1a2e6e; font-size: 1.05rem; margin-bottom: 10px;
        }
        .cal-ph-text { font-size: 0.9rem; color: #6b7a99; line-height: 1.7; margin-bottom: 18px; }
        .cal-ph-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .cal-ph-btn-primary {
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.88rem;
          background: #1a2e6e; color: white;
          padding: 10px 22px; border-radius: 100px; text-decoration: none;
          box-shadow: 0 4px 14px rgba(26,46,110,0.22); transition: all 0.2s;
        }
        .cal-ph-btn-primary:hover { transform: translateY(-2px); }
        .cal-ph-btn-secondary {
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.88rem;
          background: white; color: #1a2e6e; border: 2px solid #e2e8f8;
          padding: 10px 22px; border-radius: 100px; text-decoration: none; transition: all 0.2s;
        }
        .cal-ph-btn-secondary:hover { border-color: #2347c5; color: #2347c5; }

        .cal-holiday-note {
          display: flex; align-items: center; gap: 12px;
          background: #f0f4ff; border-radius: 14px; padding: 14px 20px;
          font-size: 0.88rem; color: #2d3a57; font-weight: 600;
          border: 1px solid #e2e8f8;
        }

        /* ── Responsive ── */
        @media(max-width:520px){
          .ac-inner{padding:0 16px;}
          .ac-tab-btn{min-width:100px;font-size:0.76rem;padding:10px 8px;}
          .ac-tab-icon{font-size:1.1rem;}
          .cl-sel-btn{min-width:80px;}
          .st-cols{padding:20px;}
          .st-bottom-cta{padding:16px 20px;}
          .cal-placeholder{flex-direction:column;}
          .co-philosophy{flex-direction:column;}
        }
      `}</style>

      <section className="ac-section" id="academics" ref={sectionRef}>
        <div className="ac-bg-pattern" />
        <div className="ac-inner">

          {/* ── Section Header ── */}
          <div className={`ac-header fade-up ${sectionInView ? "vis" : ""}`} style={{ "--d": "0s" }}>
            <div className="ac-eyebrow">
              <span className="ac-eyebrow-dot" /> Academics at NVB Public School
            </div>
            <h2 className="ac-title">
              Shaping Scholars,<br /><span>Inspiring Excellence</span>
            </h2>
            <p className="ac-subtitle">
              A comprehensive academic framework that nurtures curiosity, builds
              strong foundations and prepares every student for a bright future.
            </p>
          </div>

          {/* ── Tab bar ── */}
          <div className={`ac-tab-bar fade-up ${sectionInView ? "vis" : ""}`} style={{ "--d": "0.12s" }}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                className={`ac-tab-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="ac-tab-icon">{tab.icon}</span>
                <span className="ac-tab-label">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* ── Tab Content ── */}
          {activeTab === "curriculum" && <CurriculumOverview show={tabShow} />}
          {activeTab === "classes"    && <ClassesOffered    show={tabShow} />}
          {activeTab === "streams"    && <StreamsOffered    show={tabShow} />}
          {activeTab === "calendar"   && <AcademicCalendar  show={tabShow} />}

        </div>
      </section>
    </>
  );
}
