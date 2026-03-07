import { useState, useEffect, useRef } from "react";
import labImg      from "./images/ac_lab.jpg";
import libraryImg  from "./images/ac_library.jpg";
import campusImg   from "./images/ac_campus.jpg";
import studentsImg from "./images/ac_students.jpg";

/* ─── Intersection helper ─── */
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

/* ─── Sub-sections ─── */
const TABS = [
  { id: "curriculum", label: "Curriculum Overview", icon: "📋" },
  { id: "classes",    label: "Classes Offered",     icon: "🏫" },
  { id: "streams",    label: "Streams Offered",     icon: "🎯" },
  { id: "calendar",   label: "Academic Calendar",   icon: "📅" },
];

/* ─── Classes data ─── */
const CLASSES = [
  { range: "Pre-Primary",   grades: "Nursery, LKG, UKG", icon: "🧸", color: "#ff7043", desc: "Play-based learning, language development & early numeracy." },
  { range: "Primary",       grades: "Class I – V",        icon: "📗", color: "#43a047", desc: "Foundation of reading, writing, arithmetic & environmental science." },
  { range: "Middle School", grades: "Class VI – VIII",    icon: "📘", color: "#1e88e5", desc: "Structured curriculum with Science, Maths, Social Studies & Languages." },
  { range: "Secondary",     grades: "Class IX – X",       icon: "📙", color: "#8e24aa", desc: "CBSE board preparation with comprehensive subject coverage." },
  { range: "Senior Sec.",   grades: "Class XI – XII",     icon: "🎓", color: "#e53935", desc: "Science, Commerce & Arts streams with career guidance." },
];

/* ─── Streams data ─── */
const STREAMS = [
  {
    name: "Science", icon: "🔬", color: "#1e88e5", grad: ["#1565c0","#42a5f5"],
    compulsory: ["Physics", "Chemistry", "English", "Physical Education"],
    elective:   ["Mathematics", "Biology", "Computer Science", "Biotechnology"],
    careers:    ["Engineering", "Medicine", "Research", "IT / Software", "Defence"],
    tagline: "Discover the world through experimentation & logic",
  },
  {
    name: "Commerce", icon: "📊", color: "#43a047", grad: ["#2e7d32","#66bb6a"],
    compulsory: ["Accountancy", "Business Studies", "English", "Economics"],
    elective:   ["Mathematics", "Computer Science", "Entrepreneurship"],
    careers:    ["CA / CS / CMA", "Banking", "MBA", "E-commerce", "Finance"],
    tagline: "Build the skills to lead the business world",
  },
  {
    name: "Arts / Humanities", icon: "🎨", color: "#fb8c00", grad: ["#e65100","#ffa726"],
    compulsory: ["History", "Geography", "Political Science", "English"],
    elective:   ["Economics", "Hindi", "Sociology", "Psychology", "Fine Arts"],
    careers:    ["Civil Services", "Law", "Journalism", "Teaching", "Design"],
    tagline: "Think critically, express creatively, lead humanely",
  },
];

/* ─── Calendar data: months Apr 2026 – Mar 2027 ─── */
const MONTHS = [
  {
    month: "April", year: 2026, key: "apr26",
    events: [
      { day: 1,  label: "New Session Begins", type: "school" },
      { day: 3,  label: "Orientation Day",    type: "school" },
      { day: 14, label: "Baisakhi Holiday",   type: "holiday" },
      { day: 21, label: "Unit Test – I Begins",type: "exam" },
    ],
  },
  {
    month: "May", year: 2026, key: "may26",
    events: [
      { day: 5,  label: "PTM – Term I",        type: "ptm" },
      { day: 16, label: "Summer Vacation Begins",type: "holiday" },
    ],
  },
  {
    month: "June", year: 2026, key: "jun26",
    events: [
      { day: 30, label: "Summer Vacation Ends", type: "holiday" },
    ],
  },
  {
    month: "July", year: 2026, key: "jul26",
    events: [
      { day: 1,  label: "School Reopens",       type: "school" },
      { day: 15, label: "Half Yearly Exams Begin", type: "exam" },
      { day: 28, label: "Half Yearly Exams End",   type: "exam" },
    ],
  },
  {
    month: "August", year: 2026, key: "aug26",
    events: [
      { day: 5,  label: "Result Declaration",   type: "school" },
      { day: 10, label: "PTM – Half Yearly",    type: "ptm" },
      { day: 15, label: "Independence Day",     type: "holiday" },
      { day: 20, label: "Unit Test – II Begins",type: "exam" },
    ],
  },
  {
    month: "September", year: 2026, key: "sep26",
    events: [
      { day: 5,  label: "Teachers' Day",        type: "school" },
      { day: 14, label: "Hindi Diwas",          type: "school" },
      { day: 25, label: "Cultural Fest",        type: "event" },
    ],
  },
  {
    month: "October", year: 2026, key: "oct26",
    events: [
      { day: 2,  label: "Gandhi Jayanti",       type: "holiday" },
      { day: 10, label: "Dussehra Holiday",     type: "holiday" },
      { day: 20, label: "Annual Sports Day",    type: "event" },
    ],
  },
  {
    month: "November", year: 2026, key: "nov26",
    events: [
      { day: 1,  label: "Diwali Vacation Begins",type: "holiday" },
      { day: 8,  label: "School Reopens",        type: "school" },
      { day: 20, label: "Unit Test – III",       type: "exam" },
      { day: 28, label: "Annual Function",       type: "event" },
    ],
  },
  {
    month: "December", year: 2026, key: "dec26",
    events: [
      { day: 15, label: "Pre-Board Prep Begins", type: "exam" },
      { day: 25, label: "Winter Break Begins",   type: "holiday" },
    ],
  },
  {
    month: "January", year: 2027, key: "jan27",
    events: [
      { day: 2,  label: "School Reopens",        type: "school" },
      { day: 10, label: "Annual Exam Begins",    type: "exam" },
      { day: 26, label: "Republic Day",          type: "holiday" },
    ],
  },
  {
    month: "February", year: 2027, key: "feb27",
    events: [
      { day: 5,  label: "Board Exam Prep",       type: "exam" },
      { day: 20, label: "PTM – Final",           type: "ptm" },
    ],
  },
  {
    month: "March", year: 2027, key: "mar27",
    events: [
      { day: 1,  label: "Annual Exams End",      type: "exam" },
      { day: 15, label: "Result / Prize Day",    type: "event" },
      { day: 31, label: "Session Ends",          type: "school" },
    ],
  },
];

const EVENT_COLORS = {
  school:  { bg: "#e3f2fd", text: "#1565c0", dot: "#1e88e5", label: "School" },
  exam:    { bg: "#fce4ec", text: "#b71c1c", dot: "#e53935", label: "Exam"   },
  holiday: { bg: "#e8f5e9", text: "#1b5e20", dot: "#43a047", label: "Holiday"},
  ptm:     { bg: "#fff3e0", text: "#e65100", dot: "#fb8c00", label: "PTM"    },
  event:   { bg: "#f3e5f5", text: "#4a148c", dot: "#8e24aa", label: "Event"  },
};

/* ── Get day-of-week offset for a month ── */
function getMonthDays(month, year) {
  const monthIdx = ["January","February","March","April","May","June",
                    "July","August","September","October","November","December"]
    .indexOf(month);
  const firstDay = new Date(year, monthIdx, 1).getDay();
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  return { firstDay, daysInMonth };
}

/* ═════════════════════════════════════════
   SUB-COMPONENTS
═════════════════════════════════════════ */

/* ── 1. Curriculum Overview ── */
function CurriculumOverview({ inView }) {
  const highlights = [
    { icon: "🖥️", title: "Smart Classrooms",       desc: "Digital boards and projectors for interactive learning." },
    { icon: "🔬", title: "Science Labs",            desc: "Physics, Chemistry & Biology labs with modern equipment." },
    { icon: "💻", title: "Computer Lab",            desc: "High-speed internet and updated software suites." },
    { icon: "📚", title: "Library & Reading Room",  desc: "5,000+ books, journals and digital references." },
    { icon: "🏋️", title: "Sports & Fitness",        desc: "Ground, PT classes and inter-school competitions." },
    { icon: "🎯", title: "Career Counselling",      desc: "Dedicated guidance for streams, colleges & careers." },
  ];
  return (
    <div className="ac-panel">
      {/* Hero image block */}
      <div className={`cur-hero fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <img src={labImg} alt="NVB Science Lab" className="cur-hero-img" />
        <div className="cur-hero-overlay" />
        <div className="cur-hero-text">
          <div className="cur-hero-badge">📋 CBSE Aligned Curriculum</div>
          <h2 className="cur-hero-title">
            Bridging Knowledge<br />with Real-World Skills
          </h2>
          <p className="cur-hero-sub">
            Our curriculum goes beyond textbooks — fostering curiosity,
            analytical thinking and values in every learner.
          </p>
        </div>
        {/* Floating stat pills */}
        <div className="cur-stat-pills">
          <div className="cur-pill">📖 CBSE Board</div>
          <div className="cur-pill">🏅 Holistic Approach</div>
          <div className="cur-pill">💡 Conceptual Learning</div>
        </div>
      </div>

      {/* Philosophy strip */}
      <div className={`cur-philosophy fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.12s" }}>
        <div className="cur-phi-icon">🌱</div>
        <p className="cur-phi-text">
          NVB Public School follows the <strong>CBSE framework</strong>, emphasising
          conceptual understanding over rote memorisation. Our teaching methodology
          blends traditional values with modern pedagogy — nurturing each child's
          unique potential through structured academics, co-curricular activities
          and character development. We believe education is not just about acquiring knowledge,
          but about developing the complete personality of the student. Our comprehensive approach
          includes regular assessments, feedback mechanisms, and continuous improvement strategies.
        </p>
      </div>

      {/* Feature grid */}
      <div className="cur-grid">
        {highlights.map((h, i) => (
          <div
            key={h.title}
            className={`cur-card fade-up ${inView ? "vis" : ""}`}
            style={{ "--d": `${0.18 + i * 0.07}s` }}
          >
            <div className="cur-card-icon">{h.icon}</div>
            <div className="cur-card-title">{h.title}</div>
            <div className="cur-card-desc">{h.desc}</div>
          </div>
        ))}
      </div>

      {/* Additional curriculum details */}
      <div className={`cur-philosophy fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.55s" }}>
        <div className="cur-phi-icon">📚</div>
        <p className="cur-phi-text">
          Our curriculum is thoughtfully designed to balance academic rigor with personal growth.
          We incorporate modern teaching methodologies including project-based learning, collaborative learning,
          and experiential learning. Students are encouraged to think critically, ask questions, and explore
          their interests deeply. We maintain a focus on developing 21st-century skills such as creativity,
          communication, collaboration, and critical thinking alongside traditional academic subjects.
        </p>
      </div>
    </div>
  );
}

/* ── 2. Classes Offered ── */
function ClassesOffered({ inView }) {
  return (
    <div className="ac-panel">
      <div className={`cl-header fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <h2 className="cl-title">From <span className="cl-accent">Nursery</span> to Class <span className="cl-accent">XII</span></h2>
        <p className="cl-sub">NVB Public School offers a seamless continuum of education across all levels, ensuring every child grows in the right environment.</p>
      </div>

      {/* Visual journey line */}
      <div className={`cl-journey fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        {CLASSES.map((cls, i) => (
          <div key={cls.range} className="cl-stage">
            <div className="cl-stage-dot" style={{ background: cls.color, boxShadow: `0 0 0 4px ${cls.color}22` }}>
              <span>{cls.icon}</span>
            </div>
            {i < CLASSES.length - 1 && <div className="cl-stage-line" style={{ background: `linear-gradient(90deg,${cls.color},${CLASSES[i+1].color})` }} />}
          </div>
        ))}
      </div>

      {/* Cards */}
      <div className="cl-cards">
        {CLASSES.map((cls, i) => (
          <div
            key={cls.range}
            className={`cl-card fade-up ${inView ? "vis" : ""}`}
            style={{ "--d": `${0.14 + i * 0.08}s`, "--cc": cls.color }}
          >
            <div className="cl-card-top" style={{ background: `linear-gradient(135deg,${cls.color}22,${cls.color}08)` }}>
              <div className="cl-card-emoji">{cls.icon}</div>
              <div>
                <div className="cl-card-range" style={{ color: cls.color }}>{cls.range}</div>
                <div className="cl-card-grades">{cls.grades}</div>
              </div>
            </div>
            <p className="cl-card-desc">{cls.desc}</p>
            <div className="cl-card-bar" style={{ background: cls.color }} />
          </div>
        ))}
      </div>

      {/* Photo strip */}
      <div className={`cl-photo-strip fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.55s" }}>
        <img src={campusImg} alt="NVB Campus" className="cl-photo" />
        <div className="cl-photo-overlay">
          <div className="cl-photo-caption">
            <span className="cl-photo-badge">🏫</span>
            <span>Modern campus with purpose-built spaces for every age group</span>
          </div>
        </div>
      </div>

      {/* Additional details */}
      <div className={`cur-philosophy fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.65s" }}>
        <div className="cur-phi-icon">👥</div>
        <p className="cur-phi-text">
          Each class level is designed with age-appropriate pedagogy and learning objectives.
          Our Pre-Primary section focuses on play-based learning and development of foundational skills.
          Primary classes emphasize core competencies in reading, writing, and numeracy alongside environmental awareness.
          Middle school introduces specialized subjects while maintaining the holistic development approach.
          Secondary classes prepare students for board examinations while encouraging subject specialization.
          Senior secondary students explore their chosen streams in depth with career guidance and mentorship.
        </p>
      </div>
    </div>
  );
}

/* ── 3. Streams Offered ── */
function StreamsOffered({ inView }) {
  const [active, setActive] = useState(0);
  const s = STREAMS[active];

  return (
    <div className="ac-panel">
      <div className={`st-header fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <h2 className="cl-title">Streams for <span className="cl-accent">Classes XI–XII</span></h2>
        <p className="cl-sub">Choose a stream that aligns with your passion and career goals. Our experienced faculty guide you every step of the way.</p>
      </div>

      {/* Stream selector tabs */}
      <div className={`st-tabs fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        {STREAMS.map((stream, i) => (
          <button
            key={stream.name}
            className={`st-tab ${active === i ? "st-tab-active" : ""}`}
            style={active === i ? { background: `linear-gradient(135deg,${stream.grad[0]},${stream.grad[1]})`, color: "#fff", borderColor: "transparent" } : { borderColor: stream.color + "44", color: stream.color }}
            onClick={() => setActive(i)}
          >
            <span className="st-tab-icon">{stream.icon}</span>
            {stream.name}
          </button>
        ))}
      </div>

      {/* Active stream detail */}
      <div className={`st-detail fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.18s" }}>
        {/* Banner */}
        <div className="st-banner" style={{ background: `linear-gradient(135deg,${s.grad[0]},${s.grad[1]})` }}>
          <div className="st-banner-deco st-deco1" />
          <div className="st-banner-deco st-deco2" />
          <div className="st-banner-left">
            <div className="st-banner-icon">{s.icon}</div>
            <div>
              <div className="st-banner-name">{s.name} Stream</div>
              <div className="st-banner-tagline">{s.tagline}</div>
            </div>
          </div>
        </div>

        {/* Content grid */}
        <div className="st-content-grid">
          {/* Compulsory */}
          <div className="st-col-card">
            <div className="st-col-head" style={{ color: s.color }}>
              <span>📌</span> Compulsory Subjects
            </div>
            {s.compulsory.map(sub => (
              <div key={sub} className="st-subject-row">
                <div className="st-subj-dot" style={{ background: s.color }} />
                {sub}
              </div>
            ))}
          </div>

          {/* Elective */}
          <div className="st-col-card">
            <div className="st-col-head" style={{ color: s.color }}>
              <span>🔀</span> Elective Subjects <span className="st-pick">(choose 2)</span>
            </div>
            {s.elective.map(sub => (
              <div key={sub} className="st-subject-row st-elective-row">
                <div className="st-subj-dot" style={{ background: s.color, opacity: 0.55 }} />
                {sub}
              </div>
            ))}
          </div>

          {/* Careers */}
          <div className="st-col-card">
            <div className="st-col-head" style={{ color: s.color }}>
              <span>🚀</span> Career Paths
            </div>
            <div className="st-careers-wrap">
              {s.careers.map(c => (
                <span key={c} className="st-career-chip" style={{ borderColor: s.color + "44", color: s.color, background: s.color + "0e" }}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="st-cta">
          <span>Interested in {s.name}? Our counsellors are here to guide you.</span>
          <a href="#contact" className="st-cta-btn" style={{ background: `linear-gradient(135deg,${s.grad[0]},${s.grad[1]})` }}>
            Talk to Counsellor →
          </a>
        </div>
      </div>

      {/* Students photo */}
      <div className={`st-photo-wrap fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.45s" }}>
        <img src={studentsImg} alt="NVB Students" className="st-photo" />
        <div className="st-photo-overlay" />
        <div className="st-photo-badge">🏆 Toppers & Achievers — Session 2023–24</div>
      </div>
    </div>
  );
}

/* ── 4. Academic Calendar (real grid) ── */
function AcademicCalendar({ inView }) {
  const [activeMonth, setActiveMonth] = useState(null);

  return (
    <div className="ac-panel">
      <div className={`cal-header fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <h2 className="cl-title">Academic <span className="cl-accent">Calendar</span></h2>
        <p className="cl-sub">Session 2026–27 · Click any month to see key dates at a glance.</p>
      </div>

      {/* Legend */}
      <div className={`cal-legend fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        {Object.entries(EVENT_COLORS).map(([type, c]) => (
          <div key={type} className="cal-legend-item">
            <div className="cal-legend-dot" style={{ background: c.dot }} />
            {c.label}
          </div>
        ))}
      </div>

      {/* 12-month calendar grid */}
      <div className="cal-months-grid">
        {MONTHS.map((m, mi) => {
          const { firstDay, daysInMonth } = getMonthDays(m.month, m.year);
          const isActive = activeMonth === m.key;
          const eventMap = {};
          m.events.forEach(ev => { eventMap[ev.day] = ev; });
          const cells = [];
          for (let i = 0; i < firstDay; i++) cells.push(null);
          for (let d = 1; d <= daysInMonth; d++) cells.push(d);

          return (
            <div
              key={m.key}
              className={`cal-month-card fade-up ${inView ? "vis" : ""} ${isActive ? "cal-month-expanded" : ""}`}
              style={{ "--d": `${0.08 + mi * 0.04}s` }}
              onClick={() => setActiveMonth(isActive ? null : m.key)}
            >
              {/* Month header */}
              <div className="cal-month-head">
                <div className="cal-month-name">{m.month}</div>
                <div className="cal-month-year">{m.year}</div>
                <div className="cal-event-count">{m.events.length} event{m.events.length !== 1 ? "s" : ""}</div>
              </div>

              {/* Day-of-week labels */}
              <div className="cal-dow-row">
                {["S","M","T","W","T","F","S"].map((d, i) => (
                  <div key={i} className="cal-dow">{d}</div>
                ))}
              </div>

              {/* Day cells */}
              <div className="cal-day-grid">
                {cells.map((day, ci) => {
                  if (!day) return <div key={`e-${ci}`} className="cal-day-empty" />;
                  const ev = eventMap[day];
                  const ec = ev ? EVENT_COLORS[ev.type] : null;
                  return (
                    <div
                      key={day}
                      className={`cal-day ${ev ? "cal-day-event" : ""}`}
                      style={ev ? { background: ec.bg, color: ec.text } : {}}
                      title={ev ? ev.label : ""}
                    >
                      {day}
                      {ev && <div className="cal-day-dot" style={{ background: ec.dot }} />}
                    </div>
                  );
                })}
              </div>

              {/* Events list */}
              {m.events.length > 0 && (
                <div className={`cal-events-list ${isActive ? "cal-events-expanded" : ""}`}>
                  {m.events.map(ev => {
                    const ec = EVENT_COLORS[ev.type];
                    return (
                      <div key={ev.day + ev.label} className="cal-ev-row" style={{ background: ec.bg }}>
                        <div className="cal-ev-dot" style={{ background: ec.dot }} />
                        <span className="cal-ev-day" style={{ color: ec.dot }}>{ev.day}</span>
                        <span className="cal-ev-label" style={{ color: ec.text }}>{ev.label}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="cal-expand-hint">{isActive ? "▲ Less" : "▼ Details"}</div>
            </div>
          );
        })}
      </div>

      {/* Term overview strip */}
      <div className={`cal-terms-strip fade-up ${inView ? "vis" : ""}`} style={{ "--d": "0.6s" }}>
        <div className="cal-term-item" style={{ borderLeftColor: "#1e88e5" }}>
          <div className="cal-term-label" style={{ color: "#1e88e5" }}>🟦 Term I</div>
          <div className="cal-term-range">April – September 2026</div>
          <div className="cal-term-exams">Unit Test I · Half-Yearly Exams</div>
        </div>
        <div className="cal-term-divider">→</div>
        <div className="cal-term-item" style={{ borderLeftColor: "#e53935" }}>
          <div className="cal-term-label" style={{ color: "#e53935" }}>🟥 Term II</div>
          <div className="cal-term-range">October 2026 – March 2027</div>
          <div className="cal-term-exams">Unit Test II · Annual / Board Exams</div>
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════
   MAIN COMPONENT
═════════════════════════════════════════ */
export default function Academics() {
  const [activeTab, setActiveTab] = useState("curriculum");
  const [panelRef, panelInView] = useInView(0.05);

  // Only render the active component
  const renderActiveComponent = () => {
    switch(activeTab) {
      case "curriculum":
        return <CurriculumOverview inView={panelInView} />;
      case "classes":
        return <ClassesOffered inView={panelInView} />;
      case "streams":
        return <StreamsOffered inView={panelInView} />;
      case "calendar":
        return <AcademicCalendar inView={panelInView} />;
      default:
        return <CurriculumOverview inView={panelInView} />;
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;500;600;700;800&display=swap');

        :root {
          --royal:  #2347c5;
          --sky:    #38b6ff;
          --navy:   #0f1d4a;
          --light:  #f0f6ff;
          --white:  #ffffff;
        }

        /* ════ SECTION WRAPPER ════ */
        .ac-section {
          background: #f7f9ff;
          font-family: 'Nunito', sans-serif;
          position: relative;
        }

        /* ════ SECTION HEADER ════ */
        .ac-section-header {
          background: linear-gradient(135deg, var(--navy) 0%, #1a2e6e 100%);
          padding: 72px 0 60px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .ac-section-header::before {
          content: '';
          position: absolute; inset: 0;
          background-image: radial-gradient(rgba(56,182,255,0.07) 1.5px, transparent 1.5px);
          background-size: 28px 28px;
        }
        .ac-sh-inner { position: relative; z-index: 1; }
        .ac-sh-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(56,182,255,0.12); border: 1px solid rgba(56,182,255,0.25);
          color: var(--sky); font-size: 0.72rem; font-weight: 800;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 6px 18px; border-radius: 100px; margin-bottom: 16px;
        }
        .ac-sh-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 900; font-size: clamp(2rem, 4vw, 3rem);
          color: #fff; line-height: 1.1; margin-bottom: 14px;
        }
        .ac-sh-title span { color: var(--sky); }
        .ac-sh-sub {
          color: rgba(255,255,255,0.6); font-size: 1rem;
          max-width: 520px; margin: 0 auto; line-height: 1.65;
        }

        /* ════ CENTERED NON-STICKY SUB-NAV ════ */
        .ac-subnav {
          background: #fff;
          border-bottom: 2px solid rgba(35,71,197,0.1);
          padding: 32px 0;
          position: static;
          z-index: 50;
          box-shadow: none;
        }

        .ac-subnav-inner {
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .ac-snav-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 32px;
          font-size: 0.9rem;
          font-weight: 700;
          color: #6272a4;
          border: 2px solid #dbe4ff;
          background: #fff;
          border-radius: 8px;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: 0 2px 8px rgba(35,71,197,0.06);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .ac-snav-btn:hover {
          border-color: var(--royal);
          color: var(--royal);
          box-shadow: 0 6px 16px rgba(35,71,197,0.12);
          transform: translateY(-3px);
        }

        .ac-snav-btn.active {
          background: linear-gradient(135deg, var(--royal), #1a2e6e);
          color: #fff;
          border-color: transparent;
          box-shadow: 0 8px 24px rgba(35,71,197,0.25);
        }

        .ac-snav-btn .snav-icon {
          font-size: 1rem;
        }

        /* ════ CONTENT AREA ════ */
        .ac-content {
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 32px 80px;
          min-height: 600px;
        }

        /* Shared fade animation */
        .fade-up {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.6s ease var(--d,0s), transform 0.6s ease var(--d,0s);
        }
        .fade-up.vis {
          opacity: 1;
          transform: translateY(0);
        }

        /* Panel wrapper */
        .ac-panel {
          display: flex;
          flex-direction: column;
          gap: 32px;
          padding-top: 48px;
        }

        /* Shared heading styles */
        .cl-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: clamp(1.6rem, 3vw, 2.4rem);
          color: var(--navy);
          margin-bottom: 10px;
        }
        .cl-accent { color: var(--royal); }
        .cl-sub {
          color: #6272a4;
          font-size: 0.95rem;
          line-height: 1.7;
          max-width: 680px;
        }

        /* ════════════════════════
           CURRICULUM OVERVIEW
        ════════════════════════ */
        .cur-hero {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          height: 420px;
          box-shadow: 0 16px 48px rgba(35,71,197,0.14);
        }
        .cur-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 40%;
          transition: transform 8s ease;
          display: block;
        }
        .cur-hero:hover .cur-hero-img { transform: scale(1.04); }
        .cur-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg,
            rgba(10,20,60,0.82) 0%,
            rgba(10,20,60,0.55) 55%,
            rgba(10,20,60,0.2) 100%);
        }
        .cur-hero-text {
          position: absolute;
          left: 44px;
          top: 50%;
          transform: translateY(-50%);
          max-width: 480px;
          z-index: 2;
        }
        .cur-hero-badge {
          display: inline-block;
          background: rgba(56,182,255,0.15);
          border: 1px solid rgba(56,182,255,0.3);
          color: #38b6ff;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 100px;
          margin-bottom: 14px;
        }
        .cur-hero-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: clamp(1.5rem, 2.8vw, 2.2rem);
          color: #fff;
          line-height: 1.18;
          margin-bottom: 12px;
        }
        .cur-hero-sub {
          color: rgba(255,255,255,0.65);
          font-size: 0.9rem;
          line-height: 1.65;
        }
        .cur-stat-pills {
          position: absolute;
          bottom: 24px;
          left: 44px;
          right: 44px;
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          z-index: 2;
        }
        .cur-pill {
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.2);
          color: #fff;
          font-size: 0.76rem;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 100px;
        }
        .cur-philosophy {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          background: #fff;
          border: 1px solid rgba(35,71,197,0.1);
          border-radius: 14px;
          padding: 24px 28px;
          box-shadow: 0 4px 16px rgba(35,71,197,0.06);
        }
        .cur-phi-icon { font-size: 2rem; flex-shrink: 0; margin-top: 2px; }
        .cur-phi-text {
          color: #3a4665;
          font-size: 0.92rem;
          line-height: 1.72;
        }
        .cur-phi-text strong { color: var(--royal); }
        .cur-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
        }
        .cur-card {
          background: #fff;
          border-radius: 14px;
          border: 1px solid rgba(35,71,197,0.08);
          padding: 22px 20px;
          box-shadow: 0 2px 12px rgba(35,71,197,0.05);
          transition: transform 0.22s, box-shadow 0.22s;
        }
        .cur-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(35,71,197,0.12);
        }
        .cur-card-icon { font-size: 1.8rem; margin-bottom: 12px; }
        .cur-card-title {
          font-weight: 800;
          font-size: 0.9rem;
          color: var(--navy);
          margin-bottom: 6px;
        }
        .cur-card-desc { font-size: 0.8rem; color: #6272a4; line-height: 1.55; }

        /* ════════════════════════
           CLASSES OFFERED
        ════════════════════════ */
        .cl-header { margin-bottom: 4px; }
        .cl-journey {
          display: flex;
          align-items: center;
          gap: 0;
          overflow-x: auto;
          padding: 12px 0;
          margin-bottom: 4px;
          scrollbar-width: none;
        }
        .cl-journey::-webkit-scrollbar { display: none; }
        .cl-stage { display: flex; align-items: center; flex: 1; min-width: 60px; }
        .cl-stage-dot {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
          background: #fff;
          transition: transform 0.2s;
          cursor: default;
        }
        .cl-stage-dot:hover { transform: scale(1.12); }
        .cl-stage-line {
          height: 3px;
          flex: 1;
          min-width: 20px;
          border-radius: 2px;
        }
        .cl-cards {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
          gap: 16px;
        }
        .cl-card {
          background: #fff;
          border-radius: 14px;
          border: 1px solid rgba(35,71,197,0.08);
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(35,71,197,0.05);
          position: relative;
          transition: transform 0.22s, box-shadow 0.22s;
        }
        .cl-card:hover { transform: translateY(-4px); box-shadow: 0 10px 28px rgba(35,71,197,0.12); }
        .cl-card-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
        }
        .cl-card-top {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 18px 18px 12px;
        }
        .cl-card-emoji { font-size: 1.8rem; }
        .cl-card-range { font-weight: 800; font-size: 0.88rem; }
        .cl-card-grades { font-size: 0.74rem; color: #8892b0; font-weight: 600; margin-top: 2px; }
        .cl-card-desc { font-size: 0.8rem; color: #6272a4; line-height: 1.55; padding: 0 18px 22px; }
        .cl-photo-strip {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          height: 240px;
          box-shadow: 0 8px 28px rgba(35,71,197,0.12);
        }
        .cl-photo { width: 100%; height: 100%; object-fit: cover; object-position: center 35%; }
        .cl-photo-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(10,20,60,0.75) 0%, transparent 55%);
          display: flex;
          align-items: flex-end;
          padding: 20px 24px;
        }
        .cl-photo-caption {
          display: flex;
          align-items: center;
          gap: 10px;
          color: rgba(255,255,255,0.85);
          font-size: 0.83rem;
          font-weight: 600;
        }
        .cl-photo-badge { font-size: 1.2rem; }

        /* ════════════════════════
           STREAMS
        ════════════════════════ */
        .st-header { margin-bottom: 4px; }
        .st-tabs {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .st-tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 24px;
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          font-size: 0.88rem;
          border: 2px solid;
          border-radius: 100px;
          cursor: pointer;
          background: #fff;
          transition: all 0.22s;
        }
        .st-tab:hover { transform: translateY(-2px); }
        .st-tab-icon { font-size: 1.1rem; }
        .st-detail { background: #fff; border-radius: 18px; overflow: hidden; box-shadow: 0 4px 20px rgba(35,71,197,0.08); border: 1px solid rgba(35,71,197,0.08); }
        .st-banner {
          padding: 32px 36px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
        }
        .st-banner-deco {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .st-deco1 { width: 220px; height: 220px; background: rgba(255,255,255,0.07); right: -50px; top: -60px; }
        .st-deco2 { width: 140px; height: 140px; background: rgba(255,255,255,0.05); right: 120px; bottom: -50px; }
        .st-banner-left { display: flex; align-items: center; gap: 20px; position: relative; z-index: 1; }
        .st-banner-icon { font-size: 3rem; }
        .st-banner-name { font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 1.6rem; color: #fff; }
        .st-banner-tagline { color: rgba(255,255,255,0.7); font-size: 0.88rem; margin-top: 4px; }
        .st-content-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0;
          border-top: 1px solid rgba(35,71,197,0.07);
        }
        .st-col-card {
          padding: 24px 24px;
          border-right: 1px solid rgba(35,71,197,0.07);
        }
        .st-col-card:last-child { border-right: none; }
        .st-col-head {
          font-weight: 800;
          font-size: 0.82rem;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .st-pick { font-weight: 600; text-transform: none; letter-spacing: 0; font-size: 0.75rem; opacity: 0.7; }
        .st-subject-row {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.84rem;
          color: #3a4665;
          font-weight: 600;
          padding: 6px 0;
          border-bottom: 1px solid rgba(35,71,197,0.05);
        }
        .st-subject-row:last-child { border-bottom: none; }
        .st-elective-row { opacity: 0.8; }
        .st-subj-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
        .st-careers-wrap { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
        .st-career-chip {
          font-size: 0.76rem;
          font-weight: 700;
          border: 1.5px solid;
          border-radius: 100px;
          padding: 4px 12px;
        }
        .st-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          padding: 20px 28px;
          background: #f7f9ff;
          font-size: 0.85rem;
          color: #5a6882;
          font-weight: 600;
        }
        .st-cta-btn {
          display: inline-block;
          padding: 10px 22px;
          color: #fff;
          font-weight: 800;
          font-size: 0.82rem;
          border-radius: 100px;
          text-decoration: none;
          transition: transform 0.2s, filter 0.2s;
          white-space: nowrap;
        }
        .st-cta-btn:hover { transform: translateY(-2px); filter: brightness(1.08); }
        .st-photo-wrap {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          height: 280px;
          box-shadow: 0 8px 28px rgba(35,71,197,0.12);
        }
        .st-photo { width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }
        .st-photo-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(10,20,60,0.7) 0%, transparent 55%);
        }
        .st-photo-badge {
          position: absolute;
          bottom: 18px;
          left: 24px;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(8px);
          color: #fff;
          font-size: 0.8rem;
          font-weight: 700;
          padding: 7px 16px;
          border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.15);
        }

        /* ════════════════════════
           CALENDAR
        ════════════════════════ */
        .cal-header { margin-bottom: 4px; }
        .cal-legend {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          padding: 14px 20px;
          background: #fff;
          border-radius: 12px;
          border: 1px solid rgba(35,71,197,0.08);
          box-shadow: 0 2px 8px rgba(35,71,197,0.04);
        }
        .cal-legend-item {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #5a6882;
        }
        .cal-legend-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }

        .cal-months-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 16px;
        }
        .cal-month-card {
          background: #fff;
          border-radius: 14px;
          border: 1px solid rgba(35,71,197,0.09);
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(35,71,197,0.05);
          cursor: pointer;
          transition: box-shadow 0.22s, transform 0.22s;
        }
        .cal-month-card:hover { box-shadow: 0 6px 20px rgba(35,71,197,0.11); transform: translateY(-2px); }
        .cal-month-expanded { border-color: var(--royal); box-shadow: 0 8px 28px rgba(35,71,197,0.15); }
        .cal-month-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          background: linear-gradient(135deg, var(--navy), #1a2e6e);
        }
        .cal-month-name { font-family: 'Baloo 2', cursive; font-weight: 800; color: #fff; font-size: 1rem; }
        .cal-month-year { font-size: 0.72rem; color: rgba(255,255,255,0.5); font-weight: 600; }
        .cal-event-count {
          font-size: 0.68rem;
          font-weight: 800;
          background: rgba(56,182,255,0.25);
          color: var(--sky);
          padding: 3px 8px;
          border-radius: 100px;
        }

        .cal-dow-row {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          padding: 8px 10px 4px;
          gap: 2px;
        }
        .cal-dow {
          text-align: center;
          font-size: 0.62rem;
          font-weight: 800;
          color: #8892b0;
          letter-spacing: 0.04em;
        }

        .cal-day-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 2px;
          padding: 0 10px 10px;
        }
        .cal-day-empty { height: 28px; }
        .cal-day {
          height: 28px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-size: 0.72rem;
          font-weight: 600;
          color: #3a4665;
          border-radius: 6px;
          position: relative;
          transition: background 0.15s;
        }
        .cal-day:not(.cal-day-event):hover { background: #f0f6ff; }
        .cal-day-event { font-weight: 800; cursor: default; border-radius: 6px; }
        .cal-day-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          position: absolute;
          bottom: 3px;
        }

        .cal-events-list {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s cubic-bezier(0.22,1,0.36,1);
          border-top: 1px solid rgba(35,71,197,0.06);
        }
        .cal-events-expanded { max-height: 300px; }
        .cal-ev-row {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 14px;
          border-bottom: 1px solid rgba(35,71,197,0.04);
        }
        .cal-ev-row:last-child { border-bottom: none; }
        .cal-ev-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
        .cal-ev-day { font-weight: 800; font-size: 0.75rem; min-width: 20px; }
        .cal-ev-label { font-size: 0.75rem; font-weight: 600; }

        .cal-expand-hint {
          text-align: center;
          font-size: 0.65rem;
          font-weight: 800;
          color: #a0aec0;
          padding: 6px;
          letter-spacing: 0.05em;
          border-top: 1px solid rgba(35,71,197,0.06);
        }

        .cal-terms-strip {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
          background: #fff;
          border-radius: 14px;
          border: 1px solid rgba(35,71,197,0.08);
          padding: 24px 32px;
          box-shadow: 0 4px 14px rgba(35,71,197,0.06);
        }
        .cal-term-item {
          flex: 1;
          min-width: 200px;
          padding-left: 16px;
          border-left: 4px solid;
        }
        .cal-term-label { font-weight: 800; font-size: 0.85rem; margin-bottom: 4px; }
        .cal-term-range { font-weight: 700; font-size: 0.92rem; color: var(--navy); margin-bottom: 3px; }
        .cal-term-exams { font-size: 0.77rem; color: #8892b0; font-weight: 600; }
        .cal-term-divider { font-size: 1.5rem; color: #ccd6f6; font-weight: 900; }

        /* ════ RESPONSIVE ════ */
        @media (max-width: 900px) {
          .st-content-grid { grid-template-columns: 1fr; }
          .st-col-card { border-right: none; border-bottom: 1px solid rgba(35,71,197,0.07); }
          .st-col-card:last-child { border-bottom: none; }
          .cur-hero { height: 300px; }
          .cur-hero-text { left: 24px; max-width: 85%; }
          .cur-stat-pills { left: 24px; }
          .ac-subnav-inner { gap: 12px; }
          .ac-snav-btn { padding: 12px 24px; font-size: 0.8rem; }
        }
        @media (max-width: 600px) {
          .ac-content { padding: 0 16px 60px; }
          .ac-subnav { padding: 16px 0; }
          .ac-subnav-inner { padding: 0 12px; gap: 8px; }
          .ac-snav-btn { padding: 11px 18px; font-size: 0.75rem; }
          .cur-hero { height: 240px; }
          .cal-months-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
          .st-tabs { gap: 8px; }
          .st-tab { padding: 9px 16px; font-size: 0.8rem; }
          .cl-cards { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
          .cur-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
          .cal-terms-strip { flex-direction: column; gap: 16px; }
          .cal-term-divider { transform: rotate(90deg); }
          .st-banner { padding: 22px 20px; }
          .st-banner-icon { font-size: 2rem; }
          .st-banner-name { font-size: 1.2rem; }
        }
      `}</style>

      <section className="ac-section" id="academics">

        {/* ── Section header ── */}
        <div className="ac-section-header">
          <div className="ac-sh-inner">
            <div className="ac-sh-eyebrow">🎓 Academics</div>
            <h1 className="ac-sh-title">
              Excellence in <span>Education</span>
            </h1>
            <p className="ac-sh-sub">
              A structured, CBSE-aligned academic journey from Nursery through
              Class XII — building knowledge, character and future-readiness.
            </p>
          </div>
        </div>

        {/* ── CENTERED NON-STICKY SUB-NAVIGATION ── */}
        <div className="ac-subnav">
          <div className="ac-subnav-inner">
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`ac-snav-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="snav-icon">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Content Area - Only One Component at a Time ── */}
        <div className="ac-content" ref={panelRef}>
          {renderActiveComponent()}
        </div>
      </section>
    </>
  );
}