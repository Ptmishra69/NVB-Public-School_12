import { useState, useEffect, useRef } from "react";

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
  { step: "01", icon: "📞", title: "Enquire / Visit",       desc: "Call us, send a WhatsApp, or visit the school office. Our team is available Mon–Sat, 9 AM – 3 PM." },
  { step: "02", icon: "📋", title: "Collect Form",          desc: "Pick up the admission form from the school office or download and fill it online from this page." },
  { step: "03", icon: "📁", title: "Submit Documents",      desc: "Submit the completed form along with required documents and passport-size photographs." },
  { step: "04", icon: "✅", title: "Interaction & Confirm", desc: "A brief friendly interaction with the child; fee payment and official admission confirmation." },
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
  { level: "Pre-Primary",        range: "Nursery · LKG · UKG", color: "#ff7043", monthly: "Contact School", annual: "Contact School", admission: "FREE*", note: "*Free admission for new students" },
  { level: "Primary",            range: "Class 1 – 5",          color: "#ffa000", monthly: "Contact School", annual: "Contact School", admission: "FREE*", note: "Includes activity & library fee" },
  { level: "Middle School",      range: "Class 6 – 8",          color: "#2347c5", monthly: "Contact School", annual: "Contact School", admission: "FREE*", note: "Includes computer & lab fee" },
  { level: "Secondary",          range: "Class 9 – 10",         color: "#00897b", monthly: "Contact School", annual: "Contact School", admission: "FREE*", note: "Includes board preparation fee" },
  { level: "Senior Secondary",   range: "Class 11 – 12",        color: "#1a2e6e", monthly: "Contact School", annual: "Contact School", admission: "FREE*", note: "Varies by stream chosen" },
];

const FAQS = [
  {
    q: "What is the age criteria for Nursery admission?",
    a: "Children must be at least 3 years of age as of 31st March of the academic year to be eligible for Nursery admission. For LKG, the child must be 4 years old and for UKG, 5 years old.",
    icon: "👶",
  },
  {
    q: "Is admission free for new students?",
    a: "Yes! We are delighted to offer FREE admission for all new students enrolling in Session 2026–27. This is our commitment to making quality education accessible to every child in the community.",
    icon: "🎉",
  },
  {
    q: "What are the current discount offers on annual charges?",
    a: "We are offering special discounts on annual charges: 50% OFF until 25th February, 40% OFF until 10th March, 30% OFF until 20th March, and 20% OFF until 30th March 2026.",
    icon: "💸",
  },
  {
    q: "Is transport / school bus facility available?",
    a: "Yes, school transport is available covering major routes in and around Rohtak. Contact the school office for exact routes, timings and transport fee details.",
    icon: "🚌",
  },
  {
    q: "What is the medium of instruction?",
    a: "NVB Public School follows a bilingual medium of instruction — Hindi and English — ensuring strong communication and comprehension skills in both languages across all classes.",
    icon: "🗣️",
  },
  {
    q: "Are there scholarships or concessions available?",
    a: "Yes, merit-based scholarships and special concessions are available for academically exceptional students and economically weaker families. Please contact the school office to learn more.",
    icon: "🏅",
  },
  {
    q: "What board does NVB Public School follow?",
    a: "NVB Public School follows the CBSE / State Board curriculum, providing students with a nationally recognised education framework that opens doors across India and beyond.",
    icon: "📋",
  },
  {
    q: "How can I track my child's academic progress?",
    a: "Through regular Parent–Teacher Meetings (PTMs), monthly progress reports, unit test results, and our open-door communication policy — parents are always kept in the loop.",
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
  return (
    <div className="ad-tab-panel">

      {/* ── Offer banner ── */}
      <div className={`ao-offer-banner fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ao-banner-left">
          <div className="ao-banner-eyebrow">🎉 Special Offer · Session 2026–27</div>
          <h3 className="ao-banner-title">Admission is <span className="ao-free-badge">FREE</span> for New Students</h3>
          <p className="ao-banner-sub">Plus special discounts on annual charges — limited time only!</p>
        </div>
        <div className="ao-offer-pills">
          {ADMISSION_OFFERS.map((o) => (
            <div
              key={o.deadline}
              className={`ao-offer-pill ${o.expired ? "expired" : ""}`}
              style={{ "--oc": o.color }}
            >
              <div className="ao-pill-pct">{o.off} OFF</div>
              <div className="ao-pill-line">Till {o.deadline}</div>
              {o.expired && <div className="ao-pill-expired-tag">Expired</div>}
            </div>
          ))}
        </div>
        <div className="ao-banner-deco ao-deco1" />
        <div className="ao-banner-deco ao-deco2" />
      </div>

      {/* ── Steps ── */}
      <div className={`ao-steps-label fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        <span className="ad-label-dot" style={{ background: "#2347c5" }} />
        How to Apply — 4 Simple Steps
      </div>

      <div className="ao-steps-grid">
        {ADMISSION_STEPS.map((s, i) => (
          <div
            key={s.step}
            className={`ao-step-card fade-up ${show ? "vis" : ""}`}
            style={{ "--d": `${0.15 + i * 0.1}s` }}
          >
            <div className="ao-step-connector" />
            <div className="ao-step-num">{s.step}</div>
            <div className="ao-step-icon">{s.icon}</div>
            <h4 className="ao-step-title">{s.title}</h4>
            <p className="ao-step-desc">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* ── Two column: docs + contact ── */}
      <div className="ao-bottom-grid">
        {/* Documents */}
        <div className={`ao-docs-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.58s" }}>
          <div className="ao-docs-header">
            <span className="ao-docs-icon">📁</span>
            <div>
              <div className="ao-docs-title">Documents Required</div>
              <div className="ao-docs-sub">Please carry originals + photocopies</div>
            </div>
          </div>
          <ul className="ao-docs-list">
            {DOCUMENTS.map((d, i) => (
              <li key={i} className="ao-doc-item">
                <span className="ao-doc-check">✓</span>
                {d}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + CTA */}
        <div className="ao-right-col">
          <div className={`ao-contact-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.65s" }}>
            <div className="ao-contact-title">📞 Get in Touch</div>
            <div className="ao-contact-row">
              <span>📱</span>
              <div>
                <div className="ao-contact-label">Phone</div>
                <a href="tel:8199903200" className="ao-contact-val">8199903200</a>
                <span className="ao-contact-sep"> / </span>
                <a href="tel:9416228207" className="ao-contact-val">9416228207</a>
              </div>
            </div>
            <div className="ao-contact-row">
              <span>✉️</span>
              <div>
                <div className="ao-contact-label">Email</div>
                <a href="mailto:nvbpublicschool@gmail.com" className="ao-contact-val">nvbpublicschool@gmail.com</a>
              </div>
            </div>
            <div className="ao-contact-row">
              <span>📍</span>
              <div>
                <div className="ao-contact-label">Address</div>
                <div className="ao-contact-val">VPO Dhamar, Rohtak, Haryana</div>
              </div>
            </div>
            <div className="ao-contact-row">
              <span>🕐</span>
              <div>
                <div className="ao-contact-label">Office Hours</div>
                <div className="ao-contact-val">Mon – Sat · 9:00 AM – 3:00 PM</div>
              </div>
            </div>
          </div>

          <div className={`ao-cta-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.75s" }}>
            <div className="ao-cta-text">Ready to secure your child's future?</div>
            <a href="#apply-tab" className="ao-cta-btn-main"
              onClick={e => { e.preventDefault(); document.querySelector('[data-tab="apply"]')?.click(); }}>
              Apply Online Now →
            </a>
            <a href="https://wa.me/918199903200" className="ao-cta-btn-wa" target="_blank" rel="noreferrer">
              <span>💬</span> WhatsApp Us
            </a>
          </div>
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
        <h3 className="ad-page-heading">
          Transparent & <span style={{ color: "#2347c5" }}>Affordable</span> Fee Structure
        </h3>
        <p className="ad-page-sub">
          We believe quality education should be within reach of every family.
          Our fees are competitive, transparent, and come with special discounts
          for early admission. Contact the school office for exact fee amounts.
        </p>
      </div>

      {/* ── Discount reminder ── */}
      <div className={`fs-discount-strip fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.1s" }}>
        <div className="fs-disc-icon">💰</div>
        <div className="fs-disc-text">
          <strong>Early Bird Discounts Active!</strong> Up to 40% OFF on annual charges — offer ends 10th March 2026.
        </div>
        <div className="fs-free-tag">🎉 Admission FREE</div>
      </div>

      {/* ── Level selector ── */}
      <div className={`fs-level-tabs fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.18s" }}>
        {FEE_STRUCTURE.map((f, i) => (
          <button
            key={f.level}
            className={`fs-level-btn ${activeFee === i ? "active" : ""}`}
            style={activeFee === i ? { background: f.color, borderColor: f.color } : {}}
            onClick={() => setActiveFee(i)}
          >
            {f.level}
            <span className="fs-level-range">{f.range}</span>
          </button>
        ))}
      </div>

      {/* ── Fee detail card ── */}
      {FEE_STRUCTURE.map((f, i) => activeFee === i && (
        <div className="fs-detail-wrap" key={i}>
          <div className="fs-detail-card">

            {/* Header */}
            <div className="fs-detail-header" style={{ background: `linear-gradient(135deg,${f.color}dd,${f.color})` }}>
              <div>
                <div className="fs-detail-level">{f.level}</div>
                <div className="fs-detail-range">{f.range}</div>
              </div>
              <div className="fs-detail-free">
                <div className="fs-free-badge-big">🎓 Admission FREE</div>
                <div className="fs-free-note">for new students</div>
              </div>
            </div>

            {/* Fee rows */}
            <div className="fs-fee-rows">
              <div className="fs-fee-row">
                <div className="fs-fee-row-left">
                  <div className="fs-fee-icon">📅</div>
                  <div>
                    <div className="fs-fee-type">Monthly Fee</div>
                    <div className="fs-fee-note-sm">Payable every month</div>
                  </div>
                </div>
                <div className="fs-fee-amount" style={{ color: f.color }}>{f.monthly}</div>
              </div>
              <div className="fs-fee-row">
                <div className="fs-fee-row-left">
                  <div className="fs-fee-icon">📆</div>
                  <div>
                    <div className="fs-fee-type">Annual Charges</div>
                    <div className="fs-fee-note-sm">Discounts available — see offers above</div>
                  </div>
                </div>
                <div className="fs-fee-amount" style={{ color: f.color }}>{f.annual}</div>
              </div>
              <div className="fs-fee-row fs-fee-row-free">
                <div className="fs-fee-row-left">
                  <div className="fs-fee-icon">🎉</div>
                  <div>
                    <div className="fs-fee-type">Admission Fee</div>
                    <div className="fs-fee-note-sm">One-time at enrollment</div>
                  </div>
                </div>
                <div className="fs-fee-amount-free">{f.admission}</div>
              </div>
            </div>

            {/* Note */}
            <div className="fs-detail-note">
              <span>ℹ️</span> {f.note}. Contact the school office for exact amounts and instalment options.
            </div>

            {/* CTA */}
            <div className="fs-detail-cta">
              <a href="tel:8199903200" className="fs-cta-call" style={{ background: f.color }}>
                📞 Call for Fee Details
              </a>
              <a href="https://wa.me/918199903200" className="fs-cta-wa" target="_blank" rel="noreferrer">
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* ── What's included ── */}
      <div className={`fs-includes fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.5s" }}>
        <div className="fs-includes-title">✅ What's Included in Fees</div>
        <div className="fs-includes-grid">
          {["Tuition & Academic Sessions", "Library Access", "Computer Lab Usage",
            "Science Lab Practicals", "Sports Facilities", "Cultural Event Participation",
            "Monthly Progress Reports", "PTM & Counselling Sessions"].map((item) => (
            <div key={item} className="fs-include-item">
              <span className="fs-include-dot" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   TAB 3 — ONLINE ENQUIRY / APPLY
───────────────────────────────────────── */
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
  const [errors, setErrors]       = useState({});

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

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="ad-tab-panel">
      <div className="ap-success">
        <div className="ap-success-icon">🎉</div>
        <h3 className="ap-success-title">Enquiry Submitted Successfully!</h3>
        <p className="ap-success-text">
          Thank you for your interest in NVB Public School. Our admission team
          will contact you within <strong>24 hours</strong> to guide you through the next steps.
        </p>
        <div className="ap-success-actions">
          <a href="tel:8199903200" className="ap-success-btn-primary">📞 Call Us Now</a>
          <button className="ap-success-btn-secondary" onClick={() => { setSubmitted(false); setForm({ studentName:"",dob:"",gender:"",applyingFor:"",stream:"",parentName:"",relation:"Father",phone:"",altPhone:"",email:"",address:"",message:"",transport:"no",source:"" }); }}>
            Submit Another Enquiry
          </button>
        </div>
        <div className="ap-success-detail">
          <span>📍 VPO Dhamar, Rohtak, Haryana</span>
          <span>🕐 Office: Mon–Sat, 9 AM – 3 PM</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="ad-tab-panel">
      <div className={`fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ad-sub-label">
          <span className="ad-label-dot" style={{ background: "#ff7043" }} />
          Session 2026 – 2027
        </div>
        <h3 className="ad-page-heading">
          Online Enquiry / <span style={{ color: "#2347c5" }}>Apply Form</span>
        </h3>
        <p className="ad-page-sub">
          Fill in the details below and our team will reach out to you within 24 hours.
          Fields marked <span style={{ color: "#e53935" }}>*</span> are required.
        </p>
      </div>

      <div className={`ap-form-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.12s" }}>

        {/* ── Section A: Student ── */}
        <div className="ap-section-header">
          <div className="ap-section-num" style={{ background: "#2347c5" }}>A</div>
          <div className="ap-section-title">Student Information</div>
        </div>
        <div className="ap-grid-3">
          <div className="ap-field ap-col-span-2">
            <label className="ap-label">Student's Full Name <span className="ap-req">*</span></label>
            <input className={`ap-input ${errors.studentName ? "ap-error" : ""}`}
              placeholder="Enter student's full name"
              value={form.studentName}
              onChange={e => { update("studentName", e.target.value); setErrors(p => ({ ...p, studentName: "" })); }} />
            {errors.studentName && <span className="ap-err-msg">{errors.studentName}</span>}
          </div>
          <div className="ap-field">
            <label className="ap-label">Date of Birth <span className="ap-req">*</span></label>
            <input type="date" className={`ap-input ${errors.dob ? "ap-error" : ""}`}
              value={form.dob}
              onChange={e => { update("dob", e.target.value); setErrors(p => ({ ...p, dob: "" })); }} />
            {errors.dob && <span className="ap-err-msg">{errors.dob}</span>}
          </div>
        </div>

        <div className="ap-grid-2">
          <div className="ap-field">
            <label className="ap-label">Gender <span className="ap-req">*</span></label>
            <div className="ap-radio-group">
              {["Male", "Female", "Other"].map(g => (
                <label key={g} className={`ap-radio ${form.gender === g ? "checked" : ""}`}>
                  <input type="radio" name="gender" value={g}
                    checked={form.gender === g}
                    onChange={() => { update("gender", g); setErrors(p => ({ ...p, gender: "" })); }} />
                  {g}
                </label>
              ))}
            </div>
            {errors.gender && <span className="ap-err-msg">{errors.gender}</span>}
          </div>
          <div className="ap-field">
            <label className="ap-label">Applying for Class <span className="ap-req">*</span></label>
            <select className={`ap-input ap-select ${errors.applyingFor ? "ap-error" : ""}`}
              value={form.applyingFor}
              onChange={e => { update("applyingFor", e.target.value); setErrors(p => ({ ...p, applyingFor: "" })); }}>
              <option value="">— Select Class —</option>
              {["Nursery","LKG","UKG","Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10","Class 11","Class 12"].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {errors.applyingFor && <span className="ap-err-msg">{errors.applyingFor}</span>}
          </div>
        </div>

        {(form.applyingFor === "Class 11" || form.applyingFor === "Class 12") && (
          <div className="ap-grid-2">
            <div className="ap-field">
              <label className="ap-label">Preferred Stream</label>
              <div className="ap-radio-group">
                {["Science", "Commerce", "Arts / Humanities"].map(s => (
                  <label key={s} className={`ap-radio ${form.stream === s ? "checked" : ""}`}>
                    <input type="radio" name="stream" value={s}
                      checked={form.stream === s}
                      onChange={() => update("stream", s)} />
                    {s}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="ap-divider" />

        {/* ── Section B: Parent ── */}
        <div className="ap-section-header">
          <div className="ap-section-num" style={{ background: "#ff7043" }}>B</div>
          <div className="ap-section-title">Parent / Guardian Details</div>
        </div>
        <div className="ap-grid-3">
          <div className="ap-field ap-col-span-2">
            <label className="ap-label">Parent / Guardian Name <span className="ap-req">*</span></label>
            <input className={`ap-input ${errors.parentName ? "ap-error" : ""}`}
              placeholder="Enter parent's full name"
              value={form.parentName}
              onChange={e => { update("parentName", e.target.value); setErrors(p => ({ ...p, parentName: "" })); }} />
            {errors.parentName && <span className="ap-err-msg">{errors.parentName}</span>}
          </div>
          <div className="ap-field">
            <label className="ap-label">Relation</label>
            <select className="ap-input ap-select" value={form.relation}
              onChange={e => update("relation", e.target.value)}>
              {["Father","Mother","Guardian","Other"].map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
        </div>

        <div className="ap-grid-3">
          <div className="ap-field">
            <label className="ap-label">Phone Number <span className="ap-req">*</span></label>
            <input className={`ap-input ${errors.phone ? "ap-error" : ""}`}
              placeholder="10-digit mobile number"
              maxLength={10}
              value={form.phone}
              onChange={e => { update("phone", e.target.value.replace(/\D/g,"")); setErrors(p => ({ ...p, phone: "" })); }} />
            {errors.phone && <span className="ap-err-msg">{errors.phone}</span>}
          </div>
          <div className="ap-field">
            <label className="ap-label">Alternate Phone</label>
            <input className="ap-input" placeholder="Optional"
              maxLength={10}
              value={form.altPhone}
              onChange={e => update("altPhone", e.target.value.replace(/\D/g,""))} />
          </div>
          <div className="ap-field">
            <label className="ap-label">Email Address</label>
            <input type="email" className="ap-input" placeholder="Optional"
              value={form.email}
              onChange={e => update("email", e.target.value)} />
          </div>
        </div>

        <div className="ap-field">
          <label className="ap-label">Residential Address</label>
          <input className="ap-input" placeholder="Village / Colony, City, Pin Code"
            value={form.address}
            onChange={e => update("address", e.target.value)} />
        </div>

        <div className="ap-divider" />

        {/* ── Section C: Additional ── */}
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
                  <input type="radio" name="transport" value={v}
                    checked={form.transport === v}
                    onChange={() => update("transport", v)} />
                  {l}
                </label>
              ))}
            </div>
          </div>
          <div className="ap-field">
            <label className="ap-label">How did you hear about us?</label>
            <select className="ap-input ap-select" value={form.source}
              onChange={e => update("source", e.target.value)}>
              <option value="">— Select —</option>
              {["Word of Mouth / Friends","Social Media","Banner / Hoarding","Website","Newspaper","Other"].map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="ap-field">
          <label className="ap-label">Message / Special Requirements</label>
          <textarea className="ap-input ap-textarea"
            placeholder="Any questions, special requirements, or additional information..."
            rows={3}
            value={form.message}
            onChange={e => update("message", e.target.value)} />
        </div>

        {/* ── Submit ── */}
        <div className="ap-submit-row">
          <div className="ap-submit-note">
            🔒 Your information is private and will only be used for admission purposes.
          </div>
          <button className="ap-submit-btn" onClick={handleSubmit}>
            Submit Enquiry →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   TAB 4 — FAQs
───────────────────────────────────────── */
function FAQs({ show }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="ad-tab-panel">
      <div className={`fade-up ${show ? "vis" : ""}`} style={{ "--d": "0s" }}>
        <div className="ad-sub-label">
          <span className="ad-label-dot" style={{ background: "#9c27b0" }} />
          Common Questions Answered
        </div>
        <h3 className="ad-page-heading">
          Frequently Asked <span style={{ color: "#2347c5" }}>Questions</span>
        </h3>
        <p className="ad-page-sub">
          Can't find your answer here? Call us directly at{" "}
          <a href="tel:8199903200" style={{ color: "#2347c5", fontWeight: 700 }}>8199903200</a>{" "}
          or send a WhatsApp message — we're happy to help!
        </p>
      </div>

      <div className="faq-grid">
        {/* Left column */}
        <div className="faq-list">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`faq-item fade-up ${show ? "vis" : ""} ${open === i ? "faq-open" : ""}`}
              style={{ "--d": `${0.1 + i * 0.05}s` }}
            >
              <button className="faq-q-btn" onClick={() => setOpen(open === i ? -1 : i)}>
                <div className="faq-q-left">
                  <span className="faq-q-icon">{faq.icon}</span>
                  <span className="faq-q-text">{faq.q}</span>
                </div>
                <div className={`faq-chevron ${open === i ? "rotate" : ""}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </div>
              </button>
              {open === i && (
                <div className="faq-answer">
                  <div className="faq-answer-bar" />
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right: sticky help card */}
        <div className={`faq-help-card fade-up ${show ? "vis" : ""}`} style={{ "--d": "0.2s" }}>
          <div className="faq-help-icon">🤝</div>
          <h4 className="faq-help-title">Still Have Questions?</h4>
          <p className="faq-help-text">
            Our admission counsellors are available Monday to Saturday,
            9 AM to 3 PM to answer any questions you may have.
          </p>
          <div className="faq-help-actions">
            <a href="tel:8199903200" className="faq-help-btn faq-btn-call">📞 8199903200</a>
            <a href="tel:9416228207" className="faq-help-btn faq-btn-call">📞 9416228207</a>
            <a href="https://wa.me/918199903200" className="faq-help-btn faq-btn-wa" target="_blank" rel="noreferrer">💬 WhatsApp</a>
            <a href="mailto:nvbpublicschool@gmail.com" className="faq-help-btn faq-btn-mail">✉️ Email Us</a>
          </div>
          <div className="faq-help-divider" />
          <div className="faq-help-address">
            <span>📍</span>
            <span>VPO Dhamar, Rohtak, Haryana<br/>Mon – Sat · 9 AM – 3 PM</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
const TABS = [
  { id: "overview", label: "Admission Overview",      icon: "🏫" },
  { id: "fees",     label: "Fee Structure",            icon: "💰" },
  { id: "apply",    label: "Online Enquiry / Apply",   icon: "📝" },
  { id: "faqs",     label: "FAQs",                    icon: "❓" },
];

export default function Admissions() {
  const [activeTab, setActiveTab]   = useState("overview");
  const [tabShow, setTabShow]       = useState(false);
  const [sectionRef, sectionInView] = useInView(0.06);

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
        .ad-section {
          background: #f8faff;
          padding: 90px 0 110px;
          font-family: 'Nunito', sans-serif;
          position: relative; overflow: hidden;
        }
        .ad-bg {
          position: absolute; inset: 0; pointer-events: none;
          background:
            radial-gradient(ellipse at 5% 10%, rgba(255,112,67,0.05) 0%, transparent 45%),
            radial-gradient(ellipse at 95% 90%, rgba(35,71,197,0.05) 0%, transparent 45%),
            linear-gradient(rgba(35,71,197,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(35,71,197,0.02) 1px, transparent 1px);
          background-size: 100% 100%, 100% 100%, 52px 52px, 52px 52px;
        }

        .ad-inner { max-width: 1180px; margin: 0 auto; padding: 0 32px; position: relative; z-index: 1; }

        /* animations */
        .fade-up {
          opacity: 0; transform: translateY(24px);
          transition: opacity 0.6s ease var(--d,0s), transform 0.6s ease var(--d,0s);
        }
        .fade-up.vis { opacity: 1; transform: translateY(0); }

        /* ── header ── */
        .ad-header { text-align: center; margin-bottom: 52px; }
        .ad-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(255,112,67,0.1); border: 1px solid rgba(255,112,67,0.25);
          color: #ff7043; font-size: 0.77rem; font-weight: 800;
          letter-spacing: 2.5px; text-transform: uppercase;
          padding: 6px 18px; border-radius: 100px; margin-bottom: 20px;
        }
        .ad-eyebrow-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #ff7043; animation: adDotBlink 1.6s ease-in-out infinite;
        }
        @keyframes adDotBlink { 0%,100%{opacity:1}50%{opacity:0.2} }
        .ad-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(2rem,4vw,3rem); color: #1a2e6e; line-height: 1.1; margin-bottom: 14px;
        }
        .ad-title span { color: #ff7043; }
        .ad-subtitle { color: #6b7a99; font-size: 1rem; max-width: 540px; margin: 0 auto; line-height: 1.7; }

        /* ── tab bar ── */
        .ad-tab-bar {
          display: flex; justify-content: center; gap: 0;
          margin-bottom: 48px; flex-wrap: wrap;
          max-width: 780px; margin-left: auto; margin-right: auto;
          background: white; border-radius: 16px;
          padding: 6px; box-shadow: 0 4px 20px rgba(26,46,110,0.08);
          border: 1px solid #e2e8f8;
        }
        .ad-tab-btn {
          flex: 1; min-width: 140px;
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          padding: 12px 16px; border-radius: 12px;
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.84rem;
          cursor: pointer; border: none; background: transparent;
          color: #6b7a99; transition: all 0.22s ease;
        }
        .ad-tab-btn:hover { color: #1a2e6e; background: #f4f6ff; }
        .ad-tab-btn.active {
          background: linear-gradient(135deg, #1a2e6e, #2347c5);
          color: white; box-shadow: 0 4px 16px rgba(26,46,110,0.25);
        }
        .ad-tab-icon { font-size: 1.3rem; }
        .ad-tab-label { white-space: nowrap; }

        .ad-tab-panel { animation: adPanelIn 0.38s ease forwards; }
        @keyframes adPanelIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }

        /* shared labels */
        .ad-sub-label {
          display: flex; align-items: center; gap: 9px;
          font-weight: 800; font-size: 0.78rem; letter-spacing: 2.5px;
          text-transform: uppercase; color: #1a2e6e; margin-bottom: 16px;
        }
        .ad-label-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
        .ad-page-heading {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(1.6rem,3vw,2.3rem); color: #1a2e6e;
          line-height: 1.15; margin-bottom: 12px; margin-top: 8px;
        }
        .ad-page-sub { color: #6b7a99; font-size: 0.97rem; line-height: 1.75; max-width: 620px; margin-bottom: 32px; }

        /* ══════════════════════
           OVERVIEW
        ══════════════════════ */
        .ao-offer-banner {
          background: linear-gradient(135deg,#1a2e6e 0%,#2347c5 100%);
          border-radius: 24px; padding: 36px 40px;
          display: flex; align-items: center; gap: 40px;
          flex-wrap: wrap; margin-bottom: 48px; position: relative; overflow: hidden;
        }
        .ao-banner-left { flex: 1; min-width: 220px; position: relative; z-index: 1; }
        .ao-banner-eyebrow {
          font-size: 0.78rem; font-weight: 700; color: #ffc107;
          letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 10px;
        }
        .ao-banner-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          font-size: clamp(1.3rem,2.5vw,1.8rem); color: white;
          line-height: 1.2; margin-bottom: 8px;
        }
        .ao-free-badge {
          background: linear-gradient(90deg,#ffc107,#ff7043);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .ao-banner-sub { color: rgba(255,255,255,0.7); font-size: 0.9rem; }
        .ao-offer-pills {
          display: flex; gap: 12px; flex-wrap: wrap; position: relative; z-index: 1;
        }
        .ao-offer-pill {
          background: rgba(255,255,255,0.1); border: 1.5px solid rgba(255,255,255,0.25);
          border-radius: 14px; padding: 14px 18px; text-align: center;
          min-width: 100px; position: relative; transition: all 0.2s;
        }
        .ao-offer-pill:not(.expired):hover {
          background: rgba(255,255,255,0.18); transform: translateY(-3px);
        }
        .ao-pill-pct {
          font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 1.3rem;
          color: var(--oc); line-height: 1;
          filter: brightness(1.8) saturate(0.8);
        }
        .ao-offer-pill:not(.expired) .ao-pill-pct { color: white; }
        .ao-pill-line { font-size: 0.74rem; color: rgba(255,255,255,0.6); font-weight: 600; margin-top: 4px; }
        .ao-offer-pill.expired { opacity: 0.45; }
        .ao-pill-expired-tag {
          position: absolute; top: -8px; left: 50%; transform: translateX(-50%);
          background: #e53935; color: white; font-size: 0.62rem; font-weight: 800;
          padding: 2px 8px; border-radius: 100px; white-space: nowrap; letter-spacing: 0.5px;
        }
        .ao-banner-deco {
          position: absolute; border-radius: 50%;
          background: rgba(255,255,255,0.04); pointer-events: none;
        }
        .ao-deco1 { width: 300px; height: 300px; top: -100px; right: -60px; }
        .ao-deco2 { width: 180px; height: 180px; bottom: -60px; left: 40%; }

        /* Steps */
        .ao-steps-label { margin-bottom: 20px; }
        .ao-steps-grid {
          display: grid; grid-template-columns: repeat(4,1fr); gap: 0;
          margin-bottom: 44px; position: relative;
        }
        @media(max-width:860px){ .ao-steps-grid{grid-template-columns:repeat(2,1fr);gap:16px;} }
        @media(max-width:520px){ .ao-steps-grid{grid-template-columns:1fr;} }

        .ao-step-card {
          background: white; border: 1.5px solid #e2e8f8;
          border-radius: 18px; padding: 28px 22px;
          position: relative; transition: all 0.25s;
          margin: 0 -1px;
        }
        .ao-step-card:first-child { border-radius: 18px 0 0 18px; }
        .ao-step-card:last-child  { border-radius: 0 18px 18px 0; }
        @media(max-width:860px){ .ao-step-card{ border-radius:18px!important; margin:0; } }
        .ao-step-card:hover {
          z-index: 2; transform: translateY(-6px);
          box-shadow: 0 12px 32px rgba(35,71,197,0.12); border-color: #2347c5;
        }
        .ao-step-connector {
          display: none;
          position: absolute; right: -20px; top: 50%; transform: translateY(-50%);
          width: 20px; height: 2px; background: #e2e8f8; z-index: 3;
        }
        .ao-step-num {
          font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 2.2rem;
          color: #e8ecf8; line-height: 1; margin-bottom: 8px;
        }
        .ao-step-icon { font-size: 1.8rem; margin-bottom: 12px; display: block; }
        .ao-step-title {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          color: #1a2e6e; font-size: 1rem; margin-bottom: 8px;
        }
        .ao-step-desc { font-size: 0.84rem; color: #6b7a99; line-height: 1.65; }

        /* Bottom grid */
        .ao-bottom-grid {
          display: grid; grid-template-columns: 1fr 340px; gap: 24px;
        }
        @media(max-width:900px){ .ao-bottom-grid{grid-template-columns:1fr;} }

        .ao-docs-card {
          background: white; border: 1.5px solid #e2e8f8;
          border-radius: 20px; padding: 28px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.05);
        }
        .ao-docs-header { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 20px; }
        .ao-docs-icon { font-size: 2rem; flex-shrink: 0; }
        .ao-docs-title {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          color: #1a2e6e; font-size: 1.05rem; margin-bottom: 3px;
        }
        .ao-docs-sub { font-size: 0.8rem; color: #6b7a99; font-weight: 600; }
        .ao-docs-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .ao-doc-item {
          display: flex; align-items: flex-start; gap: 10px;
          font-size: 0.87rem; color: #2d3a57; font-weight: 600; line-height: 1.5;
        }
        .ao-doc-check {
          width: 20px; height: 20px; background: #e8f5e9;
          color: #00897b; border-radius: 50%; display: flex;
          align-items: center; justify-content: center;
          font-size: 0.75rem; font-weight: 900; flex-shrink: 0; margin-top: 1px;
        }

        .ao-right-col { display: flex; flex-direction: column; gap: 16px; }
        .ao-contact-card {
          background: white; border: 1.5px solid #e2e8f8;
          border-radius: 20px; padding: 24px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.05);
        }
        .ao-contact-title {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          color: #1a2e6e; font-size: 1rem; margin-bottom: 16px;
        }
        .ao-contact-row {
          display: flex; align-items: flex-start; gap: 12px;
          padding: 10px 0; border-bottom: 1px solid #f4f6ff; font-size: 0.85rem;
        }
        .ao-contact-row:last-child { border-bottom: none; }
        .ao-contact-label { font-size: 0.72rem; color: #a0aec0; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 2px; }
        .ao-contact-val { color: #1a2e6e; font-weight: 700; text-decoration: none; transition: color 0.2s; }
        .ao-contact-val:hover { color: #2347c5; }
        .ao-contact-sep { color: #ccc; }

        .ao-cta-card {
          background: linear-gradient(135deg,#fff3f0,#fff8f0);
          border: 2px solid #ffd4c4; border-radius: 20px;
          padding: 24px; text-align: center;
        }
        .ao-cta-text {
          font-family: 'Baloo 2', cursive; font-weight: 700;
          color: #1a2e6e; font-size: 0.95rem; margin-bottom: 14px;
        }
        .ao-cta-btn-main {
          display: block; width: 100%;
          background: linear-gradient(135deg,#ff7043,#e53935);
          color: white; font-family: 'Baloo 2', cursive; font-weight: 700;
          font-size: 0.95rem; padding: 13px; border-radius: 12px;
          text-decoration: none; text-align: center; margin-bottom: 10px;
          box-shadow: 0 4px 14px rgba(255,112,67,0.35); transition: all 0.22s;
        }
        .ao-cta-btn-main:hover { transform: translateY(-2px); box-shadow: 0 7px 20px rgba(255,112,67,0.4); }
        .ao-cta-btn-wa {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          width: 100%; background: #25d366; color: white;
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.9rem;
          padding: 11px; border-radius: 12px; text-decoration: none; transition: all 0.22s;
        }
        .ao-cta-btn-wa:hover { background: #20b858; transform: translateY(-2px); }

        /* ══════════════════════
           FEE STRUCTURE
        ══════════════════════ */
        .fs-discount-strip {
          display: flex; align-items: center; gap: 16px;
          background: linear-gradient(90deg,#fff8e1,#fffbf0);
          border: 1.5px solid #ffc107; border-radius: 14px;
          padding: 14px 22px; margin-bottom: 28px; flex-wrap: wrap;
        }
        .fs-disc-icon { font-size: 1.5rem; }
        .fs-disc-text { flex: 1; font-size: 0.9rem; color: #5d4037; font-weight: 600; }
        .fs-disc-text strong { color: #e65100; }
        .fs-free-tag {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          background: #e8f5e9; color: #2e7d32; font-size: 0.85rem;
          padding: 6px 16px; border-radius: 100px; border: 1.5px solid #a5d6a7;
          white-space: nowrap;
        }

        .fs-level-tabs {
          display: flex; gap: 10px; margin-bottom: 28px; flex-wrap: wrap;
        }
        .fs-level-btn {
          display: flex; flex-direction: column; align-items: flex-start;
          gap: 2px; padding: 12px 20px; border-radius: 14px; flex: 1; min-width: 120px;
          background: white; border: 2px solid #e2e8f8; cursor: pointer;
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.88rem;
          color: #1a2e6e; transition: all 0.22s;
        }
        .fs-level-btn:hover { border-color: #2347c5; transform: translateY(-2px); }
        .fs-level-btn.active { color: white; box-shadow: 0 5px 18px rgba(0,0,0,0.2); }
        .fs-level-range { font-size: 0.72rem; opacity: 0.75; }

        .fs-detail-wrap { animation: adPanelIn 0.3s ease; margin-bottom: 32px; }
        .fs-detail-card {
          border-radius: 22px; overflow: hidden;
          box-shadow: 0 8px 32px rgba(26,46,110,0.1); border: 1px solid #e2e8f8;
        }
        .fs-detail-header {
          padding: 28px 36px; display: flex; align-items: center;
          justify-content: space-between; flex-wrap: wrap; gap: 16px; color: white;
        }
        .fs-detail-level {
          font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 1.5rem; color: white;
        }
        .fs-detail-range { color: rgba(255,255,255,0.75); font-size: 0.87rem; font-weight: 600; margin-top: 2px; }
        .fs-free-badge-big {
          font-family: 'Baloo 2', cursive; font-weight: 800; font-size: 1rem;
          background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.35);
          color: white; padding: 8px 18px; border-radius: 100px;
        }
        .fs-free-note { font-size: 0.75rem; color: rgba(255,255,255,0.7); font-weight: 600; text-align: center; margin-top: 4px; }

        .fs-fee-rows { background: white; padding: 8px 0; }
        .fs-fee-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 36px; border-bottom: 1px solid #f4f6ff;
          transition: background 0.15s;
        }
        .fs-fee-row:hover { background: #fafcff; }
        .fs-fee-row-free { background: #f0faf6; }
        .fs-fee-row-left { display: flex; align-items: flex-start; gap: 14px; }
        .fs-fee-icon { font-size: 1.4rem; flex-shrink: 0; }
        .fs-fee-type { font-family: 'Baloo 2', cursive; font-weight: 800; color: #1a2e6e; font-size: 0.95rem; }
        .fs-fee-note-sm { font-size: 0.76rem; color: #a0aec0; font-weight: 600; margin-top: 2px; }
        .fs-fee-amount {
          font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 1.1rem; white-space: nowrap;
        }
        .fs-fee-amount-free {
          font-family: 'Baloo 2', cursive; font-weight: 900; font-size: 1.1rem;
          color: #00897b; white-space: nowrap;
        }
        .fs-detail-note {
          background: #f8faff; padding: 14px 36px;
          font-size: 0.83rem; color: #6b7a99; font-weight: 600; display: flex; gap: 8px;
        }
        .fs-detail-cta {
          background: white; padding: 20px 36px;
          display: flex; gap: 12px; flex-wrap: wrap;
          border-top: 1px solid #f0f2fa;
        }
        .fs-cta-call, .fs-cta-wa {
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.88rem;
          color: white; padding: 11px 22px; border-radius: 100px;
          text-decoration: none; transition: all 0.22s; display: inline-flex; align-items: center; gap: 6px;
        }
        .fs-cta-call { box-shadow: 0 4px 14px rgba(0,0,0,0.18); }
        .fs-cta-call:hover, .fs-cta-wa:hover { transform: translateY(-2px); }
        .fs-cta-wa { background: #25d366; }

        .fs-includes {
          background: #f4f6ff; border-radius: 20px; padding: 28px 32px;
          border: 1.5px solid #e2e8f8;
        }
        .fs-includes-title {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          color: #1a2e6e; font-size: 1rem; margin-bottom: 18px;
        }
        .fs-includes-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 10px; }
        @media(max-width:860px){ .fs-includes-grid{grid-template-columns:repeat(2,1fr);} }
        @media(max-width:480px){ .fs-includes-grid{grid-template-columns:1fr;} }
        .fs-include-item {
          display: flex; align-items: center; gap: 8px;
          font-size: 0.84rem; color: #2d3a57; font-weight: 600;
          background: white; padding: 10px 14px; border-radius: 10px;
          border: 1px solid #e2e8f8;
        }
        .fs-include-dot { width: 7px; height: 7px; background: #2347c5; border-radius: 50%; flex-shrink: 0; }

        /* ══════════════════════
           APPLY FORM
        ══════════════════════ */
        .ap-form-card {
          background: white; border-radius: 24px;
          border: 1.5px solid #e2e8f8;
          padding: 36px 40px;
          box-shadow: 0 6px 28px rgba(26,46,110,0.08);
        }
        @media(max-width:600px){ .ap-form-card{padding:24px 20px;} }

        .ap-section-header {
          display: flex; align-items: center; gap: 12px; margin-bottom: 22px;
        }
        .ap-section-num {
          width: 32px; height: 32px; border-radius: 50%;
          color: white; font-family: 'Baloo 2', cursive;
          font-weight: 900; font-size: 1rem;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .ap-section-title {
          font-family: 'Baloo 2', cursive; font-weight: 800;
          color: #1a2e6e; font-size: 1.05rem;
        }
        .ap-divider { height: 1px; background: #f0f2fa; margin: 28px 0; }

        .ap-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 18px; }
        .ap-grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 18px; margin-bottom: 18px; }
        .ap-col-span-2 { grid-column: span 2; }
        @media(max-width:700px){
          .ap-grid-2,.ap-grid-3{ grid-template-columns:1fr; }
          .ap-col-span-2{ grid-column:span 1; }
        }

        .ap-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 4px; }
        .ap-label { font-size: 0.82rem; font-weight: 800; color: #1a2e6e; letter-spacing: 0.3px; }
        .ap-req { color: #e53935; }
        .ap-input {
          padding: 11px 14px; border-radius: 10px; border: 1.8px solid #e2e8f8;
          font-family: 'Nunito', sans-serif; font-size: 0.9rem; font-weight: 600;
          color: #1a2236; outline: none; transition: border-color 0.2s, box-shadow 0.2s;
          background: #fafcff; width: 100%;
        }
        .ap-input:focus { border-color: #2347c5; box-shadow: 0 0 0 3px rgba(35,71,197,0.1); background: white; }
        .ap-input.ap-error { border-color: #e53935; background: #fff5f5; }
        .ap-input::placeholder { color: #c0c8e0; }
        .ap-select { appearance: none; cursor: pointer; }
        .ap-textarea { resize: vertical; min-height: 80px; }
        .ap-err-msg { font-size: 0.75rem; color: #e53935; font-weight: 700; }

        .ap-radio-group { display: flex; flex-wrap: wrap; gap: 8px; }
        .ap-radio {
          display: flex; align-items: center; gap: 6px;
          padding: 8px 14px; border-radius: 10px; border: 1.8px solid #e2e8f8;
          font-size: 0.87rem; font-weight: 700; color: #6b7a99;
          cursor: pointer; transition: all 0.18s; background: #fafcff;
        }
        .ap-radio input { display: none; }
        .ap-radio.checked {
          border-color: #2347c5; color: #2347c5;
          background: rgba(35,71,197,0.06);
        }
        .ap-radio:hover { border-color: #2347c5; color: #2347c5; }

        .ap-submit-row {
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 16px; padding-top: 8px;
        }
        .ap-submit-note { font-size: 0.82rem; color: #a0aec0; font-weight: 600; flex: 1; }
        .ap-submit-btn {
          font-family: 'Baloo 2', cursive; font-weight: 800; font-size: 1rem;
          color: white; background: linear-gradient(135deg,#ff7043,#e53935);
          padding: 14px 36px; border-radius: 100px; border: none; cursor: pointer;
          box-shadow: 0 5px 18px rgba(255,112,67,0.38); transition: all 0.22s;
          white-space: nowrap;
        }
        .ap-submit-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(255,112,67,0.45); }

        /* Success */
        .ap-success {
          background: white; border-radius: 24px; padding: 60px 40px;
          text-align: center; border: 1.5px solid #e2e8f8;
          box-shadow: 0 8px 32px rgba(26,46,110,0.08);
        }
        .ap-success-icon { font-size: 4rem; margin-bottom: 20px; display: block; animation: successBounce 0.6s ease; }
        @keyframes successBounce { 0%{transform:scale(0)} 60%{transform:scale(1.2)} 100%{transform:scale(1)} }
        .ap-success-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          color: #1a2e6e; font-size: 1.8rem; margin-bottom: 14px;
        }
        .ap-success-text { color: #6b7a99; font-size: 0.97rem; line-height: 1.75; max-width: 500px; margin: 0 auto 28px; }
        .ap-success-text strong { color: #1a2e6e; }
        .ap-success-actions { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-bottom: 24px; }
        .ap-success-btn-primary {
          font-family: 'Baloo 2', cursive; font-weight: 700; color: white;
          background: linear-gradient(135deg,#2347c5,#1a2e6e);
          padding: 12px 28px; border-radius: 100px; text-decoration: none;
          box-shadow: 0 4px 14px rgba(35,71,197,0.3); transition: all 0.22s;
        }
        .ap-success-btn-primary:hover { transform: translateY(-2px); }
        .ap-success-btn-secondary {
          font-family: 'Baloo 2', cursive; font-weight: 700; color: #6b7a99;
          background: #f4f6ff; border: none; cursor: pointer;
          padding: 12px 24px; border-radius: 100px; font-size: 0.9rem; transition: all 0.2s;
        }
        .ap-success-btn-secondary:hover { color: #1a2e6e; background: #e8ecf8; }
        .ap-success-detail {
          display: flex; justify-content: center; gap: 24px; flex-wrap: wrap;
          font-size: 0.84rem; color: #a0aec0; font-weight: 600;
        }

        /* ══════════════════════
           FAQs
        ══════════════════════ */
        .faq-grid {
          display: grid; grid-template-columns: 1fr 300px; gap: 28px; align-items: start;
        }
        @media(max-width:900px){ .faq-grid{grid-template-columns:1fr;} }

        .faq-list { display: flex; flex-direction: column; gap: 12px; }
        .faq-item {
          background: white; border: 1.8px solid #e2e8f8;
          border-radius: 16px; overflow: hidden; transition: all 0.22s;
        }
        .faq-item.faq-open { border-color: #2347c5; box-shadow: 0 4px 20px rgba(35,71,197,0.1); }
        .faq-q-btn {
          width: 100%; display: flex; align-items: center; justify-content: space-between;
          gap: 16px; padding: 18px 22px; background: none; border: none;
          cursor: pointer; text-align: left; transition: background 0.18s;
        }
        .faq-q-btn:hover { background: #fafcff; }
        .faq-item.faq-open .faq-q-btn { background: #f0f4ff; }
        .faq-q-left { display: flex; align-items: flex-start; gap: 12px; }
        .faq-q-icon { font-size: 1.3rem; flex-shrink: 0; margin-top: 1px; }
        .faq-q-text {
          font-family: 'Baloo 2', cursive; font-weight: 700;
          color: #1a2e6e; font-size: 0.94rem; line-height: 1.4;
        }
        .faq-chevron {
          flex-shrink: 0; color: #a0aec0; transition: transform 0.25s;
        }
        .faq-chevron.rotate { transform: rotate(180deg); color: #2347c5; }
        .faq-answer {
          padding: 0 22px 20px 22px; display: flex; gap: 12px;
          animation: faqOpen 0.28s ease;
        }
        @keyframes faqOpen { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
        .faq-answer-bar {
          width: 3px; border-radius: 4px; background: linear-gradient(180deg,#2347c5,#38b6ff);
          flex-shrink: 0; min-height: 40px;
        }
        .faq-answer p { font-size: 0.89rem; color: #3a4460; line-height: 1.75; }

        /* Help card */
        .faq-help-card {
          background: linear-gradient(135deg,#1a2e6e,#2347c5);
          border-radius: 22px; padding: 30px 26px;
          position: sticky; top: 100px;
          box-shadow: 0 10px 36px rgba(26,46,110,0.22);
        }
        .faq-help-icon { font-size: 2.5rem; margin-bottom: 14px; display: block; }
        .faq-help-title {
          font-family: 'Baloo 2', cursive; font-weight: 900;
          color: white; font-size: 1.15rem; margin-bottom: 10px;
        }
        .faq-help-text { font-size: 0.86rem; color: rgba(255,255,255,0.75); line-height: 1.65; margin-bottom: 20px; }
        .faq-help-actions { display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px; }
        .faq-help-btn {
          display: flex; align-items: center; justify-content: center;
          gap: 8px; padding: 11px 16px; border-radius: 100px;
          font-family: 'Baloo 2', cursive; font-weight: 700; font-size: 0.87rem;
          text-decoration: none; transition: all 0.2s;
        }
        .faq-btn-call { background: rgba(255,255,255,0.15); color: white; border: 1px solid rgba(255,255,255,0.25); }
        .faq-btn-call:hover { background: rgba(255,255,255,0.25); }
        .faq-btn-wa  { background: #25d366; color: white; }
        .faq-btn-wa:hover { background: #20b858; }
        .faq-btn-mail { background: rgba(255,193,7,0.2); color: #ffc107; border: 1px solid rgba(255,193,7,0.3); }
        .faq-btn-mail:hover { background: rgba(255,193,7,0.3); }
        .faq-help-divider { height: 1px; background: rgba(255,255,255,0.12); margin-bottom: 16px; }
        .faq-help-address {
          display: flex; align-items: flex-start; gap: 10px;
          font-size: 0.82rem; color: rgba(255,255,255,0.6); font-weight: 600; line-height: 1.55;
        }

        @media(max-width:520px){
          .ad-inner{ padding:0 16px; }
          .ao-offer-banner{ padding:24px 20px; }
          .ap-form-card{ padding:20px 16px; }
          .fs-fee-row{ padding:14px 20px; }
          .fs-detail-header{ padding:22px 20px; }
          .fs-detail-note,.fs-detail-cta{ padding:14px 20px; }
        }
      `}</style>

      <section className="ad-section" id="admissions" ref={sectionRef}>
        <div className="ad-bg" />
        <div className="ad-inner">

          {/* ── Header ── */}
          <div className={`ad-header fade-up ${sectionInView ? "vis" : ""}`} style={{ "--d": "0s" }}>
            <div className="ad-eyebrow">
              <span className="ad-eyebrow-dot" /> Admissions Open · 2026–2027
            </div>
            <h2 className="ad-title">
              Join the NVB Family —<br />
              <span>Secure Your Child's Future</span>
            </h2>
            <p className="ad-subtitle">
              Simple process, transparent fees, and a welcoming community.
              Admissions are open for all classes from Nursery to Class 12.
            </p>
          </div>

          {/* ── Tab bar ── */}
          <div className={`ad-tab-bar fade-up ${sectionInView ? "vis" : ""}`} style={{ "--d": "0.12s" }}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                data-tab={tab.id}
                className={`ad-tab-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="ad-tab-icon">{tab.icon}</span>
                <span className="ad-tab-label">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* ── Content ── */}
          {activeTab === "overview"  && <AdmissionOverview show={tabShow} />}
          {activeTab === "fees"      && <FeeStructure      show={tabShow} />}
          {activeTab === "apply"     && <OnlineApply       show={tabShow} />}
          {activeTab === "faqs"      && <FAQs              show={tabShow} />}

        </div>
      </section>
    </>
  );
}
