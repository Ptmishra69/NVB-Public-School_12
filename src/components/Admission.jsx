import { useState, useEffect, useRef } from "react";

const FORMSPREE_URL = "https://formspree.io/f/xwvndzkw";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const ADMISSION_OFFERS = [
  { deadline: "25th February", off: "50%", color: "#2347c5", expired: true  },
  { deadline: "10th March",    off: "40%", color: "#0097a7", expired: false },
  { deadline: "20th March",    off: "30%", color: "#00897b", expired: false },
  { deadline: "30th March",    off: "20%", color: "#388e3c", expired: false },
];

const ADMISSION_STEPS = [
  { step: "01", icon: "📞", title: "Enquire / Visit",        desc: "Call us, send a WhatsApp, or visit the school office. Mon–Sat, 9 AM – 3 PM." },
  { step: "02", icon: "📋", title: "Collect Form",           desc: "Pick up the form from the office or fill it online right here on this page." },
  { step: "03", icon: "📁", title: "Submit Documents",       desc: "Submit the completed form with required documents and passport photographs." },
  { step: "04", icon: "✅", title: "Interaction & Confirm",  desc: "A brief friendly interaction with the child; fee payment and confirmation." },
];

const DOCUMENTS = [
  "Birth Certificate (Original + Photocopy)",
  "Transfer Certificate (TC) from previous school",
  "Previous class Mark Sheet / Report Card",
  "Aadhar Card of student and both parents",
  "Passport size photographs — 4 copies",
  "Residential proof (Voter ID / Ration Card / Electricity Bill)",
  "Caste Certificate (if applicable for concession)",
];

const FEE_STRUCTURE = [
  { level: "Pre-Primary",      range: "Nursery · LKG · UKG", color: "#ff7043", note: "*Free admission for new students" },
  { level: "Primary",          range: "Class 1 – 5",          color: "#ffa000", note: "Includes activity & library fee" },
  { level: "Middle School",    range: "Class 6 – 8",          color: "#2347c5", note: "Includes computer & lab fee" },
  { level: "Secondary",        range: "Class 9 – 10",         color: "#00897b", note: "Includes board preparation fee" },
  { level: "Senior Secondary", range: "Class 11 – 12",        color: "#1a2e6e", note: "Varies by stream chosen" },
];

const FEE_INCLUDES = [
  "Tuition & Academic Sessions", "Library Access",
  "Computer Lab Usage",          "Science Lab Practicals",
  "Sports Facilities",           "Cultural Event Participation",
  "Monthly Progress Reports",    "PTM & Counselling Sessions",
];

const FAQS = [
  { q: "What is the age criteria for Nursery admission?",     icon: "👶", a: "Children must be at least 3 years of age as of 31st March of the academic year. LKG requires 4 years and UKG requires 5 years." },
  { q: "Is admission free for new students?",                 icon: "🎉", a: "Yes! For session 2026–27, admission is completely FREE for all new students. Additional discounts of up to 40% on annual charges are also available for early admissions." },
  { q: "What documents are required at the time of admission?", icon: "📁", a: "You need: Birth Certificate, TC from previous school, last year's mark sheet, Aadhar Card of student & parents, 4 passport photos, and residential proof." },
  { q: "Does the school provide transport facilities?",       icon: "🚌", a: "Yes, school bus facility is available for select routes around Rohtak. Please contact the school office for current routes, timings and transport fees." },
  { q: "Is there any entrance test for admission?",          icon: "📝", a: "No formal entrance test is conducted. There is a brief, friendly interaction with the child to understand their current level. All children are welcome." },
  { q: "What streams are available in Class 11?",            icon: "📊", a: "We offer Science, Commerce, and Arts / Humanities streams in Senior Secondary (Classes XI–XII). Our counsellors help students choose the right stream." },
  { q: "Does the school have a hostel?",                     icon: "🏠", a: "We currently do not have hostel facilities. However, our staff can help guide parents looking for suitable accommodation near the school." },
  { q: "When does the new academic session begin?",          icon: "📅", a: "The new academic session 2026–27 begins in April 2026. Early admission is strongly recommended to avail special discounts." },
];

const TABS = [
  { id: "overview", label: "Admission Overview",    icon: "🏫" },
  { id: "fees",     label: "Fee Structure",         icon: "💰" },
  { id: "apply",    label: "Online Enquiry / Apply",icon: "📝" },
  { id: "faqs",     label: "FAQs",                 icon: "❓" },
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

/* ═════════════════════════════════════════
   TAB 1 — ADMISSION OVERVIEW
═════════════════════════════════════════ */
function AdmissionOverview({ show, onApplyClick }) {
  return (
    <div className="ad-panel">

      {/* Offer banner */}
      <div className={`ao-banner fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ao-banner-left">
          <div className="ao-banner-eyebrow">🎉 Special Offer · Session 2026–27</div>
          <h3 className="ao-banner-title">Admission is <span className="ao-free-badge">FREE</span> for New Students</h3>
          <p className="ao-banner-sub">Plus special discounts on annual charges — limited time only!</p>
        </div>
        <div className="ao-offer-pills">
          {ADMISSION_OFFERS.map((o) => (
            <div key={o.deadline} className={`ao-pill ${o.expired ? "ao-pill-expired" : ""}`} style={{ "--oc": o.color }}>
              <div className="ao-pill-pct">{o.off} OFF</div>
              <div className="ao-pill-line">Till {o.deadline}</div>
              {o.expired && <div className="ao-pill-tag">Expired</div>}
            </div>
          ))}
        </div>
        <div className="ao-banner-deco1" /><div className="ao-banner-deco2" />
      </div>

      {/* Steps */}
      <div className={`ao-step-label fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        <span className="ad-dot" style={{ background: "#2347c5" }} />
        How to Apply — 4 Simple Steps
      </div>
      <div className="ao-steps-grid">
        {ADMISSION_STEPS.map((s, i) => (
          <div key={s.step} className={`ao-step-card fade-up ${show ? "vis" : ""}`} style={{ "--d": `${0.15 + i * 0.09}s` }}>
            {i < ADMISSION_STEPS.length - 1 && <div className="ao-step-connector" />}
            <div className="ao-step-num">{s.step}</div>
            <div className="ao-step-icon">{s.icon}</div>
            <h4 className="ao-step-title">{s.title}</h4>
            <p className="ao-step-desc">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Bottom grid: docs + contact */}
      <div className="ao-bottom-grid">
        {/* Documents */}
        <div className={`ao-docs-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.55s" }}>
          <div className="ao-docs-header">
            <span className="ao-docs-icon">📁</span>
            <div>
              <div className="ao-docs-title">Documents Required</div>
              <div className="ao-docs-sub">Carry originals + photocopies</div>
            </div>
          </div>
          <ul className="ao-docs-list">
            {DOCUMENTS.map((d, i) => (
              <li key={i} className="ao-doc-item">
                <span className="ao-doc-check">✓</span>{d}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + CTA */}
        <div className="ao-right-col">
          <div className={`ao-contact-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.65s" }}>
            <div className="ao-contact-title">📞 Get in Touch</div>
            {[
              { icon: "📱", label: "Phone",   val: <><a href="tel:8199903200" className="ao-clink">8199903200</a> / <a href="tel:9416228207" className="ao-clink">9416228207</a></> },
              { icon: "✉️", label: "Email",   val: <a href="mailto:nvbpublicschool@gmail.com" className="ao-clink">nvbpublicschool@gmail.com</a> },
              { icon: "📍", label: "Address", val: "VPO Dhamar, Rohtak, Haryana" },
              { icon: "🕐", label: "Hours",   val: "Mon – Sat · 9:00 AM – 3:00 PM" },
            ].map(r => (
              <div key={r.label} className="ao-contact-row">
                <span>{r.icon}</span>
                <div><div className="ao-contact-label">{r.label}</div><div className="ao-contact-val">{r.val}</div></div>
              </div>
            ))}
          </div>
          <div className={`ao-cta-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.75s" }}>
            <div className="ao-cta-text">Ready to secure your child's future?</div>
            <button className="ao-cta-btn-main" onClick={onApplyClick}>Apply Online Now →</button>
            <a href="https://wa.me/918199903200" className="ao-cta-btn-wa" target="_blank" rel="noreferrer">
              <span>💬</span> WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════
   TAB 2 — FEE STRUCTURE
═════════════════════════════════════════ */
function FeeStructure({ show }) {
  const [activeFee, setActiveFee] = useState(0);
  const f = FEE_STRUCTURE[activeFee];

  return (
    <div className="ad-panel">
      <div className={`fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ad-sub-label"><span className="ad-dot" style={{ background: "#ffc107" }} />Session 2026 – 2027</div>
        <h3 className="ad-page-heading">Transparent & <span style={{ color: "#2347c5" }}>Affordable</span> Fee Structure</h3>
        <p className="ad-page-sub">Quality education within reach of every family. Contact the school office for exact fee amounts.</p>
      </div>

      {/* Early bird strip */}
      <div className={`fs-strip fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        <span className="fs-strip-icon">💰</span>
        <span><strong>Early Bird Discounts Active!</strong> Up to 40% OFF on annual charges — offer ends 10th March 2026.</span>
        <span className="fs-free-tag">🎉 Admission FREE</span>
      </div>

      {/* Level selector */}
      <div className={`fs-level-tabs fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.18s" }}>
        {FEE_STRUCTURE.map((fee, i) => (
          <button
            key={fee.level}
            className={`fs-level-btn ${activeFee === i ? "active" : ""}`}
            style={activeFee === i ? { background: fee.color, color: "#fff", borderColor: "transparent" } : { borderColor: fee.color + "55", color: fee.color }}
            onClick={() => setActiveFee(i)}
          >
            {fee.level}
          </button>
        ))}
      </div>

      {/* Detail card */}
      <div className={`fs-detail-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.26s", borderTopColor: f.color }}>
        <div className="fs-detail-header" style={{ background: f.color + "12" }}>
          <div>
            <div className="fs-detail-level" style={{ color: f.color }}>{f.level}</div>
            <div className="fs-detail-range">{f.range}</div>
          </div>
          <div className="fs-admission-badge">Admission: FREE ✅</div>
        </div>
        <div className="fs-detail-body">
          <div className="fs-detail-row">
            <span className="fs-detail-key">Monthly Fee</span>
            <span className="fs-detail-val" style={{ color: f.color }}>Contact School Office</span>
          </div>
          <div className="fs-detail-row">
            <span className="fs-detail-key">Annual Charges</span>
            <span className="fs-detail-val" style={{ color: f.color }}>Contact School Office</span>
          </div>
          <div className="fs-detail-row">
            <span className="fs-detail-key">Note</span>
            <span className="fs-detail-note">{f.note}</span>
          </div>
          <div className="fs-detail-note-box">
            📌 Exact fee structure is subject to revision. Contact the school office for confirmed amounts and instalment options.
          </div>
          <div className="fs-detail-cta">
            <a href="tel:8199903200" className="fs-cta-call" style={{ background: f.color }}>📞 Call for Fee Details</a>
            <a href="https://wa.me/918199903200" className="fs-cta-wa" target="_blank" rel="noreferrer">💬 WhatsApp Us</a>
          </div>
        </div>
      </div>

      {/* What's included */}
      <div className={`fs-includes fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.38s" }}>
        <div className="fs-includes-title">✅ What's Included in Fees</div>
        <div className="fs-includes-grid">
          {FEE_INCLUDES.map(item => (
            <div key={item} className="fs-include-item">
              <span className="fs-include-dot" />{item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════
   TAB 3 — ONLINE ENQUIRY / APPLY (FORMSPREE)
═════════════════════════════════════════ */
function OnlineApply({ show }) {
  const [form, setForm] = useState({
    studentName: "", dob: "", gender: "",
    applyingFor: "", stream: "",
    parentName: "", relation: "Father",
    phone: "", altPhone: "", email: "",
    address: "", message: "",
    transport: "no", source: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors]   = useState({});
  const [serverError, setServerError] = useState("");

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.studentName.trim()) e.studentName = "Required";
    if (!form.dob)                e.dob         = "Required";
    if (!form.gender)             e.gender       = "Required";
    if (!form.applyingFor)        e.applyingFor  = "Required";
    if (!form.parentName.trim())  e.parentName   = "Required";
    if (!form.phone.trim() || form.phone.length < 10) e.phone = "Enter valid 10-digit number";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    setServerError("");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          "Student Name":       form.studentName,
          "Date of Birth":      form.dob,
          "Gender":             form.gender,
          "Applying for Class": form.applyingFor,
          "Preferred Stream":   form.stream || "N/A",
          "Parent Name":        form.parentName,
          "Relation":           form.relation,
          "Phone":              form.phone,
          "Alternate Phone":    form.altPhone || "N/A",
          "Email":              form.email || "N/A",
          "Address":            form.address || "N/A",
          "Transport Required": form.transport === "yes" ? "Yes" : "No",
          "Source":             form.source || "Not specified",
          "Message":            form.message || "None",
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        const data = await res.json();
        setServerError(data?.errors?.[0]?.message || "Something went wrong. Please try again.");
      }
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) return (
    <div className="ad-panel">
      <div className="ap-success">
        <div className="ap-success-icon">🎉</div>
        <h3 className="ap-success-title">Enquiry Submitted Successfully!</h3>
        <p className="ap-success-text">
          Thank you for your interest in NVB Public School. Our admission team
          will contact you on <strong>{form.phone}</strong> within <strong>24 hours</strong>.
        </p>
        <div className="ap-success-actions">
          <a href="tel:8199903200" className="ap-success-call">📞 Call Us Now</a>
          <button className="ap-success-reset" onClick={() => {
            setSubmitted(false);
            setForm({ studentName:"", dob:"", gender:"", applyingFor:"", stream:"", parentName:"", relation:"Father", phone:"", altPhone:"", email:"", address:"", message:"", transport:"no", source:"" });
          }}>Submit Another Enquiry</button>
        </div>
        <div className="ap-success-detail">
          <span>📍 VPO Dhamar, Rohtak, Haryana</span>
          <span>🕐 Mon–Sat · 9 AM – 3 PM</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="ad-panel">
      <div className={`fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ad-sub-label"><span className="ad-dot" style={{ background: "#ff7043" }} />Session 2026 – 2027</div>
        <h3 className="ad-page-heading">Online Enquiry / <span style={{ color: "#2347c5" }}>Apply Form</span></h3>
        <p className="ad-page-sub">Fill in the details and our team will reach out within 24 hours. Fields marked <span style={{ color: "#e53935" }}>*</span> are required.</p>
      </div>

      <div className={`ap-form-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.12s" }}>

        {/* Section A: Student */}
        <div className="ap-section-header">
          <div className="ap-section-num" style={{ background: "#2347c5" }}>A</div>
          <div className="ap-section-title">Student Information</div>
        </div>
        <div className="ap-grid-3">
          <div className="ap-field ap-col-span-2">
            <label className="ap-label">Student's Full Name <span className="ap-req">*</span></label>
            <input className={`ap-input ${errors.studentName ? "ap-error" : ""}`} placeholder="Enter student's full name"
              value={form.studentName} onChange={e => { update("studentName", e.target.value); setErrors(p => ({ ...p, studentName: "" })); }} />
            {errors.studentName && <span className="ap-err-msg">{errors.studentName}</span>}
          </div>
          <div className="ap-field">
            <label className="ap-label">Date of Birth <span className="ap-req">*</span></label>
            <input type="date" className={`ap-input ${errors.dob ? "ap-error" : ""}`}
              value={form.dob} onChange={e => { update("dob", e.target.value); setErrors(p => ({ ...p, dob: "" })); }} />
            {errors.dob && <span className="ap-err-msg">{errors.dob}</span>}
          </div>
        </div>
        <div className="ap-grid-2">
          <div className="ap-field">
            <label className="ap-label">Gender <span className="ap-req">*</span></label>
            <div className="ap-radio-group">
              {["Male","Female","Other"].map(g => (
                <label key={g} className={`ap-radio ${form.gender === g ? "checked" : ""}`}>
                  <input type="radio" name="gender" value={g} checked={form.gender === g}
                    onChange={() => { update("gender", g); setErrors(p => ({ ...p, gender: "" })); }} />{g}
                </label>
              ))}
            </div>
            {errors.gender && <span className="ap-err-msg">{errors.gender}</span>}
          </div>
          <div className="ap-field">
            <label className="ap-label">Applying for Class <span className="ap-req">*</span></label>
            <select className={`ap-input ap-select ${errors.applyingFor ? "ap-error" : ""}`}
              value={form.applyingFor} onChange={e => { update("applyingFor", e.target.value); setErrors(p => ({ ...p, applyingFor: "" })); }}>
              <option value="">— Select Class —</option>
              {["Nursery","LKG","UKG","Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10","Class 11","Class 12"].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {errors.applyingFor && <span className="ap-err-msg">{errors.applyingFor}</span>}
          </div>
        </div>
        {(form.applyingFor === "Class 11" || form.applyingFor === "Class 12") && (
          <div className="ap-field" style={{ marginBottom: 12 }}>
            <label className="ap-label">Preferred Stream</label>
            <div className="ap-radio-group">
              {["Science","Commerce","Arts / Humanities"].map(s => (
                <label key={s} className={`ap-radio ${form.stream === s ? "checked" : ""}`}>
                  <input type="radio" name="stream" value={s} checked={form.stream === s} onChange={() => update("stream", s)} />{s}
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="ap-divider" />

        {/* Section B: Parent */}
        <div className="ap-section-header">
          <div className="ap-section-num" style={{ background: "#ff7043" }}>B</div>
          <div className="ap-section-title">Parent / Guardian Details</div>
        </div>
        <div className="ap-grid-3">
          <div className="ap-field ap-col-span-2">
            <label className="ap-label">Parent / Guardian Name <span className="ap-req">*</span></label>
            <input className={`ap-input ${errors.parentName ? "ap-error" : ""}`} placeholder="Enter parent's full name"
              value={form.parentName} onChange={e => { update("parentName", e.target.value); setErrors(p => ({ ...p, parentName: "" })); }} />
            {errors.parentName && <span className="ap-err-msg">{errors.parentName}</span>}
          </div>
          <div className="ap-field">
            <label className="ap-label">Relation</label>
            <select className="ap-input ap-select" value={form.relation} onChange={e => update("relation", e.target.value)}>
              {["Father","Mother","Guardian","Other"].map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
        </div>
        <div className="ap-grid-3">
          <div className="ap-field">
            <label className="ap-label">Phone Number <span className="ap-req">*</span></label>
            <input className={`ap-input ${errors.phone ? "ap-error" : ""}`} placeholder="10-digit mobile" maxLength={10}
              value={form.phone} onChange={e => { update("phone", e.target.value.replace(/\D/g,"")); setErrors(p => ({ ...p, phone: "" })); }} />
            {errors.phone && <span className="ap-err-msg">{errors.phone}</span>}
          </div>
          <div className="ap-field">
            <label className="ap-label">Alternate Phone</label>
            <input className="ap-input" placeholder="Optional" maxLength={10}
              value={form.altPhone} onChange={e => update("altPhone", e.target.value.replace(/\D/g,""))} />
          </div>
          <div className="ap-field">
            <label className="ap-label">Email Address</label>
            <input type="email" className="ap-input" placeholder="Optional"
              value={form.email} onChange={e => update("email", e.target.value)} />
          </div>
        </div>
        <div className="ap-field" style={{ marginBottom: 0 }}>
          <label className="ap-label">Residential Address</label>
          <input className="ap-input" placeholder="Village / Colony, City, Pin Code"
            value={form.address} onChange={e => update("address", e.target.value)} />
        </div>

        <div className="ap-divider" />

        {/* Section C: Additional */}
        <div className="ap-section-header">
          <div className="ap-section-num" style={{ background: "#00897b" }}>C</div>
          <div className="ap-section-title">Additional Information</div>
        </div>
        <div className="ap-grid-2">
          <div className="ap-field">
            <label className="ap-label">Transport Required?</label>
            <div className="ap-radio-group">
              {[["yes","Yes, need school bus"],["no","No, self-arranged"]].map(([v,l]) => (
                <label key={v} className={`ap-radio ${form.transport === v ? "checked" : ""}`}>
                  <input type="radio" name="transport" value={v} checked={form.transport === v} onChange={() => update("transport", v)} />{l}
                </label>
              ))}
            </div>
          </div>
          <div className="ap-field">
            <label className="ap-label">How did you hear about us?</label>
            <select className="ap-input ap-select" value={form.source} onChange={e => update("source", e.target.value)}>
              <option value="">— Select —</option>
              {["Word of Mouth / Friends","Social Media","Banner / Hoarding","Website","Newspaper","Other"].map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="ap-field">
          <label className="ap-label">Message / Special Requirements</label>
          <textarea className="ap-input ap-textarea" placeholder="Any questions, special requirements, or additional information..." rows={3}
            value={form.message} onChange={e => update("message", e.target.value)} />
        </div>

        {serverError && (
          <div className="ap-server-error">⚠️ {serverError}</div>
        )}

        {/* Submit */}
        <div className="ap-submit-row">
          <div className="ap-submit-note">🔒 Your information is private and used only for admission purposes.</div>
          <button className="ap-submit-btn" onClick={handleSubmit} disabled={submitting}>
            {submitting ? "Submitting…" : "Submit Enquiry →"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════
   TAB 4 — FAQs
═════════════════════════════════════════ */
function FAQs({ show }) {
  const [open, setOpen] = useState(null);

  return (
    <div className="ad-panel">
      <div className={`fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ad-sub-label"><span className="ad-dot" style={{ background: "#9c27b0" }} />Common Questions Answered</div>
        <h3 className="ad-page-heading">Frequently Asked <span style={{ color: "#2347c5" }}>Questions</span></h3>
        <p className="ad-page-sub">Can't find your answer? Call us at <a href="tel:8199903200" style={{ color: "#2347c5", fontWeight: 700 }}>8199903200</a> — we're happy to help!</p>
      </div>

      <div className="faq-list">
        {FAQS.map((faq, i) => (
          <div key={i} className={`faq-item fade-up ${show ? "vis" : ""} ${open === i ? "faq-open" : ""}`} style={{ "--d": `${0.08 + i * 0.05}s` }}>
            <button className="faq-q-btn" onClick={() => setOpen(open === i ? null : i)}>
              <span className="faq-icon">{faq.icon}</span>
              <span className="faq-q-text">{faq.q}</span>
              <span className="faq-chevron">{open === i ? "▲" : "▼"}</span>
            </button>
            <div className="faq-answer">
              <p>{faq.a}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Help card */}
      <div className={`faq-help fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.5s" }}>
        <div className="faq-help-icon">🤝</div>
        <h4 className="faq-help-title">Still Have Questions?</h4>
        <p className="faq-help-text">Our counsellors are available Mon–Sat, 9 AM – 3 PM.</p>
        <div className="faq-help-actions">
          <a href="tel:8199903200"   className="faq-btn faq-btn-call">📞 8199903200</a>
          <a href="tel:9416228207"   className="faq-btn faq-btn-call">📞 9416228207</a>
          <a href="https://wa.me/918199903200" className="faq-btn faq-btn-wa" target="_blank" rel="noreferrer">💬 WhatsApp</a>
          <a href="mailto:nvbpublicschool@gmail.com" className="faq-btn faq-btn-mail">✉️ Email Us</a>
        </div>
        <div style={{ height: 1, background: "#eef0f8", margin: "16px 0" }} />
        <div className="faq-address">📍 VPO Dhamar, Rohtak, Haryana &nbsp;·&nbsp; Mon – Sat · 9 AM – 3 PM</div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════
   MAIN COMPONENT
═════════════════════════════════════════ */
export default function Admissions() {
  const [activeTab, setActiveTab] = useState("overview");
  const [tabShow,   setTabShow]   = useState(false);
  const [navStuck,  setNavStuck]  = useState(false);

  const sectionRef  = useRef(null);
  const sentinelRef = useRef(null);
  const [contentRef, contentInView] = useInView(0.04);

  /* animate panel content on tab switch */
  const switchTab = (id) => {
    setTabShow(false);
    setActiveTab(id);
    setTimeout(() => setTabShow(true), 60);
  };

  /* initial show */
  useEffect(() => {
    if (contentInView) { setTabShow(false); setTimeout(() => setTabShow(true), 80); }
  }, [contentInView]);

  /* sticky subnav */
  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const { top, bottom } = section.getBoundingClientRect();
      setNavStuck(top <= 104 && bottom > 164);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;500;600;700;800&display=swap');

        :root {
          --navy:  #1a2e6e;
          --royal: #2347c5;
          --sky:   #38b6ff;
          --gold:  #ffc107;
          --light: #f0f6ff;
          --main-nav: 104px;
        }

        /* ══ section ══ */
        .ad-section {
          background: #f8faff;
          font-family: 'Nunito', sans-serif;
          position: relative;
        }

        /* ══ hero header ══ */
        .ad-section-header {
          background: linear-gradient(135deg, #0b163a 0%, #1a2e6e 100%);
          padding: 72px 0 60px; text-align: center; position: relative; overflow: hidden;
        }
        .ad-section-header::before {
          content:''; position:absolute; inset:0;
          background-image: radial-gradient(rgba(56,182,255,0.07) 1.5px, transparent 1.5px);
          background-size: 28px 28px;
        }
        .ad-sh-inner { position: relative; z-index: 1; }
        .ad-sh-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(56,182,255,0.12); border: 1px solid rgba(56,182,255,0.25);
          color: var(--sky); font-size: 0.72rem; font-weight: 800;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 6px 18px; border-radius: 100px; margin-bottom: 16px;
        }
        .ad-sh-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(2rem, 4vw, 3rem); color: #fff; line-height: 1.1; margin-bottom: 14px;
        }
        .ad-sh-title span { color: var(--sky); }
        .ad-sh-sub { color: rgba(255,255,255,0.6); font-size: 1rem; max-width: 520px; margin: 0 auto; line-height: 1.65; }

        /* ══ sticky subnav ══ */
        .ad-subnav {
          background: #fff;
          border-bottom: 2px solid rgba(35,71,197,0.1);
          z-index: 90;
          transition: box-shadow 0.3s;
        }
        .ad-subnav.stuck {
          position: fixed; top: var(--main-nav); left: 0; right: 0;
          box-shadow: 0 4px 20px rgba(35,71,197,0.12);
        }
        .ad-subnav-inner {
          max-width: 1180px; margin: 0 auto; padding: 0 32px;
          display: flex; align-items: stretch; overflow-x: auto;
          scrollbar-width: none;
        }
        .ad-subnav-inner::-webkit-scrollbar { display: none; }

        .ad-snav-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 16px 24px; font-size: 0.84rem; font-weight: 700;
          color: #6272a4; border: none; background: none; cursor: pointer;
          white-space: nowrap; position: relative;
          border-bottom: 3px solid transparent; margin-bottom: -2px;
          transition: color 0.2s;
        }
        .ad-snav-btn:hover { color: var(--royal); }
        .ad-snav-btn.active { color: var(--royal); border-bottom-color: var(--royal); }

        .ad-subnav-spacer { height: 56px; display: none; }
        .ad-subnav-spacer.visible { display: block; }

        /* ══ content area ══ */
        .ad-content {
          max-width: 1180px; margin: 0 auto;
          padding: 48px 32px 80px;
        }

        /* ══ panel (replaces content on tab click) ══ */
        .ad-panel { display: flex; flex-direction: column; gap: 28px; }

        /* fade animation */
        .fade-up {
          opacity: 0; transform: translateY(22px);
          transition: opacity 0.55s ease var(--d,0s), transform 0.55s ease var(--d,0s);
        }
        .fade-up.vis { opacity: 1; transform: translateY(0); }

        /* shared labels */
        .ad-sub-label { display: flex; align-items: center; gap: 8px; font-size: 0.78rem; font-weight: 800; color: #8892b0; letter-spacing: 0.08em; text-transform: uppercase; }
        .ad-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .ad-page-heading { font-family: 'Baloo 2', cursive; font-weight: 900; font-size: clamp(1.5rem, 3vw, 2.2rem); color: var(--navy); margin-bottom: 10px; line-height: 1.2; }
        .ad-page-sub { color: #6272a4; font-size: 0.93rem; line-height: 1.7; max-width: 640px; }
        .ad-page-sub a { color: var(--royal); }

        /* ══════════════════════
           OVERVIEW
        ══════════════════════ */
        .ao-banner {
          background: linear-gradient(135deg, #0f1d4a, #1a2e6e);
          border-radius: 20px; padding: 36px 40px;
          display: flex; align-items: center; gap: 40px; flex-wrap: wrap;
          position: relative; overflow: hidden;
          box-shadow: 0 12px 40px rgba(26,46,110,0.2);
        }
        .ao-banner-deco1, .ao-banner-deco2 {
          position: absolute; border-radius: 50%; pointer-events: none;
        }
        .ao-banner-deco1 { width: 260px; height: 260px; background: rgba(255,255,255,0.04); right: -60px; top: -80px; }
        .ao-banner-deco2 { width: 160px; height: 160px; background: rgba(255,255,255,0.03); right: 160px; bottom: -60px; }
        .ao-banner-left { flex: 1; min-width: 200px; position: relative; z-index: 1; }
        .ao-banner-eyebrow { font-size: 0.72rem; font-weight: 800; color: var(--sky); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; }
        .ao-banner-title { font-family: 'Baloo 2', cursive; font-weight: 900; font-size: clamp(1.2rem, 2.2vw, 1.7rem); color: #fff; margin-bottom: 6px; }
        .ao-free-badge { background: var(--gold); color: #1a1a1a; padding: 2px 10px; border-radius: 6px; font-size: 0.95em; }
        .ao-banner-sub { color: rgba(255,255,255,0.55); font-size: 0.85rem; }
        .ao-offer-pills { display: flex; flex-wrap: wrap; gap: 10px; position: relative; z-index: 1; }
        .ao-pill {
          background: rgba(255,255,255,0.06); border: 1.5px solid var(--oc);
          border-radius: 12px; padding: 10px 16px; text-align: center; min-width: 100px;
          position: relative;
        }
        .ao-pill-expired { opacity: 0.4; }
        .ao-pill-pct { font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 1.1rem; color: var(--oc); }
        .ao-pill-line { font-size: 0.7rem; color: rgba(255,255,255,0.6); font-weight: 600; margin-top: 2px; }
        .ao-pill-tag { position: absolute; top: -8px; right: -8px; background: #e53935; color: #fff; font-size: 0.6rem; font-weight: 800; padding: 2px 7px; border-radius: 100px; }

        .ao-step-label { display: flex; align-items: center; gap: 8px; font-size: 0.78rem; font-weight: 800; color: #8892b0; letter-spacing: 0.08em; text-transform: uppercase; margin-top: 4px; }
        .ao-steps-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; }
        .ao-step-card {
          background: #fff; border-radius: 16px; padding: 28px 22px;
          border: 1px solid rgba(35,71,197,0.09);
          box-shadow: 0 2px 12px rgba(35,71,197,0.05);
          position: relative;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .ao-step-card:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(35,71,197,0.11); }
        .ao-step-connector {
          position: absolute; top: 38px; right: -8px; width: 16px; height: 2px;
          background: linear-gradient(90deg, #2347c5, #38b6ff);
          z-index: 2;
        }
        .ao-step-num { font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 2rem; color: #e8ecf8; line-height: 1; margin-bottom: 8px; }
        .ao-step-icon { font-size: 1.8rem; margin-bottom: 10px; }
        .ao-step-title { font-weight: 800; font-size: 0.92rem; color: var(--navy); margin-bottom: 6px; }
        .ao-step-desc { font-size: 0.8rem; color: #6272a4; line-height: 1.55; }

        .ao-bottom-grid { display: grid; grid-template-columns: 1fr 340px; gap: 20px; }
        .ao-docs-card { background: #fff; border-radius: 20px; padding: 28px 30px; border: 1.5px solid #e2e8f8; box-shadow: 0 4px 16px rgba(26,46,110,0.05); }
        .ao-docs-header { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 20px; }
        .ao-docs-icon { font-size: 2rem; flex-shrink: 0; }
        .ao-docs-title { font-family: 'Baloo 2', cursive; font-weight: 800; color: var(--navy); font-size: 1.05rem; margin-bottom: 3px; }
        .ao-docs-sub { font-size: 0.8rem; color: #8892b0; font-weight: 600; }
        .ao-docs-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .ao-doc-item { display: flex; align-items: flex-start; gap: 10px; font-size: 0.87rem; color: #2d3a57; font-weight: 600; line-height: 1.5; }
        .ao-doc-check { width: 20px; height: 20px; background: #e8f5e9; color: #00897b; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: 900; flex-shrink: 0; margin-top: 1px; }

        .ao-right-col { display: flex; flex-direction: column; gap: 16px; }
        .ao-contact-card { background: #fff; border: 1.5px solid #e2e8f8; border-radius: 20px; padding: 24px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); }
        .ao-contact-title { font-family: 'Baloo 2', cursive; font-weight: 800; color: var(--navy); font-size: 1rem; margin-bottom: 14px; }
        .ao-contact-row { display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; border-bottom: 1px solid #f4f6ff; font-size: 0.85rem; }
        .ao-contact-row:last-child { border-bottom: none; }
        .ao-contact-label { font-size: 0.68rem; color: #a0aec0; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 2px; }
        .ao-contact-val { color: var(--navy); font-weight: 700; }
        .ao-clink { color: var(--royal); font-weight: 700; text-decoration: none; }
        .ao-clink:hover { text-decoration: underline; }
        .ao-cta-card { background: linear-gradient(135deg,#fff3f0,#fff8f0); border: 2px solid #ffd4c4; border-radius: 20px; padding: 24px; text-align: center; }
        .ao-cta-text { font-family: 'Baloo 2', cursive; font-weight: 700; color: var(--navy); font-size: 0.95rem; margin-bottom: 14px; }
        .ao-cta-btn-main { display: block; width: 100%; background: linear-gradient(135deg,#ff7043,#e53935); color: #fff; font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.95rem; padding: 13px; border-radius: 12px; border: none; cursor: pointer; text-align: center; margin-bottom: 10px; box-shadow: 0 5px 18px rgba(255,112,67,0.32); transition: transform 0.2s, filter 0.2s; }
        .ao-cta-btn-main:hover { transform: translateY(-2px); filter: brightness(1.06); }
        .ao-cta-btn-wa { display: flex; align-items: center; justify-content: center; gap: 8px; background: #25d366; color: #fff; font-weight: 700; font-size: 0.9rem; padding: 12px; border-radius: 12px; text-decoration: none; transition: filter 0.2s; }
        .ao-cta-btn-wa:hover { filter: brightness(1.08); }

        /* ══════════════════════
           FEES
        ══════════════════════ */
        .fs-strip { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; background: linear-gradient(135deg,#fff8e1,#fffde7); border: 2px solid #ffe082; border-radius: 14px; padding: 16px 22px; font-size: 0.87rem; font-weight: 600; color: #5a4000; }
        .fs-strip-icon { font-size: 1.4rem; flex-shrink: 0; }
        .fs-free-tag { background: #00897b; color: #fff; font-size: 0.75rem; font-weight: 800; padding: 5px 14px; border-radius: 100px; margin-left: auto; white-space: nowrap; }
        .fs-level-tabs { display: flex; flex-wrap: wrap; gap: 10px; }
        .fs-level-btn { padding: 10px 20px; border-radius: 100px; border: 2px solid; font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 0.84rem; cursor: pointer; background: #fff; transition: all 0.22s; }
        .fs-level-btn:hover { transform: translateY(-2px); }
        .fs-detail-card { background: #fff; border-radius: 18px; border: 1.5px solid #e2e8f8; border-top: 4px solid; overflow: hidden; box-shadow: 0 4px 18px rgba(35,71,197,0.07); }
        .fs-detail-header { display: flex; align-items: center; justify-content: space-between; padding: 20px 28px; }
        .fs-detail-level { font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 1.4rem; }
        .fs-detail-range { font-size: 0.82rem; color: #8892b0; font-weight: 600; margin-top: 3px; }
        .fs-admission-badge { background: #e8f5e9; color: #1b5e20; font-weight: 800; font-size: 0.82rem; padding: 8px 18px; border-radius: 100px; border: 1.5px solid #c8e6c9; }
        .fs-detail-body { padding: 0 28px 28px; }
        .fs-detail-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid #f0f2fa; }
        .fs-detail-row:last-of-type { border-bottom: none; }
        .fs-detail-key { font-weight: 700; font-size: 0.87rem; color: #5a6882; }
        .fs-detail-val { font-family: 'Baloo 2', cursive; font-weight: 800; font-size: 1rem; }
        .fs-detail-note { font-size: 0.8rem; color: #5a6882; font-style: italic; }
        .fs-detail-note-box { background: #f0f6ff; border-left: 3px solid var(--royal); border-radius: 0 8px 8px 0; padding: 12px 16px; font-size: 0.82rem; color: #3a4665; font-weight: 600; margin: 8px 0 20px; }
        .fs-detail-cta { display: flex; gap: 12px; }
        .fs-cta-call { flex: 1; text-align: center; padding: 12px; border-radius: 10px; color: #fff; font-weight: 800; font-size: 0.88rem; text-decoration: none; transition: filter 0.2s, transform 0.2s; }
        .fs-cta-call:hover { filter: brightness(1.1); transform: translateY(-2px); }
        .fs-cta-wa { flex: 1; text-align: center; padding: 12px; border-radius: 10px; background: #25d366; color: #fff; font-weight: 800; font-size: 0.88rem; text-decoration: none; transition: filter 0.2s, transform 0.2s; }
        .fs-cta-wa:hover { filter: brightness(1.08); transform: translateY(-2px); }
        .fs-includes { background: #fff; border-radius: 16px; border: 1.5px solid #e2e8f8; padding: 24px 28px; box-shadow: 0 2px 10px rgba(35,71,197,0.04); }
        .fs-includes-title { font-family: 'Baloo 2', cursive; font-weight: 800; color: var(--navy); font-size: 1rem; margin-bottom: 16px; }
        .fs-includes-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 10px; }
        .fs-include-item { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: #2d3a57; font-weight: 600; background: #f8faff; padding: 10px 14px; border-radius: 10px; border: 1px solid #e2e8f8; }
        .fs-include-dot { width: 7px; height: 7px; background: var(--royal); border-radius: 50%; flex-shrink: 0; }

        /* ══════════════════════
           APPLY FORM
        ══════════════════════ */
        .ap-form-card { background: #fff; border-radius: 24px; border: 1.5px solid #e2e8f8; padding: 36px 40px; box-shadow: 0 6px 28px rgba(26,46,110,0.08); }
        .ap-section-header { display: flex; align-items: center; gap: 12px; margin-bottom: 22px; }
        .ap-section-num { width: 32px; height: 32px; border-radius: 50%; color: #fff; font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 1rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .ap-section-title { font-family: 'Baloo 2', cursive; font-weight: 800; color: var(--navy); font-size: 1.05rem; }
        .ap-divider { height: 1px; background: #f0f2fa; margin: 24px 0; }
        .ap-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 18px; }
        .ap-grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 18px; margin-bottom: 18px; }
        .ap-col-span-2 { grid-column: span 2; }
        .ap-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 4px; }
        .ap-label { font-size: 0.82rem; font-weight: 800; color: var(--navy); }
        .ap-req { color: #e53935; }
        .ap-input { padding: 11px 14px; border-radius: 10px; border: 1.8px solid #e2e8f8; font-family: 'Nunito', sans-serif; font-size: 0.9rem; font-weight: 600; color: #1a2236; outline: none; transition: border-color 0.2s, box-shadow 0.2s; background: #fafcff; width: 100%; }
        .ap-input:focus { border-color: var(--royal); box-shadow: 0 0 0 3px rgba(35,71,197,0.1); background: #fff; }
        .ap-input.ap-error { border-color: #e53935; background: #fff5f5; }
        .ap-input::placeholder { color: #c0c8e0; }
        .ap-select { appearance: none; cursor: pointer; }
        .ap-textarea { resize: vertical; min-height: 80px; }
        .ap-err-msg { font-size: 0.75rem; color: #e53935; font-weight: 700; }
        .ap-radio-group { display: flex; flex-wrap: wrap; gap: 8px; }
        .ap-radio { display: flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 10px; border: 1.8px solid #e2e8f8; font-size: 0.87rem; font-weight: 700; color: #6b7a99; cursor: pointer; transition: all 0.18s; background: #fafcff; }
        .ap-radio input { display: none; }
        .ap-radio.checked { border-color: var(--royal); color: var(--royal); background: rgba(35,71,197,0.06); }
        .ap-radio:hover { border-color: var(--royal); color: var(--royal); }
        .ap-server-error { background: #fff5f5; border: 1.5px solid #ffcdd2; border-radius: 10px; padding: 12px 16px; font-size: 0.85rem; color: #c62828; font-weight: 600; margin-bottom: 8px; }
        .ap-submit-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; padding-top: 8px; }
        .ap-submit-note { font-size: 0.82rem; color: #a0aec0; font-weight: 600; flex: 1; }
        .ap-submit-btn { font-family: 'Baloo 2', cursive; font-weight: 800; font-size: 1rem; color: #fff; background: linear-gradient(135deg,#ff7043,#e53935); padding: 14px 36px; border-radius: 100px; border: none; cursor: pointer; box-shadow: 0 5px 18px rgba(255,112,67,0.38); transition: all 0.22s; white-space: nowrap; }
        .ap-submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(255,112,67,0.45); }
        .ap-submit-btn:disabled { opacity: 0.65; cursor: not-allowed; }
        .ap-success { background: #fff; border-radius: 24px; padding: 60px 40px; text-align: center; border: 1.5px solid #e2e8f8; box-shadow: 0 8px 32px rgba(26,46,110,0.08); }
        .ap-success-icon { font-size: 4rem; margin-bottom: 20px; display: block; animation: successBounce 0.6s ease; }
        @keyframes successBounce { 0%{transform:scale(0)} 60%{transform:scale(1.2)} 100%{transform:scale(1)} }
        .ap-success-title { font-family: 'Baloo 2', cursive; font-weight: 900; color: var(--navy); font-size: 1.8rem; margin-bottom: 14px; }
        .ap-success-text { color: #6b7a99; font-size: 0.97rem; line-height: 1.75; max-width: 500px; margin: 0 auto 28px; }
        .ap-success-text strong { color: var(--navy); }
        .ap-success-actions { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-bottom: 24px; }
        .ap-success-call { background: linear-gradient(135deg,var(--royal),#38b6ff); color: #fff; font-weight: 800; font-size: 0.9rem; padding: 12px 28px; border-radius: 100px; text-decoration: none; }
        .ap-success-reset { background: #f0f4ff; color: var(--royal); font-weight: 800; font-size: 0.9rem; padding: 12px 28px; border-radius: 100px; border: none; cursor: pointer; transition: background 0.2s; }
        .ap-success-reset:hover { background: #dde6ff; }
        .ap-success-detail { display: flex; gap: 24px; justify-content: center; font-size: 0.82rem; color: #8892b0; font-weight: 600; flex-wrap: wrap; }

        /* ══════════════════════
           FAQs
        ══════════════════════ */
        .faq-list { display: flex; flex-direction: column; gap: 10px; }
        .faq-item { background: #fff; border-radius: 14px; border: 1.5px solid #e2e8f8; overflow: hidden; box-shadow: 0 2px 10px rgba(35,71,197,0.04); transition: box-shadow 0.2s; }
        .faq-item.faq-open { border-color: rgba(35,71,197,0.2); box-shadow: 0 4px 18px rgba(35,71,197,0.09); }
        .faq-q-btn { display: flex; align-items: center; gap: 12px; width: 100%; padding: 18px 20px; background: none; border: none; cursor: pointer; text-align: left; }
        .faq-icon { font-size: 1.3rem; flex-shrink: 0; }
        .faq-q-text { flex: 1; font-size: 0.92rem; font-weight: 700; color: var(--navy); line-height: 1.4; }
        .faq-chevron { font-size: 0.7rem; color: #a0aec0; flex-shrink: 0; transition: transform 0.25s; }
        .faq-answer { max-height: 0; overflow: hidden; transition: max-height 0.35s cubic-bezier(0.22,1,0.36,1); }
        .faq-open .faq-answer { max-height: 200px; }
        .faq-answer p { padding: 0 20px 18px 52px; font-size: 0.88rem; color: #5a6882; line-height: 1.7; font-weight: 500; }
        .faq-help { background: linear-gradient(135deg,#f0f6ff,#e8f0ff); border: 1.5px solid rgba(35,71,197,0.14); border-radius: 20px; padding: 32px; text-align: center; }
        .faq-help-icon { font-size: 2.5rem; margin-bottom: 12px; }
        .faq-help-title { font-family: 'Baloo 2', cursive; font-weight: 900; color: var(--navy); font-size: 1.3rem; margin-bottom: 8px; }
        .faq-help-text { color: #6272a4; font-size: 0.9rem; margin-bottom: 20px; }
        .faq-help-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
        .faq-btn { padding: 10px 20px; border-radius: 100px; font-weight: 800; font-size: 0.84rem; text-decoration: none; transition: transform 0.2s, filter 0.2s; }
        .faq-btn:hover { transform: translateY(-2px); filter: brightness(1.08); }
        .faq-btn-call { background: var(--royal); color: #fff; }
        .faq-btn-wa   { background: #25d366; color: #fff; }
        .faq-btn-mail { background: #ff7043; color: #fff; }
        .faq-address  { font-size: 0.8rem; color: #8892b0; font-weight: 600; }

        /* ══ RESPONSIVE ══ */
        @media (max-width: 960px) {
          .ao-steps-grid { grid-template-columns: repeat(2,1fr); }
          .ao-bottom-grid { grid-template-columns: 1fr; }
          .ao-step-connector { display: none; }
        }
        @media (max-width: 700px) {
          .ad-content { padding: 36px 16px 60px; }
          .ad-snav-btn { padding: 14px 14px; font-size: 0.77rem; }
          .ao-banner { flex-direction: column; padding: 28px 22px; }
          .ao-steps-grid { grid-template-columns: 1fr; }
          .ao-step-connector { display: none; }
          .ap-form-card { padding: 24px 18px; }
          .ap-grid-2, .ap-grid-3 { grid-template-columns: 1fr; }
          .ap-col-span-2 { grid-column: span 1; }
          .fs-includes-grid { grid-template-columns: repeat(2,1fr); }
          .fs-detail-cta { flex-direction: column; }
        }
      `}</style>

      <section className="ad-section" id="admissions" ref={sectionRef}>

        {/* ── Section header ── */}
        <div className="ad-section-header">
          <div className="ad-sh-inner">
            <div className="ad-sh-eyebrow">📝 Admissions</div>
            <h1 className="ad-sh-title">Join the <span>NVB Family</span></h1>
            <p className="ad-sh-sub">Simple process, transparent fees, and a warm welcoming community. Open for all classes Nursery to Class XII.</p>
          </div>
        </div>

        {/* ── Sticky subnav ── */}
        <div className={`ad-subnav ${navStuck ? "stuck" : ""}`}>
          <div className="ad-subnav-inner">
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`ad-snav-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => switchTab(tab.id)}
              >
                <span>{tab.icon}</span> {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className={`ad-subnav-spacer ${navStuck ? "visible" : ""}`} />

        {/* ── Tab content ── */}
        <div className="ad-content" ref={contentRef}>
          {activeTab === "overview" && <AdmissionOverview show={tabShow} onApplyClick={() => switchTab("apply")} />}
          {activeTab === "fees"     && <FeeStructure      show={tabShow} />}
          {activeTab === "apply"    && <OnlineApply       show={tabShow} />}
          {activeTab === "faqs"     && <FAQs              show={tabShow} />}
        </div>

      </section>
    </>
  );
}