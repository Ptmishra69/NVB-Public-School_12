import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/* ═══════════════════════════════════════════════════════════
   SAMPLE NOTICES DATA
═══════════════════════════════════════════════════════════ */

const NOTICES_DATA = [
  {
    id: 1,
    title: "Annual Board Examination Schedule Released",
    date: "22 March 2026",
    category: "Academic",
    priority: "high",
    icon: "📋",
    color: "#e53935",
    content: "The complete schedule for Class X and XII Board Examinations has been released. Exams will commence from 1st April 2026. All students are requested to download the detailed timetable from the school portal."
  },
  {
    id: 2,
    title: "Parent-Teacher Meeting (PTM) Schedule",
    date: "20 March 2026",
    category: "Event",
    priority: "high",
    icon: "👥",
    color: "#1e88e5",
    content: "PTM for all classes (I-XII) will be held on 20th & 21st March 2026. Timing: 2:00 PM - 4:00 PM. Parents are requested to collect their ward's report card and discuss progress with subject teachers."
  },
  {
    id: 3,
    title: "Summer Vacation & Holiday Schedule",
    date: "18 March 2026",
    category: "Holiday",
    priority: "medium",
    icon: "☀️",
    color: "#f57c00",
    content: "Summer vacation will commence from 1st May 2026 and continue till 30th June 2026. Regular classes will resume from 1st July 2026. Holiday home work will be distributed before the vacation begins."
  },
  {
    id: 4,
    title: "Science & Math Olympiad Registration",
    date: "15 March 2026",
    category: "Competition",
    priority: "medium",
    icon: "🏆",
    color: "#2e7d32",
    content: "Registration for National Science & Mathematics Olympiad 2026 is now open. Interested students of Classes VI-XII should register through the school office by 25th March 2026. Limited seats available."
  },
  {
    id: 5,
    title: "Annual Function - Save the Date",
    date: "10 March 2026",
    category: "Event",
    priority: "low",
    icon: "🎭",
    color: "#7b1fa2",
    content: "Annual Function 2026 will be celebrated on 15th April 2026 at the school auditorium. Theme: 'Unity in Diversity'. All students and parents are cordially invited. Invitations will be distributed soon."
  },
  {
    id: 6,
    title: "Safety Audit and Fire Drill Completed",
    date: "8 March 2026",
    category: "Safety",
    priority: "low",
    icon: "🛡️",
    color: "#c62828",
    content: "Regular safety audit and fire drill have been successfully completed. All staff and students participated enthusiastically. The campus is certified safe for operation. Safety guidelines are being reinforced among students."
  }
];

const HOLIDAYS_DATA = [
  { date: "26 Jan", title: "Republic Day", type: "national", icon: "🇮🇳" },
  { date: "8 Mar", title: "International Women's Day", type: "observance", icon: "👩" },
  { date: "25 Mar", title: "Holi", type: "festival", icon: "🎨" },
  { date: "14 Apr", title: "Dr. B.R. Ambedkar Jayanti", type: "national", icon: "📚" },
  { date: "1 May", title: "Summer Vacation Begins", type: "vacation", icon: "☀️" },
  { date: "15 Aug", title: "Independence Day", type: "national", icon: "🇮🇳" },
  { date: "2 Oct", title: "Gandhi Jayanti", type: "national", icon: "🕯️" },
  { date: "31 Oct", title: "Diwali Break", type: "festival", icon: "🪔" },
  { date: "25 Dec", title: "Christmas", type: "festival", icon: "🎄" },
];

/* CBSE DOCUMENTS - Links to your PDFs */
const CBSE_DOCUMENTS = [
  {
    id: 0,
    title: "Extension of affiliation letter",
    description: "Important document",
    icon: "📄",
    color: "#ff8f00",
    pdfUrl: "/pdfs/532259.pdf",
    issuer: "School Administration"
  },
  {
    id: 1,
    title: "Fire Safety Certificate",
    description: "Valid for 3 years from 24/08/2025",
    icon: "🔥",
    color: "#e53935",
    pdfUrl: "/pdfs/FIRE-SAFETY-CERTIFICATE.pdf",
    issuer: "Fire Service, Haryana"
  },
  {
    id: 2,
    title: "Hygiene & Sanitation Certificate",
    description: "Valid from 01/08/2025 to 31/07/2026",
    icon: "🧹",
    color: "#43a047",
    pdfUrl: "/pdfs/Hygienic_Sanitation_Certificate_Civil_Surgeon.pdf",
    issuer: "Civil Surgeon, Rohtak"
  },
  {
    id: 3,
    title: "Land Certificate",
    description: "Property area: 8548.00 Sq. Mtr.",
    icon: "🏞️",
    color: "#00897b",
    pdfUrl: "/pdfs/Land_Certificate.pdf",
    issuer: "Land Registry, Rohtak"
  },
  {
    id: 4,
    title: "School Infrastructure Details",
    description: "Complete facilities and room specifications",
    icon: "🏫",
    color: "#1565c0",
    pdfUrl: "/pdfs/Infrastrucure.pdf",
    issuer: "School Management"
  },
  {
    id: 5,
    title: "Parent Teachers Association (PTA)",
    description: "List of PTA members and office bearers",
    icon: "👨‍👩‍👧‍👦",
    color: "#f57c00",
    pdfUrl: "/pdfs/PTA.pdf",
    issuer: "PTA Management"
  },
  {
    id: 6,
    title: "CBSE Recognition Certificate (Classes 1-12)",
    description: "CBSE Recognition for Classes I to XII",
    icon: "📜",
    color: "#2e7d32",
    pdfUrl: "/pdfs/Recognition_Certificate_1st_to_12th.pdf",
    issuer: "Director of Education, Haryana"
  },
  {
    id: 7,
    title: "Data Updation Undertaking - Principal",
    description: "Principal's undertaking for OASIS data accuracy",
    icon: "📋",
    color: "#7b1fa2",
    pdfUrl: "/pdfs/Sarla_Devi.pdf",
    issuer: "School Principal"
  },
  {
    id: 8,
    title: "School Committees Structure",
    description: "Complete list of all school committees",
    icon: "👔",
    color: "#c62828",
    pdfUrl: "/pdfs/SCHOOL_COMMITTEES.pdf",
    issuer: "School Administration"
  },
  {
    id: 9,
    title: "Society Registration Certificate",
    description: "Legal registration under Societies Act, 2012",
    icon: "⚖️",
    color: "#1565c0",
    pdfUrl: "/pdfs/SOCIETY_CERTIFICATE.pdf",
    issuer: "Dept. of Industries & Commerce, Haryana"
  },
  {
    id: 10,
    title: "Water & Health Sanitation Report",
    description: "Water quality testing and sanitation compliance",
    icon: "💧",
    color: "#0097a7",
    pdfUrl: "/pdfs/WATER__HEALTH_AND_SANITATION_CERTIFICATES.pdf",
    issuer: "PHED & Civil Surgeon"
  },
  {
    id: 11,
    title: "Data Updation Undertaking - Manager",
    description: "Manager's undertaking for OASIS data accuracy",
    icon: "💼",
    color: "#5e35b1",
    pdfUrl: "/pdfs/VIrender_Singh.pdf",
    issuer: "School Manager"
  },
  {
    id: 12,
    title: "School Management Committee (SMC) Members",
    description: "List of SMC members and their designations",
    icon: "👨‍💼",
    color: "#ff6f00",
    pdfUrl: "/pdfs/LIST_OF_SCHOOL_MANAGEMENT_COMMITTEE__SMC_.pdf",
    issuer: "School Management"
  },
  {
    id: 13,
    title: "Building Plan by Architect",
    description: "Official building layout and specifications",
    icon: "📐",
    color: "#00695c",
    pdfUrl: "/pdfs/Building_plan_by_Architect.pdf",
    issuer: "Registered Architect"
  }
];

/* ─── Intersection Observer Hook ─── */
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, inView];
}

/* ─── PDF Preview Modal ─── */
function PDFModal({ document, onClose }) {
  if (!document) return null;

  return (
    <div className="pdf-modal-overlay" onClick={onClose}>
      <div className="pdf-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="pdf-modal-header">
          <div>
            <h2>{document.title}</h2>
            <p className="pdf-modal-issuer">{document.issuer}</p>
          </div>
          <button className="pdf-modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="pdf-modal-viewer">
          <iframe
            src={`${document.pdfUrl}#toolbar=1&navpanes=0&scrollbar=1`}
            title={document.title}
            className="pdf-iframe"
          />
        </div>
        <div className="pdf-modal-footer">
          <a href={document.pdfUrl} download className="pdf-download-btn">
            📥 Download PDF
          </a>
          <a href={document.pdfUrl} target="_blank" rel="noreferrer" className="pdf-open-btn">
            🔗 Open in New Tab
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Component ─── */
export default function Notices() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("notices");
  const [selectedPDF, setSelectedPDF] = useState(null);
  const [sectionRef, sectionInView] = useInView(0.05);

  useEffect(() => {
    if (location.state?.tab && ["notices", "holidays", "cbse"].includes(location.state.tab)) {
      setActiveTab(location.state.tab);
    }
  }, [location.state]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800&display=swap');

        /* ════ ROOT ════ */
        .nt-section {
          background: linear-gradient(135deg, #f7f9ff 0%, #f0f4ff 100%);
          font-family: 'Nunito', sans-serif;
          padding: 100px 0 120px;
          position: relative;
          overflow: hidden;
        }

        .nt-section::before {
          content: '';
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image: radial-gradient(rgba(35,71,197,0.05) 1.5px, transparent 1.5px);
          background-size: 30px 30px;
        }

        .nt-inner {
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 36px;
          position: relative;
          z-index: 1;
        }

        /* ════ HEADER ════ */
        .nt-header {
          text-align: center;
          margin-bottom: 60px;
          animation: slideInDown 0.6s ease-out;
        }

        @keyframes slideInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .nt-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(35,71,197,0.1);
          border: 1.5px solid rgba(35,71,197,0.25);
          color: #2347c5;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 8px 20px;
          border-radius: 100px;
          margin-bottom: 16px;
          backdrop-filter: blur(10px);
        }

        .nt-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: clamp(2rem, 5vw, 3.2rem);
          color: #1a2e6e;
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .nt-title span {
          background: linear-gradient(135deg, #2347c5, #1565c0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nt-subtitle {
          color: #6272a4;
          font-size: 0.95rem;
          max-width: 620px;
          margin: 0 auto;
          line-height: 1.7;
          font-weight: 500;
        }

        /* ════ TABS ════ */
        .nt-tabs {
          display: flex;
          gap: 12px;
          margin-bottom: 50px;
          flex-wrap: wrap;
          justify-content: center;
          animation: slideInUp 0.6s ease-out 0.1s both;
        }

        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .nt-tab-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 28px;
          border: 2px solid #dbe4ff;
          background: #fff;
          border-radius: 12px;
          font-family: 'Baloo 2', cursive;
          font-weight: 700;
          font-size: 0.88rem;
          color: #6272a4;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: 0 2px 8px rgba(35,71,197,0.06);
          position: relative;
          overflow: hidden;
        }

        .nt-tab-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #2347c5, #1a2e6e);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
          z-index: -1;
        }

        .nt-tab-btn:hover {
          border-color: #2347c5;
          color: #2347c5;
          box-shadow: 0 6px 16px rgba(35,71,197,0.12);
          transform: translateY(-3px);
        }

        .nt-tab-btn.active {
          background: linear-gradient(135deg, #2347c5, #1a2e6e);
          color: #fff;
          border-color: transparent;
          box-shadow: 0 8px 24px rgba(35,71,197,0.25);
        }

        /* ════ CONTENT ════ */
        .nt-content {
          min-height: 300px;
          animation: fadeIn 0.5s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* ════ NOTICES LIST ════ */
        .nt-list {
          display: grid;
          gap: 20px;
        }

        .nt-card {
          background: #fff;
          border-radius: 16px;
          padding: 28px;
          border-left: 5px solid;
          box-shadow: 0 2px 12px rgba(35,71,197,0.08);
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: slideInLeft 0.5s ease-out;
        }

        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .nt-card:hover {
          box-shadow: 0 12px 32px rgba(35,71,197,0.15);
          transform: translateY(-6px);
        }

        .nt-card-header {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          margin-bottom: 12px;
        }

        .nt-card-icon {
          font-size: 2rem;
          flex-shrink: 0;
          animation: bounce 0.6s ease infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .nt-card-meta {
          flex: 1;
        }

        .nt-card-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.15rem;
          margin-bottom: 4px;
          color: #1a2e6e;
        }

        .nt-card-date {
          font-size: 0.76rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          opacity: 0.65;
          color: #6272a4;
        }

        .nt-card-content {
          color: #6272a4;
          line-height: 1.7;
          font-size: 0.9rem;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid rgba(35,71,197,0.06);
        }

        /* ════ HOLIDAYS GRID ════ */
        .nt-holiday-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 16px;
        }

        .nt-holiday-item {
          background: #fff;
          border-radius: 14px;
          padding: 24px 16px;
          text-align: center;
          border: 2px solid #e8ecf4;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: zoomIn 0.5s ease-out;
          cursor: default;
        }

        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        .nt-holiday-item:hover {
          border-color: #2347c5;
          box-shadow: 0 8px 24px rgba(35,71,197,0.12);
          transform: translateY(-6px);
          background: linear-gradient(135deg, #f7f9ff, #f0f4ff);
        }

        .nt-holiday-icon {
          font-size: 2.2rem;
          margin-bottom: 8px;
          display: block;
        }

        .nt-holiday-date {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.1rem;
          color: #2347c5;
          margin-bottom: 6px;
        }

        .nt-holiday-title {
          font-weight: 700;
          color: #1a2e6e;
          font-size: 0.88rem;
          line-height: 1.4;
        }

        /* ════ CBSE DOCUMENTS GRID ════ */
        .nt-docs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }

        .nt-doc-card {
          background: #fff;
          border: 2px solid;
          border-radius: 14px;
          padding: 24px;
          text-align: center;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          cursor: pointer;
          position: relative;
          overflow: hidden;
          animation: slideInRight 0.5s ease-out;
        }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .nt-doc-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--doc-color), transparent);
        }

        .nt-doc-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 32px rgba(35,71,197,0.15);
        }

        .nt-doc-icon {
          font-size: 2.8rem;
          margin-bottom: 14px;
          display: block;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .nt-doc-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 0.95rem;
          color: #1a2e6e;
          margin-bottom: 8px;
          line-height: 1.4;
        }

        .nt-doc-description {
          font-size: 0.76rem;
          color: #8892b0;
          font-weight: 600;
          margin-bottom: 14px;
          line-height: 1.5;
        }

        .nt-doc-issuer {
          font-size: 0.7rem;
          color: #aab6cc;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 700;
          padding-top: 12px;
          border-top: 1px solid rgba(35,71,197,0.08);
        }

        .nt-doc-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 12px;
          padding: 8px 14px;
          background: var(--doc-color, #2347c5);
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 0.75rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .nt-doc-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(35,71,197,0.3);
        }

        /* ════ PDF MODAL ════ */
        .pdf-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
          animation: fadeIn 0.3s ease;
          backdrop-filter: blur(4px);
        }

        .pdf-modal-content {
          background: #fff;
          border-radius: 16px;
          width: 100%;
          max-width: 900px;
          height: 85vh;
          display: flex;
          flex-direction: column;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideInUp 0.4s ease-out;
        }

        .pdf-modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          padding: 20px 28px;
          border-bottom: 1px solid #e8ecf4;
          background: linear-gradient(135deg, #f7f9ff, #f0f4ff);
        }

        .pdf-modal-header h2 {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.3rem;
          color: #1a2e6e;
          margin: 0;
        }

        .pdf-modal-issuer {
          font-size: 0.8rem;
          color: #8892b0;
          margin-top: 4px;
        }

        .pdf-modal-close {
          background: none;
          border: none;
          font-size: 1.8rem;
          cursor: pointer;
          color: #6272a4;
          transition: all 0.2s;
          padding: 0;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
        }

        .pdf-modal-close:hover {
          background: rgba(35,71,197,0.1);
          color: #2347c5;
        }

        .pdf-modal-viewer {
          flex: 1;
          overflow: hidden;
          display: flex;
        }

        .pdf-iframe {
          width: 100%;
          height: 100%;
          border: none;
        }

        .pdf-modal-footer {
          display: flex;
          gap: 12px;
          padding: 16px 28px;
          border-top: 1px solid #e8ecf4;
          background: #f7f9ff;
          justify-content: flex-end;
        }

        .pdf-download-btn, .pdf-open-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 10px 18px;
          border-radius: 8px;
          border: none;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.2s;
        }

        .pdf-download-btn {
          background: #2347c5;
          color: #fff;
        }

        .pdf-download-btn:hover {
          background: #1a2e6e;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(35,71,197,0.3);
        }

        .pdf-open-btn {
          background: transparent;
          color: #2347c5;
          border: 2px solid #2347c5;
        }

        .pdf-open-btn:hover {
          background: #2347c5;
          color: #fff;
        }

        /* ════ RESPONSIVE ════ */
        @media (max-width: 900px) {
          .nt-inner { padding: 0 24px; }
          .nt-docs-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
          .pdf-modal-content { max-width: 95vw; height: 90vh; }
        }

        @media (max-width: 600px) {
          .nt-inner { padding: 0 16px; }
          .nt-header { margin-bottom: 40px; }
          .nt-title { font-size: 1.75rem; }
          .nt-tabs { gap: 8px; margin-bottom: 32px; }
          .nt-tab-btn { padding: 11px 18px; font-size: 0.75rem; }
          .nt-card { padding: 18px; }
          .nt-holiday-grid { grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); }
          .nt-docs-grid { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); }
          .nt-doc-icon { font-size: 2rem; }
          .pdf-modal-header {
            flex-direction: column;
            gap: 12px;
          }
          .pdf-modal-footer {
            flex-direction: column;
          }
          .pdf-download-btn, .pdf-open-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      <section className="nt-section" ref={sectionRef}>
        <div className="nt-inner">
          {/* Header */}
          <div className="nt-header">
            <div className="nt-eyebrow">📢 Latest Updates</div>
            <h1 className="nt-title">
              Stay <span>Informed</span>
            </h1>
            <p className="nt-subtitle">
              Important announcements, holiday schedules, and official CBSE compliance documents for parents and students.
            </p>
          </div>

          {/* Tabs */}
          <div className="nt-tabs">
            <button
              className={`nt-tab-btn ${activeTab === "notices" ? "active" : ""}`}
              onClick={() => setActiveTab("notices")}
            >
              📢 Latest Notices
            </button>
            <button
              className={`nt-tab-btn ${activeTab === "holidays" ? "active" : ""}`}
              onClick={() => setActiveTab("holidays")}
            >
              📅 Holiday List
            </button>
            <button
              className={`nt-tab-btn ${activeTab === "cbse" ? "active" : ""}`}
              onClick={() => setActiveTab("cbse")}
            >
              📄 CBSE Documents
            </button>
          </div>

          {/* Content */}
          <div className="nt-content">
            {/* Notices Tab */}
            {activeTab === "notices" && (
              <div className="nt-list">
                {NOTICES_DATA.map((notice, idx) => (
                  <div
                    key={notice.id}
                    className="nt-card"
                    style={{ borderLeftColor: notice.color, "--delay": `${idx * 0.08}s` }}
                  >
                    <div className="nt-card-header">
                      <div className="nt-card-icon">{notice.icon}</div>
                      <div className="nt-card-meta">
                        <div className="nt-card-title">{notice.title}</div>
                        <div className="nt-card-date">{notice.date} • {notice.category}</div>
                      </div>
                    </div>
                    <div className="nt-card-content">{notice.content}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Holidays Tab */}
            {activeTab === "holidays" && (
              <div className="nt-holiday-grid">
                {HOLIDAYS_DATA.map((holiday, idx) => (
                  <div key={idx} className="nt-holiday-item">
                    <span className="nt-holiday-icon">{holiday.icon}</span>
                    <div className="nt-holiday-date">{holiday.date}</div>
                    <div className="nt-holiday-title">{holiday.title}</div>
                  </div>
                ))}
              </div>
            )}

            {/* CBSE Documents Tab */}
            {activeTab === "cbse" && (
              <div className="nt-docs-grid">
                {CBSE_DOCUMENTS.map((doc) => (
                  <div
                    key={doc.id}
                    className="nt-doc-card"
                    style={{ "--doc-color": doc.color, borderColor: doc.color }}
                  >
                    <span className="nt-doc-icon">{doc.icon}</span>
                    <div className="nt-doc-title">{doc.title}</div>
                    <div className="nt-doc-description">{doc.description}</div>
                    <div className="nt-doc-issuer">{doc.issuer}</div>
                    <button
                      className="nt-doc-btn"
                      style={{ "--doc-color": doc.color }}
                      onClick={() => setSelectedPDF(doc)}
                    >
                      👁️ View PDF
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PDF Modal */}
      <PDFModal document={selectedPDF} onClose={() => setSelectedPDF(null)} />
    </>
  );
}