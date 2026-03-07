import { useState, useEffect, useRef } from "react";

function useInView(t = 0.08) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: t });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return [ref, v];
}

const CONTACT_CARDS = [
  { icon:"📞", label:"Phone",         color:"#2347c5", lines:["8199903200","9416228207"],   href:"tel:8199903200" },
  { icon:"✉️", label:"Email",         color:"#e91e63", lines:["nvbpublicschool@gmail.com"], href:"mailto:nvbpublicschool@gmail.com" },
  { icon:"📍", label:"Address",       color:"#ff7043", lines:["VPO Dhamar, Rohtak","Haryana, India"],              href:"https://maps.google.com/?q=VPO+Dhamar+Rohtak+Haryana" },
  { icon:"🕐", label:"Office Hours",  color:"#00897b", lines:["Mon – Sat: 9 AM – 3 PM","Sunday: Closed"],         href:null },
  { icon:"🌐", label:"Website",       color:"#7b1fa2", lines:["www.nvbpublicschool.com"],   href:"https://www.nvbpublicschool.com" },
  { icon:"💬", label:"WhatsApp",      color:"#25d366", lines:["Chat with us directly","Quick response guaranteed"], href:"https://wa.me/918199903200" },
];

const FAQS = [
  { q:"What are the admission requirements?", a:"Students need their previous year's report card, birth certificate, Aadhar card, and passport-size photographs. Admission forms are available at the school office." },
  { q:"What are the school timings?",         a:"School runs from 8:00 AM to 2:30 PM, Monday through Saturday. The office is open from 9:00 AM to 3:00 PM." },
  { q:"Is school transport available?",       a:"Yes, the school provides bus service covering major areas of Rohtak district. Contact the office for current bus routes and stops." },
  { q:"Which board does the school follow?",  a:"NVB Public School is affiliated with CBSE (Central Board of Secondary Education). Affiliation Number: 532259." },
];

export default function Contact() {
  const [ref, inView] = useInView(0.06);
  const [form, setForm]     = useState({ name:"", phone:"", email:"", child:"", message:"" });
  const [errors, setErrors] = useState({});
  const [sent, setSent]       = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError]     = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const update = (k, v) => setForm(p => ({ ...p, [k]:v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())             e.name    = "Name is required";
    if (!/^\d{10}$/.test(form.phone))  e.phone   = "Enter a valid 10-digit number";
    if (!form.message.trim())          e.message = "Please write your message";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSending(true);
    setError("");
    try {
      const res = await fetch("https://formspree.io/f/xwvndzkw", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          "Name":          form.name,
          "Phone":         form.phone,
          "Email":         form.email,
          "Child's Class": form.child,
          "Message":       form.message,
        }),
      });
      if (res.ok) {
        setSent(true);
        setForm({ name:"", phone:"", email:"", child:"", message:"" });
      } else {
        const data = await res.json();
        setError(data?.errors?.[0]?.message || "Submission failed. Please try again or call us directly.");
        setSending(false);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
      setSending(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800&display=swap');

        .ct-section { background:#f7f9ff; min-height:100vh; font-family:'Nunito',sans-serif; padding:60px 0 100px; position:relative; }
        .ct-section::before { content:''; position:absolute; inset:0; pointer-events:none; background-image:radial-gradient(rgba(35,71,197,0.05) 1.5px,transparent 1.5px); background-size:30px 30px; }
        .ct-inner { max-width:1100px; margin:0 auto; padding:0 32px; position:relative; z-index:1; }

        .fade-up { opacity:0; transform:translateY(20px); transition:opacity .5s ease var(--d,0s),transform .5s ease var(--d,0s); }
        .fade-up.vis { opacity:1; transform:none; }

        /* Header */
        .ct-eyebrow { display:inline-flex; align-items:center; gap:8px; background:rgba(35,71,197,0.08); border:1px solid rgba(35,71,197,0.18); color:#2347c5; font-size:0.72rem; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; padding:6px 18px; border-radius:100px; margin-bottom:16px; }
        .ct-eyebrow-dot { width:6px; height:6px; border-radius:50%; background:#2347c5; }
        .ct-h1 { font-family:'Baloo 2',cursive; font-weight:900; font-size:clamp(2rem,4vw,3rem); color:#1a2236; line-height:1.1; margin-bottom:10px; }
        .ct-h1 span { color:#2347c5; }
        .ct-sub { color:#6b7a99; font-size:0.95rem; line-height:1.7; max-width:560px; margin-bottom:44px; }

        /* Contact cards */
        .ct-cards-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-bottom:52px; }
        .ct-card { background:#fff; border-radius:16px; padding:20px 18px; border:1px solid rgba(35,71,197,0.08); box-shadow:0 3px 14px rgba(35,71,197,0.05); display:flex; align-items:flex-start; gap:14px; transition:transform .22s,box-shadow .22s; text-decoration:none; }
        .ct-card:hover { transform:translateY(-4px); box-shadow:0 10px 28px rgba(35,71,197,0.1); }
        .ct-card-icon { font-size:1.8rem; width:48px; height:48px; border-radius:12px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .ct-card-label { font-size:0.68rem; font-weight:800; letter-spacing:.08em; text-transform:uppercase; margin-bottom:4px; }
        .ct-card-line  { font-size:0.84rem; font-weight:700; color:#1a2236; line-height:1.4; }

        /* Main layout: form + map */
        .ct-main { display:grid; grid-template-columns:1fr 1fr; gap:32px; margin-bottom:52px; }

        /* Form */
        .ct-form-card { background:#fff; border-radius:20px; padding:32px; border:1px solid rgba(35,71,197,0.09); box-shadow:0 6px 24px rgba(35,71,197,0.07); }
        .ct-form-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.3rem; color:#1a2236; margin-bottom:6px; }
        .ct-form-sub   { font-size:0.82rem; color:#8892b0; margin-bottom:24px; }
        .ct-field { margin-bottom:16px; }
        .ct-label { display:block; font-size:0.78rem; font-weight:800; color:#4a5568; margin-bottom:6px; letter-spacing:.02em; }
        .ct-input { width:100%; padding:11px 14px; border:1.5px solid #e2e8f0; border-radius:10px; font-family:'Nunito',sans-serif; font-size:0.88rem; font-weight:600; color:#1a2236; outline:none; transition:border-color .2s,box-shadow .2s; background:#fafbff; box-sizing:border-box; }
        .ct-input:focus { border-color:#2347c5; box-shadow:0 0 0 3px rgba(35,71,197,0.1); }
        .ct-input.err { border-color:#e53935; }
        .ct-err { color:#e53935; font-size:0.74rem; font-weight:700; margin-top:4px; display:block; }
        .ct-textarea { resize:vertical; min-height:100px; }
        .ct-grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
        .ct-submit { width:100%; padding:13px; background:linear-gradient(135deg,#2347c5,#1a2e6e); color:#fff; font-family:'Baloo 2',cursive; font-weight:800; font-size:0.95rem; border:none; border-radius:12px; cursor:pointer; margin-top:8px; transition:transform .2s,box-shadow .2s; }
        .ct-submit:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 22px rgba(35,71,197,0.35); }
        .ct-submit:disabled { opacity:.7; cursor:not-allowed; }
        .ct-success { text-align:center; padding:48px 24px; }
        .ct-success-icon { font-size:3.5rem; margin-bottom:16px; }
        .ct-success-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.5rem; color:#1a2236; margin-bottom:8px; }
        .ct-success-text { color:#6b7a99; font-size:0.9rem; line-height:1.65; }

        /* Map + info */
        .ct-right { display:flex; flex-direction:column; gap:16px; }
        .ct-map-frame { border-radius:16px; overflow:hidden; border:1px solid rgba(35,71,197,0.1); box-shadow:0 4px 18px rgba(35,71,197,0.07); flex:1; min-height:300px; }
        .ct-map-frame iframe { width:100%; height:100%; min-height:300px; border:none; display:block; }
        .ct-directions-card { background:linear-gradient(135deg,#1a2e6e,#2347c5); border-radius:16px; padding:22px; color:#fff; }
        .ct-dir-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:1rem; margin-bottom:14px; }
        .ct-dir-row { display:flex; align-items:flex-start; gap:10px; margin-bottom:10px; font-size:0.83rem; line-height:1.5; opacity:.9; }
        .ct-dir-icon { flex-shrink:0; font-size:1rem; margin-top:1px; }
        .ct-dir-link { display:inline-block; margin-top:14px; background:#ffc107; color:#1a2236; font-weight:800; font-size:0.82rem; padding:9px 20px; border-radius:100px; text-decoration:none; transition:transform .2s; }
        .ct-dir-link:hover { transform:translateY(-2px); }

        /* WhatsApp button */
        .ct-wa-btn { display:flex; align-items:center; justify-content:center; gap:10px; background:#25d366; color:#fff; font-family:'Baloo 2',cursive; font-weight:800; font-size:0.95rem; padding:14px; border-radius:14px; text-decoration:none; margin-bottom:52px; transition:transform .2s,box-shadow .2s; }
        .ct-wa-btn:hover { transform:translateY(-3px); box-shadow:0 10px 28px rgba(37,211,102,0.35); }

        /* FAQ section */
        .ct-faq-title { font-family:'Baloo 2',cursive; font-weight:900; font-size:1.5rem; color:#1a2236; margin-bottom:24px; }
        .ct-faq-title span { color:#2347c5; }
        .ct-faq-list { display:flex; flex-direction:column; gap:10px; }
        .ct-faq-item { background:#fff; border-radius:14px; border:1px solid rgba(35,71,197,0.09); overflow:hidden; box-shadow:0 2px 10px rgba(35,71,197,0.04); }
        .ct-faq-q { display:flex; align-items:center; justify-content:space-between; padding:16px 20px; cursor:pointer; background:none; border:none; width:100%; text-align:left; font-family:'Nunito',sans-serif; font-weight:800; font-size:0.9rem; color:#1a2236; transition:background .15s; }
        .ct-faq-q:hover { background:rgba(35,71,197,0.03); }
        .ct-faq-icon { font-size:1rem; transition:transform .22s; flex-shrink:0; }
        .ct-faq-item.open .ct-faq-icon { transform:rotate(180deg); }
        .ct-faq-a { padding:0 20px; max-height:0; overflow:hidden; transition:max-height .28s ease,padding .28s ease; }
        .ct-faq-item.open .ct-faq-a { max-height:200px; padding-bottom:16px; }
        .ct-faq-a p { font-size:0.85rem; color:#4a5568; line-height:1.7; }

        @media(max-width:900px) { .ct-main{grid-template-columns:1fr;} .ct-cards-grid{grid-template-columns:repeat(2,1fr);} }
        @media(max-width:560px) { .ct-inner{padding:0 18px;} .ct-cards-grid{grid-template-columns:1fr;} .ct-grid-2{grid-template-columns:1fr;} }
      `}</style>

      <section className="ct-section" id="contact">
        <div className="ct-inner" ref={ref}>

          {/* Header */}
          <div className={`ct-eyebrow fade-up ${inView ? "vis" : ""}`} style={{ "--d":"0s" }}>
            <span className="ct-eyebrow-dot" /> Get in Touch
          </div>
          <h1 className={`ct-h1 fade-up ${inView ? "vis" : ""}`} style={{ "--d":"0.08s" }}>
            We're Here to <span>Help You</span>
          </h1>
          <p className={`ct-sub fade-up ${inView ? "vis" : ""}`} style={{ "--d":"0.14s" }}>
            Have a question about admissions, fees or school life? Reach out through any channel below — we respond within one working day.
          </p>

          {/* Contact cards */}
          <div className="ct-cards-grid">
            {CONTACT_CARDS.map((c, i) => (
              c.href
                ? <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                    className={`ct-card fade-up ${inView ? "vis" : ""}`} style={{ "--d": `${i * 0.06}s` }}>
                    <div className="ct-card-icon" style={{ background: c.color + "15" }}>{c.icon}</div>
                    <div>
                      <div className="ct-card-label" style={{ color: c.color }}>{c.label}</div>
                      {c.lines.map(l => <div key={l} className="ct-card-line">{l}</div>)}
                    </div>
                  </a>
                : <div key={c.label} className={`ct-card fade-up ${inView ? "vis" : ""}`} style={{ "--d": `${i * 0.06}s` }}>
                    <div className="ct-card-icon" style={{ background: c.color + "15" }}>{c.icon}</div>
                    <div>
                      <div className="ct-card-label" style={{ color: c.color }}>{c.label}</div>
                      {c.lines.map(l => <div key={l} className="ct-card-line">{l}</div>)}
                    </div>
                  </div>
            ))}
          </div>

          {/* Main grid: form + map */}
          <div className={`ct-main fade-up ${inView ? "vis" : ""}`} style={{ "--d":"0.2s" }}>

            {/* Contact form */}
            <div className="ct-form-card">
              {sent ? (
                <div className="ct-success">
                  <div className="ct-success-icon">🎉</div>
                  <div className="ct-success-title">Message Received!</div>
                  <p className="ct-success-text">Thank you for reaching out. Our team will get back to you within one working day.<br/>You can also call us directly at <strong>8199903200</strong>.</p>
                </div>
              ) : (
                <>
                  <div className="ct-form-title">Send Us a Message</div>
                  <div className="ct-form-sub">Fill in your details and we'll get back to you shortly.</div>

                  <div className="ct-grid-2">
                    <div className="ct-field">
                      <label className="ct-label">Your Name *</label>
                      <input className={`ct-input ${errors.name ? "err" : ""}`} placeholder="Full name" value={form.name} onChange={e => { update("name", e.target.value); setErrors(p => ({...p, name:""})); }} />
                      {errors.name && <span className="ct-err">{errors.name}</span>}
                    </div>
                    <div className="ct-field">
                      <label className="ct-label">Phone Number *</label>
                      <input className={`ct-input ${errors.phone ? "err" : ""}`} placeholder="10-digit mobile" maxLength={10} value={form.phone} onChange={e => { update("phone", e.target.value.replace(/\D/g,"")); setErrors(p => ({...p, phone:""})); }} />
                      {errors.phone && <span className="ct-err">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="ct-grid-2">
                    <div className="ct-field">
                      <label className="ct-label">Email Address</label>
                      <input type="email" className="ct-input" placeholder="Optional" value={form.email} onChange={e => update("email", e.target.value)} />
                    </div>
                    <div className="ct-field">
                      <label className="ct-label">Child's Name / Class</label>
                      <input className="ct-input" placeholder="e.g. Aryan, Class 5" value={form.child} onChange={e => update("child", e.target.value)} />
                    </div>
                  </div>

                  <div className="ct-field">
                    <label className="ct-label">Your Message *</label>
                    <textarea className={`ct-input ct-textarea ${errors.message ? "err" : ""}`} placeholder="Your question, enquiry or feedback..." value={form.message} onChange={e => { update("message", e.target.value); setErrors(p => ({...p, message:""})); }} />
                    {errors.message && <span className="ct-err">{errors.message}</span>}
                  </div>

                  {error && (
                    <div style={{ background:"#fce4ec", border:"1.5px solid #ef9a9a", borderRadius:10, padding:"11px 15px", color:"#c62828", fontSize:".83rem", fontWeight:600 }}>
                      ⚠️ {error}
                    </div>
                  )}
                  <button className="ct-submit" onClick={handleSubmit} disabled={sending}>
                    {sending ? "Sending…" : "Send Message →"}
                  </button>
                </>
              )}
            </div>

            {/* Map + directions */}
            <div className="ct-right">
              <div className="ct-map-frame">
                <iframe
                  title="NVB School Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3495.0!2d76.6!3d28.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQ4JzAwLjAiTiA3NsKwMzYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="ct-directions-card">
                <div className="ct-dir-title">📍 Find Us</div>
                <div className="ct-dir-row"><span className="ct-dir-icon">🏫</span><span>NVB Public School, VPO Dhamar, Rohtak, Haryana</span></div>
                <div className="ct-dir-row"><span className="ct-dir-icon">🚌</span><span>From Rohtak Bus Stand: ~15 min by auto / cab to Dhamar</span></div>
                <div className="ct-dir-row"><span className="ct-dir-icon">🚗</span><span>School bus routes available — ask the office for your area</span></div>
                <a href="https://maps.google.com/?q=VPO+Dhamar+Rohtak+Haryana" target="_blank" rel="noreferrer" className="ct-dir-link">
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <a href="https://wa.me/918199903200" target="_blank" rel="noreferrer"
            className={`ct-wa-btn fade-up ${inView ? "vis" : ""}`} style={{ "--d":"0.3s" }}>
            💬 Chat with us on WhatsApp — Quick &amp; Easy
          </a>

          {/* FAQs */}
          <h2 className={`ct-faq-title fade-up ${inView ? "vis" : ""}`} style={{ "--d":"0.34s" }}>
            Frequently Asked <span>Questions</span>
          </h2>
          <div className={`ct-faq-list fade-up ${inView ? "vis" : ""}`} style={{ "--d":"0.38s" }}>
            {FAQS.map((f, i) => (
              <div key={i} className={`ct-faq-item ${openFaq === i ? "open" : ""}`}>
                <button className="ct-faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {f.q}
                  <span className="ct-faq-icon">▼</span>
                </button>
                <div className="ct-faq-a"><p>{f.a}</p></div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}