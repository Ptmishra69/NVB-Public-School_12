import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";   /* ← ADDED for tab deep-link */

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const ADMISSION_OFFERS = [
  { off: "50%", deadline: "25th Feb", color: "#00c853", expired: true },
  { off: "40%", deadline: "10th Mar", color: "#2196f3", expired: false },
  { off: "30%", deadline: "20th Mar", color: "#ff9800", expired: false },
  { off: "20%", deadline: "30th Mar", color: "#e91e63", expired: false },
];

const ADMISSION_STEPS = [
  { step: "01", icon: "📋", title: "Fill Enquiry Form",    desc: "Complete the online enquiry form or visit the school office to collect a physical form.",  color: "#2347c5" },
  { step: "02", icon: "📁", title: "Submit Documents",     desc: "Submit required documents: birth certificate, transfer certificate, and previous marksheet.", color: "#ff7043" },
  { step: "03", icon: "💬", title: "Interaction / Test",   desc: "A brief interaction with the child and parents. Written test for Classes 6 and above.",      color: "#00897b" },
  { step: "04", icon: "✅", title: "Confirm Admission",    desc: "Upon selection, pay the admission fee and complete formalities to confirm the seat.",         color: "#7b1fa2" },
];

const FEE_LEVELS = [
  {
    label: "Nursery – KG",    range: "Pre-Primary",      color: "#ff7043",
    annual: "₹ 8,000 – 10,000",
    monthly: "₹ 600 – 800",
    includes: ["Tuition Fee", "Activity Fee", "Smart Class"],
  },
  {
    label: "Class 1 – 5",     range: "Primary",           color: "#2347c5",
    annual: "₹ 10,000 – 13,000",
    monthly: "₹ 800 – 1,000",
    includes: ["Tuition Fee", "Computer Lab", "Activity & Sports Fee"],
  },
  {
    label: "Class 6 – 8",     range: "Middle",            color: "#00897b",
    annual: "₹ 13,000 – 16,000",
    monthly: "₹ 1,000 – 1,200",
    includes: ["Tuition Fee", "Science Lab", "Computer Lab", "Library"],
  },
  {
    label: "Class 9 – 10",    range: "Secondary",         color: "#7b1fa2",
    annual: "₹ 16,000 – 20,000",
    monthly: "₹ 1,200 – 1,500",
    includes: ["Tuition Fee", "All Labs", "Library", "Career Counselling"],
  },
  {
    label: "Class 11 – 12",   range: "Senior Secondary",  color: "#e91e63",
    annual: "₹ 18,000 – 24,000",
    monthly: "₹ 1,400 – 1,800",
    includes: ["Tuition Fee", "Stream Lab", "Library", "Career Guidance"],
  },
];

const FAQS = [
  {
    q: "Which board does NVB Public School follow?",
    a: "NVB Public School is affiliated to the Central Board of Secondary Education (CBSE). We offer curriculum from Nursery to Class 12 following the CBSE pattern.",
    icon: "🏫",
  },
  {
    q: "What documents are required for admission?",
    a: "Required documents: Birth Certificate (original + photocopy), Transfer/School Leaving Certificate (for classes 2 onwards), Aadhar Card of student and parent, previous year's mark sheet, and 4 passport-size photographs.",
    icon: "📁",
  },
  {
    q: "Is there a discount for siblings?",
    a: "Yes. We offer a sibling concession of 10% on the annual tuition fee for the second child and 15% for the third child onwards. Please inquire at the admission office for details.",
    icon: "👨‍👧‍👦",
  },
  {
    q: "What is the admission process for Classes 11–12?",
    a: "For Classes 11–12, admission is subject to availability of seats, minimum marks in Class 10 board exams, and stream eligibility criteria as per CBSE guidelines. An interaction may be conducted.",
    icon: "🎓",
  },
  {
    q: "Are transport/bus facilities available?",
    a: "Yes, we have a dedicated school bus service covering major routes in and around Dhamar and Rohtak. Transport fees are charged separately. Please contact the school office for route details.",
    icon: "🚌",
  },
  {
    q: "Does the school provide mid-day meals?",
    a: "We currently do not provide mid-day meals. However, we have a clean canteen facility and students are encouraged to bring nutritious home-cooked tiffin.",
    icon: "🍱",
  },
  {
    q: "How is the progress of students tracked?",
    a: "We conduct regular unit tests, half-yearly and annual examinations. Report cards are issued each term. Parent-Teacher Meetings (PTMs) are held regularly to discuss individual student progress.",
    icon: "📊",
  },
  {
    q: "Does the school have a hostel?",
    a: "We currently do not have hostel facilities. However, our staff can help guide parents looking for suitable accommodation options near the school in Rohtak.",
    icon: "🏠",
  },
  {
    q: "When does the new academic session begin?",
    a: "The new academic session for 2026–27 begins in April 2026. Early admission is strongly recommended to avail of special discount offers on annual charges.",
    icon: "📅",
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
   TAB 1 — ADMISSION OVERVIEW
───────────────────────────────────────── */
function AdmissionOverview({ show }) {
  const [sectionRef, inView] = useInView(0.04);
  return (
    <div className="ad-tab-panel" ref={sectionRef}>
      {/* Offer banner */}
      <div className={`ao-offer-banner fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ao-banner-left">
          <div className="ao-banner-eyebrow">🎉 Special Offer · Session 2026–27</div>
          <h3 className="ao-banner-title">Admission is <span className="ao-free-badge">FREE</span> for New Students</h3>
          <p className="ao-banner-sub">Plus special discounts on annual charges — limited time only!</p>
        </div>
        <div className="ao-offer-pills">
          {ADMISSION_OFFERS.map((o) => (
            <div key={o.deadline} className={`ao-offer-pill ${o.expired ? "expired" : ""}`} style={{ "--oc": o.color }}>
              <div className="ao-pill-pct">{o.off} OFF</div>
              <div className="ao-pill-line">Till {o.deadline}</div>
              {o.expired && <div className="ao-pill-expired-tag">Expired</div>}
            </div>
          ))}
        </div>
        <div className="ao-banner-deco ao-deco1" />
        <div className="ao-banner-deco ao-deco2" />
      </div>

      {/* Steps */}
      <div className={`ao-steps-label fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        <span className="ad-label-dot" style={{ background: "#2347c5" }} />
        How to Apply — 4 Simple Steps
      </div>
      <div className="ao-steps-grid">
        {ADMISSION_STEPS.map((s, i) => (
          <div key={s.step} className={`ao-step-card fade-up ${show ? "vis" : ""}`} style={{ "--d": `${0.14 + i * 0.07}s` }}>
            <div className="ao-step-num" style={{ background: s.color }}>{s.step}</div>
            <div className="ao-step-icon">{s.icon}</div>
            <h4 className="ao-step-title" style={{ color: s.color }}>{s.title}</h4>
            <p className="ao-step-desc">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Contact + CTA */}
      <div className="ao-bottom-grid">
        <div className={`ao-contact-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.65s" }}>
          <div className="ao-contact-title">📞 Get in Touch</div>
          <div className="ao-contact-row"><span>📱</span>
            <div><div className="ao-contact-label">Phone</div>
              <a href="tel:8199903200" className="ao-contact-val">8199903200</a>
              <span className="ao-contact-sep"> / </span>
              <a href="tel:9416228207" className="ao-contact-val">9416228207</a>
            </div>
          </div>
          <div className="ao-contact-row"><span>✉️</span>
            <div><div className="ao-contact-label">Email</div>
              <a href="mailto:nvbpublicschool@gmail.com" className="ao-contact-val">nvbpublicschool@gmail.com</a>
            </div>
          </div>
          <div className="ao-contact-row"><span>📍</span>
            <div><div className="ao-contact-label">Address</div>
              <div className="ao-contact-val">VPO Dhamar, Rohtak, Haryana</div>
            </div>
          </div>
          <div className="ao-contact-row"><span>🕐</span>
            <div><div className="ao-contact-label">Office Hours</div>
              <div className="ao-contact-val">Mon – Sat · 9:00 AM – 3:00 PM</div>
            </div>
          </div>
        </div>
        <div className={`ao-cta-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.75s" }}>
          <div className="ao-cta-text">Ready to secure your child's future?</div>
          <a href="https://wa.me/918199903200" className="ao-cta-btn-wa" target="_blank" rel="noreferrer">
            <span>💬</span> WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   TAB 2 — FEE STRUCTURE
───────────────────────────────────────── */
function FeeStructure({ show }) {
  const [activeFee, setActiveFee] = useState(0);
  return (
    <div className="ad-tab-panel">
      <div className={`fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ad-sub-label">
          <span className="ad-label-dot" style={{ background: "#ffc107" }} />
          Session 2026 – 2027
        </div>
        <h3 className="ad-page-heading">Transparent &amp; <span style={{ color: "#2347c5" }}>Affordable</span> Fee Structure</h3>
        <p className="ad-page-sub">
          We believe quality education should be within reach of every family.
          Fees are competitive, transparent, and come with early admission discounts.
          Contact the school office for the exact fee schedule.
        </p>
      </div>

      {/* Discount strip */}
      <div className={`fs-discount-strip fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        <div className="fs-disc-icon">🎁</div>
        <div className="fs-disc-text">
          <strong>Early Bird Discounts Active!</strong> Up to 40% off on annual charges for admissions before 10th March 2026.
        </div>
        <div className="fs-free-tag">✅ Admission FREE</div>
      </div>

      {/* Level tabs */}
      <div className={`fs-level-tabs fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.16s" }}>
        {FEE_LEVELS.map((lv, i) => (
          <button
            key={lv.label}
            className={`fs-level-btn ${activeFee === i ? "active" : ""}`}
            style={activeFee === i ? { background: `linear-gradient(135deg,${lv.color},${lv.color}cc)`, borderColor: "transparent" } : {}}
            onClick={() => setActiveFee(i)}
          >
            {lv.label}
            <span className="fs-level-range">{lv.range}</span>
          </button>
        ))}
      </div>

      {/* Fee card */}
      {FEE_LEVELS.map((lv, i) => activeFee === i && (
        <div key={lv.label} className="fs-detail-wrap">
          <div className="fs-detail-card">
            <div className="fs-detail-header" style={{ background: `linear-gradient(135deg,${lv.color},${lv.color}bb)` }}>
              <div>
                <div style={{ fontFamily: "'Baloo 2',cursive", fontWeight: 900, fontSize: "1.4rem" }}>{lv.label}</div>
                <div style={{ opacity: 0.85, fontSize: "0.9rem" }}>{lv.range} Section</div>
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "10px 18px", textAlign: "center" }}>
                  <div style={{ fontFamily: "'Baloo 2',cursive", fontWeight: 900, fontSize: "1.2rem" }}>{lv.annual}</div>
                  <div style={{ fontSize: "0.72rem", opacity: 0.8 }}>Annual Charges</div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "10px 18px", textAlign: "center" }}>
                  <div style={{ fontFamily: "'Baloo 2',cursive", fontWeight: 900, fontSize: "1.2rem" }}>{lv.monthly}</div>
                  <div style={{ fontSize: "0.72rem", opacity: 0.8 }}>Monthly Fee</div>
                </div>
              </div>
            </div>
            <div style={{ padding: "20px 28px" }}>
              <div style={{ fontWeight: 800, color: lv.color, marginBottom: 10, fontSize: "0.85rem" }}>Includes:</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {lv.includes.map(inc => (
                  <span key={inc} style={{ background: lv.color + "15", color: lv.color, border: `1px solid ${lv.color}30`, borderRadius: 100, fontSize: "0.78rem", fontWeight: 700, padding: "4px 12px" }}>
                    ✓ {inc}
                  </span>
                ))}
              </div>
              <p style={{ marginTop: 16, fontSize: "0.82rem", color: "#6b7a99", lineHeight: 1.6 }}>
                ⚠️ Fees are indicative. Exact amounts may vary. Please contact the school office for the official fee schedule for 2026–27.
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   TAB 3 — ONLINE APPLY
───────────────────────────────────────── */
function OnlineApply({ show }) {
  const [form, setForm]       = useState({ name: "", dob: "", class: "", father: "", phone: "", email: "", address: "", notes: "" });
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("https://formspree.io/f/xwvndzkw", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          "Student Name":    form.name,
          "Date of Birth":   form.dob,
          "Admission Class": form.class,
          "Parent/Guardian": form.father,
          "Phone":           form.phone,
          "Email":           form.email,
          "Address":         form.address,
          "Notes":           form.notes,
        }),
      });
      if (res.ok) {
        setSent(true);
        setForm({ name: "", dob: "", class: "", father: "", phone: "", email: "", address: "", notes: "" });
      } else {
        const data = await res.json();
        setError(data?.errors?.[0]?.message || "Submission failed. Please try again or call us directly.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="ad-tab-panel" style={{ textAlign: "center", padding: "60px 32px" }}>
        <div style={{ fontSize: "3.5rem", marginBottom: 14 }}>🎉</div>
        <h3 style={{ fontFamily: "'Baloo 2',cursive", fontWeight: 900, fontSize: "1.6rem", color: "#1a2e6e", marginBottom: 8 }}>Enquiry Submitted Successfully!</h3>
        <p style={{ color: "#6b7a99", fontSize: "0.92rem", lineHeight: 1.7, maxWidth: 480, margin: "0 auto 24px" }}>
          Thank you for your interest in NVB Public School. Our admission team will contact you within 1–2 working days.
        </p>
        <a href="https://wa.me/918199903200" className="ao-cta-btn-wa" target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#25d366", color: "#fff", padding: "12px 24px", borderRadius: 100, fontWeight: 800, textDecoration: "none" }}>
          💬 WhatsApp Us Directly
        </a>
        <br /><br />
        <button onClick={() => setSent(false)} style={{ background: "none", border: "none", color: "#2347c5", fontWeight: 700, cursor: "pointer", fontSize: "0.88rem" }}>
          ← Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="ad-tab-panel">
      <div className={`fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <h3 className="ad-page-heading">Online <span style={{ color: "#2347c5" }}>Admission Enquiry</span></h3>
        <p className="ad-page-sub">Fill in the form below and our team will get back to you within 1–2 working days.</p>
      </div>

      <form id="apply-section" onSubmit={submit} className={`apply-form fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        <div className="apply-grid">
          <div className="apply-field">
            <label>Student's Full Name *</label>
            <input name="name" value={form.name} onChange={handle} required placeholder="Enter full name" />
          </div>
          <div className="apply-field">
            <label>Date of Birth *</label>
            <input type="date" name="dob" value={form.dob} onChange={handle} required />
          </div>
          <div className="apply-field">
            <label>Admission for Class *</label>
            <select name="class" value={form.class} onChange={handle} required>
              <option value="">Select class</option>
              {["Nursery","LKG","UKG","Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10","Class 11","Class 12"].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="apply-field">
            <label>Father's / Guardian's Name *</label>
            <input name="father" value={form.father} onChange={handle} required placeholder="Parent/guardian name" />
          </div>
          <div className="apply-field">
            <label>Contact Number *</label>
            <input type="tel" name="phone" value={form.phone} onChange={handle} required placeholder="10-digit mobile number" />
          </div>
          <div className="apply-field">
            <label>Email Address</label>
            <input type="email" name="email" value={form.email} onChange={handle} placeholder="Optional" />
          </div>
          <div className="apply-field apply-full">
            <label>Address</label>
            <input name="address" value={form.address} onChange={handle} placeholder="Current residential address" />
          </div>
          <div className="apply-field apply-full">
            <label>Additional Notes / Queries</label>
            <textarea name="notes" value={form.notes} onChange={handle} rows={3} placeholder="Any specific queries or information you'd like to share..." />
          </div>
        </div>
        {error && (
          <div style={{ background: "#fce4ec", border: "1.5px solid #ef9a9a", borderRadius: 10, padding: "12px 16px", marginBottom: 16, color: "#c62828", fontSize: ".85rem", fontWeight: 600 }}>
            ⚠️ {error}
          </div>
        )}
        <button type="submit" className="apply-submit-btn" disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
          {loading ? "Sending…" : "Submit Enquiry →"}
        </button>
      </form>
    </div>
  );
}

/* ─────────────────────────────────────────
   TAB 4 — FAQs
───────────────────────────────────────── */
function FAQs({ show }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="ad-tab-panel">
      <div className={`fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <h3 className="ad-page-heading">Frequently Asked <span style={{ color: "#2347c5" }}>Questions</span></h3>
        <p className="ad-page-sub">Everything you need to know about admissions at NVB Public School.</p>
      </div>
      <div className="faq-list">
        {FAQS.map((faq, i) => (
          <div key={i} className={`faq-item fade-up ${show ? "vis" : ""} ${open === i ? "open" : ""}`} style={{ "--d": `${i * 0.05}s` }}>
            <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
              <span className="faq-icon">{faq.icon}</span>
              <span>{faq.q}</span>
              <span className="faq-arrow">{open === i ? "▲" : "▼"}</span>
            </button>
            {open === i && <div className="faq-a">{faq.a}</div>}
          </div>
        ))}
      </div>
      <div className={`faq-help-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.2s" }}>
        <div className="faq-help-icon">🤝</div>
        <h4 className="faq-help-title">Still Have Questions?</h4>
        <p className="faq-help-text">Our admission counsellors are available Monday to Saturday, 9 AM to 3 PM.</p>
        <div className="faq-help-actions">
          <a href="tel:8199903200" className="faq-help-btn faq-btn-call">📞 8199903200</a>
          <a href="tel:9416228207" className="faq-help-btn faq-btn-call">📞 9416228207</a>
          <a href="https://wa.me/918199903200" className="faq-help-btn faq-btn-wa" target="_blank" rel="noreferrer">💬 WhatsApp</a>
          <a href="mailto:nvbpublicschool@gmail.com" className="faq-help-btn faq-btn-mail">✉️ Email Us</a>
        </div>
        <div className="faq-help-address"><span>📍</span><span>VPO Dhamar, Rohtak, Haryana · Mon – Sat · 9 AM – 3 PM</span></div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT — wired with useLocation
───────────────────────────────────────── */
const TABS = [
  { id: "overview", label: "Admission Overview",    icon: "🏫" },
  { id: "fees",     label: "Fee Structure",          icon: "💰" },
  { id: "apply",    label: "Online Enquiry / Apply", icon: "📝" },
  { id: "faqs",     label: "FAQs",                  icon: "❓" },
];

export default function Admissions() {
  const location                        = useLocation();   /* ← ADDED */
  const [activeTab, setActiveTab]       = useState("overview");
  const [tabShow, setTabShow]           = useState(false);
  const [sectionRef, sectionInView]     = useInView(0.06);

  /* ← ADDED: read tab from navbar deep-link */
  useEffect(() => {
    const tab = location.state?.tab;
    if (!tab) return;
    const map = { fee: "fees", apply: "apply", overview: "overview", faqs: "faqs" };
    const resolved = map[tab] || tab;
    if (TABS.find(t => t.id === resolved)) {
      setActiveTab(resolved);
      if (tab === "apply") {
        setTimeout(() => {
          document.getElementById("apply-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 200);
      }
    }
  }, [location.state]);

  useEffect(() => {
    setTabShow(false);
    const t = setTimeout(() => setTabShow(true), 80);
    return () => clearTimeout(t);
  }, [activeTab]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800;900&family=Nunito:wght@400;500;600;700;800&display=swap');

        .ad-section { background:#f8faff; padding:90px 0 110px; font-family:'Nunito',sans-serif; position:relative; overflow:hidden; }
        .ad-bg {
          position:absolute; inset:0; pointer-events:none;
          background:
            radial-gradient(ellipse at 5% 10%,rgba(255,112,67,.05) 0%,transparent 45%),
            radial-gradient(ellipse at 95% 90%,rgba(35,71,197,.05) 0%,transparent 45%),
            linear-gradient(rgba(35,71,197,.02) 1px,transparent 1px),
            linear-gradient(90deg,rgba(35,71,197,.02) 1px,transparent 1px);
          background-size:100% 100%,100% 100%,52px 52px,52px 52px;
        }
        .ad-inner { max-width:1180px; margin:0 auto; padding:0 32px; position:relative; z-index:1; }

        .fade-up { opacity:0; transform:translateY(24px); transition:opacity .6s ease var(--d,0s),transform .6s ease var(--d,0s); }
        .fade-up.vis { opacity:1; transform:none; }

        /* eyebrow */
        .ad-eyebrow {
          display:inline-flex; align-items:center; gap:8px;
          background:rgba(35,71,197,.08); border:1px solid rgba(35,71,197,.18);
          color:#2347c5; font-size:.72rem; font-weight:800;
          letter-spacing:.12em; text-transform:uppercase;
          padding:6px 18px; border-radius:100px; margin-bottom:16px;
        }
        .ad-eyebrow-dot { width:6px; height:6px; border-radius:50%; background:#2347c5; animation:adDot 2s ease-in-out infinite; }
        @keyframes adDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.5)} }
        .ad-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:clamp(2rem,4vw,3rem); color:#1a2236; line-height:1.1; margin-bottom:10px; }
        .ad-title span { color:#2347c5; }
        .ad-subtitle { color:#6b7a99; font-size:.95rem; line-height:1.7; max-width:560px; margin-bottom:36px; }

        /* Tab bar */
        .ad-tab-bar {
          display:flex; gap:6px; margin-bottom:36px;
          border-bottom:2px solid rgba(35,71,197,.1); padding-bottom:0; flex-wrap:wrap;
        }
        .ad-tab-btn {
          display:flex; align-items:center; gap:6px;
          padding:11px 20px; border-radius:12px 12px 0 0;
          border:2px solid transparent; border-bottom:none;
          background:transparent; cursor:pointer;
          font-family:'Nunito',sans-serif; font-weight:700; font-size:.84rem;
          color:#8892b0; position:relative; bottom:-2px; transition:all .2s;
        }
        .ad-tab-btn:hover { color:#2347c5; background:rgba(35,71,197,.05); }
        .ad-tab-btn.active { color:#2347c5; background:#f8faff; border-color:rgba(35,71,197,.15); border-bottom-color:#f8faff; }

        /* Page heading / sub */
        .ad-page-heading { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.7rem; color:#1a2236; margin-bottom:8px; }
        .ad-page-sub { color:#6b7a99; font-size:.9rem; line-height:1.7; margin-bottom:28px; }
        .ad-sub-label { display:flex; align-items:center; gap:8px; font-weight:800; font-size:.75rem; color:#1a2e6e; letter-spacing:.08em; text-transform:uppercase; margin-bottom:10px; }
        .ad-label-dot { width:7px; height:7px; border-radius:50%; flex-shrink:0; }

        /* Offer banner */
        .ao-offer-banner {
          background:linear-gradient(135deg,#1a2e6e,#2347c5);
          border-radius:22px; padding:28px 36px; margin-bottom:36px;
          display:flex; align-items:center; flex-wrap:wrap; gap:20px;
          position:relative; overflow:hidden; color:#fff;
        }
        .ao-banner-left { flex:1; min-width:200px; }
        .ao-banner-eyebrow { font-size:.75rem; font-weight:800; opacity:.8; margin-bottom:4px; }
        .ao-banner-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.3rem; margin-bottom:4px; }
        .ao-free-badge { background:#ffd54f; color:#1a2e6e; border-radius:100px; padding:2px 14px; font-size:.85rem; }
        .ao-banner-sub { opacity:.75; font-size:.85rem; }
        .ao-offer-pills { display:flex; gap:10px; flex-wrap:wrap; }
        .ao-offer-pill {
          background:rgba(255,255,255,.12); border:2px solid var(--oc);
          border-radius:14px; padding:10px 16px; text-align:center; min-width:90px;
          transition:transform .2s;
        }
        .ao-offer-pill:hover { transform:translateY(-3px); }
        .ao-offer-pill.expired { opacity:.45; filter:grayscale(.6); }
        .ao-pill-pct { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.1rem; color:var(--oc); }
        .ao-pill-line { font-size:.7rem; font-weight:700; opacity:.8; }
        .ao-pill-expired-tag { font-size:.6rem; background:rgba(255,255,255,.15); border-radius:100px; padding:1px 6px; margin-top:3px; }
        .ao-banner-deco { position:absolute; border-radius:50%; pointer-events:none; }
        .ao-deco1 { width:260px; height:260px; background:rgba(255,255,255,.04); top:-80px; right:-60px; }
        .ao-deco2 { width:180px; height:180px; background:rgba(255,255,255,.03); bottom:-50px; left:20%; }

        /* Steps */
        .ao-steps-label { display:flex; align-items:center; gap:8px; font-weight:800; font-size:.75rem; color:#1a2e6e; letter-spacing:.08em; text-transform:uppercase; margin-bottom:14px; }
        .ao-steps-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:36px; }
        .ao-step-card {
          background:#fff; border-radius:18px; padding:22px 18px;
          border:1px solid #e8ecf4; box-shadow:0 4px 16px rgba(35,71,197,.06);
          text-align:center; transition:transform .22s,box-shadow .22s;
        }
        .ao-step-card:hover { transform:translateY(-4px); box-shadow:0 10px 28px rgba(35,71,197,.12); }
        .ao-step-num { font-family:'Baloo 2',cursive; font-weight:900; font-size:.72rem; color:#fff; width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 10px; }
        .ao-step-icon { font-size:1.6rem; margin-bottom:8px; }
        .ao-step-title { font-family:'Baloo 2',cursive; font-weight:800; font-size:.92rem; margin-bottom:6px; }
        .ao-step-desc { font-size:.78rem; color:#6b7a99; line-height:1.55; }

        /* Bottom grid */
        .ao-bottom-grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
        .ao-contact-card { background:#fff; border-radius:20px; padding:24px; border:1px solid #e8ecf4; }
        .ao-contact-title { font-family:'Baloo 2',cursive; font-weight:800; font-size:.95rem; color:#1a2e6e; margin-bottom:14px; }
        .ao-contact-row { display:flex; align-items:flex-start; gap:10px; margin-bottom:12px; font-size:.84rem; }
        .ao-contact-label { font-size:.72rem; font-weight:800; color:#8892b0; text-transform:uppercase; letter-spacing:.06em; margin-bottom:2px; }
        .ao-contact-val { color:#1a2236; font-weight:700; text-decoration:none; }
        .ao-contact-val:hover { color:#2347c5; }
        .ao-contact-sep { color:#bbb; }
        .ao-cta-card { background:linear-gradient(135deg,#1a2e6e,#2347c5); border-radius:20px; padding:28px; color:#fff; display:flex; flex-direction:column; align-items:flex-start; justify-content:center; gap:16px; }
        .ao-cta-text { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.1rem; line-height:1.3; }
        .ao-cta-btn-wa { display:flex; align-items:center; justify-content:center; gap:8px; width:100%; background:#25d366; color:#fff; font-family:'Baloo 2',cursive; font-weight:700; font-size:.9rem; padding:11px; border-radius:12px; text-decoration:none; transition:all .22s; }
        .ao-cta-btn-wa:hover { background:#20b858; transform:translateY(-2px); }

        /* Fee */
        .fs-discount-strip { display:flex; align-items:center; gap:16px; background:linear-gradient(90deg,#fff8e1,#fffbf0); border:1.5px solid #ffc107; border-radius:14px; padding:14px 22px; margin-bottom:28px; flex-wrap:wrap; }
        .fs-disc-icon { font-size:1.5rem; }
        .fs-disc-text { flex:1; font-size:.9rem; color:#5d4037; font-weight:600; }
        .fs-disc-text strong { color:#e65100; }
        .fs-free-tag { font-family:'Baloo 2',cursive; font-weight:800; background:#e8f5e9; color:#2e7d32; font-size:.85rem; padding:6px 16px; border-radius:100px; border:1.5px solid #a5d6a7; white-space:nowrap; }
        .fs-level-tabs { display:flex; gap:10px; margin-bottom:28px; flex-wrap:wrap; }
        .fs-level-btn { display:flex; flex-direction:column; align-items:flex-start; gap:2px; padding:12px 20px; border-radius:14px; flex:1; min-width:120px; background:#fff; border:2px solid #e2e8f8; cursor:pointer; font-family:'Baloo 2',cursive; font-weight:700; font-size:.88rem; color:#1a2e6e; transition:all .22s; }
        .fs-level-btn:hover { border-color:#2347c5; transform:translateY(-2px); }
        .fs-level-btn.active { color:#fff; box-shadow:0 5px 18px rgba(0,0,0,.2); }
        .fs-level-range { font-size:.72rem; opacity:.75; }
        .fs-detail-wrap { animation:adPanelIn .3s ease; margin-bottom:32px; }
        .fs-detail-card { border-radius:22px; overflow:hidden; box-shadow:0 8px 32px rgba(26,46,110,.1); border:1px solid #e2e8f8; }
        .fs-detail-header { padding:28px 36px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px; color:#fff; }
        @keyframes adPanelIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }

        /* FAQ */
        .faq-list { display:flex; flex-direction:column; gap:10px; margin-bottom:32px; }
        .faq-item { background:#fff; border-radius:14px; border:1.5px solid #e8ecf4; overflow:hidden; transition:border-color .2s; }
        .faq-item.open { border-color:#2347c5; }
        .faq-q { width:100%; display:flex; align-items:center; gap:12px; padding:16px 20px; background:none; border:none; cursor:pointer; font-family:'Nunito',sans-serif; font-weight:700; font-size:.9rem; color:#1a2236; text-align:left; }
        .faq-icon { font-size:1.1rem; flex-shrink:0; }
        .faq-q span:nth-child(2) { flex:1; }
        .faq-arrow { font-size:.7rem; color:#8892b0; flex-shrink:0; }
        .faq-a { padding:0 20px 16px 48px; font-size:.85rem; color:#4a5568; line-height:1.7; }
        .faq-help-card { background:linear-gradient(135deg,#f8faff,#f0f6ff); border:1.5px solid #dbe4ff; border-radius:20px; padding:28px; text-align:center; }
        .faq-help-icon { font-size:2.2rem; margin-bottom:8px; }
        .faq-help-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.1rem; color:#1a2e6e; margin-bottom:6px; }
        .faq-help-text { font-size:.86rem; color:#6b7a99; margin-bottom:16px; }
        .faq-help-actions { display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-bottom:14px; }
        .faq-help-btn { font-size:.78rem; font-weight:800; padding:8px 16px; border-radius:100px; text-decoration:none; border:none; cursor:pointer; transition:all .2s; }
        .faq-btn-call { background:#e8f0fe; color:#2347c5; }
        .faq-btn-wa   { background:#e8f5e9; color:#2e7d32; }
        .faq-btn-mail { background:#fce4ec; color:#880e4f; }
        .faq-help-divider { height:1px; background:#dbe4ff; margin:14px 0; }
        .faq-help-address { display:flex; align-items:flex-start; gap:8px; justify-content:center; font-size:.82rem; color:#6b7a99; }

        /* Apply form */
        .apply-form { background:#fff; border-radius:22px; border:1px solid #e8ecf4; padding:28px 32px; box-shadow:0 4px 20px rgba(35,71,197,.06); }
        .apply-grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px; }
        .apply-full { grid-column:1/-1; }
        .apply-field label { display:block; font-size:.78rem; font-weight:800; color:#1a2e6e; margin-bottom:6px; text-transform:uppercase; letter-spacing:.06em; }
        .apply-field input,.apply-field select,.apply-field textarea {
          width:100%; padding:11px 14px; border:1.5px solid #dbe4ff; border-radius:10px;
          font-family:'Nunito',sans-serif; font-size:.88rem; color:#1a2236;
          background:#f8faff; transition:border-color .2s,background .2s;
          outline:none;
        }
        .apply-field input:focus,.apply-field select:focus,.apply-field textarea:focus { border-color:#2347c5; background:#fff; }
        .apply-submit-btn {
          background:linear-gradient(135deg,#2347c5,#1a2e6e); color:#fff;
          font-family:'Baloo 2',cursive; font-weight:800; font-size:1rem;
          padding:14px 36px; border-radius:14px; border:none; cursor:pointer;
          transition:transform .2s,box-shadow .2s;
          box-shadow:0 4px 16px rgba(35,71,197,.3);
        }
        .apply-submit-btn:hover { transform:translateY(-2px); box-shadow:0 8px 26px rgba(35,71,197,.35); }

        @media (max-width:760px) {
          .ao-steps-grid { grid-template-columns:1fr 1fr; }
          .ao-bottom-grid { grid-template-columns:1fr; }
          .apply-grid { grid-template-columns:1fr; }
          .ad-inner { padding:0 18px; }
          .ad-section { padding:60px 0 80px; }
        }
      `}</style>

      <section className="ad-section" ref={sectionRef}>
        <div className="ad-bg" />
        <div className="ad-inner">

          <div className={`fade-up ${sectionInView ? "vis" : ""}`} style={{ "--d": "0s" }}>
            <div className="ad-eyebrow"><span className="ad-eyebrow-dot" /> Admissions Open · 2026–2027</div>
            <h2 className="ad-title">Join the NVB Family —<br /><span>Secure Your Child's Future</span></h2>
            <p className="ad-subtitle">
              Simple process, transparent fees, and a welcoming community.
              Admissions are open for all classes from Nursery to Class 12.
            </p>
          </div>

          <div className={`ad-tab-bar fade-up ${sectionInView ? "vis" : ""}`} style={{ "--d": "0.12s" }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                data-tab={tab.id}
                className={`ad-tab-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {activeTab === "overview" && <AdmissionOverview show={tabShow} />}
          {activeTab === "fees"     && <FeeStructure      show={tabShow} />}
          {activeTab === "apply"    && <OnlineApply       show={tabShow} />}
          {activeTab === "faqs"     && <FAQs              show={tabShow} />}

        </div>
      </section>
    </>
  );
}