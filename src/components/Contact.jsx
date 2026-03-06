import { useState, useEffect, useRef } from "react";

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

/* ─── Main Contact Component ─── */
export default function Contact() {
  const [sectionRef, sectionInView] = useInView(0.1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFormStatus("⏳ Sending your message...");

    try {
      // Option 1: Using Formspree (sign up at formspree.io)
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          Name: formData.name,
          Email: formData.email,
          Phone: formData.phone,
          Subject: formData.subject,
          Message: formData.message
        })
      });

      if (response.ok) {
        setFormStatus("✅ Message sent successfully! We'll reply within 24 hours.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: ""
        });
        setTimeout(() => setFormStatus(""), 4000);
      } else {
        setFormStatus("❌ Failed to send message. Please try again or contact us directly.");
      }
    } catch (error) {
      setFormStatus("❌ Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800&display=swap');

        /* ════ ROOT ════ */
        .ct-section {
          background: linear-gradient(135deg, #f7f9ff 0%, #f0f4ff 100%);
          font-family: 'Nunito', sans-serif;
          padding: 100px 0 120px;
          position: relative;
          overflow: hidden;
        }

        .ct-section::before {
          content: '';
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image: radial-gradient(rgba(35,71,197,0.05) 1.5px, transparent 1.5px);
          background-size: 30px 30px;
        }

        .ct-section::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 200px;
          background: linear-gradient(180deg, transparent, rgba(35,71,197,0.03));
          pointer-events: none;
        }

        .ct-inner {
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 36px;
          position: relative;
          z-index: 1;
        }

        /* ════ HEADER ════ */
        .ct-header {
          text-align: center;
          margin-bottom: 80px;
          animation: slideInDown 0.6s ease-out;
        }

        @keyframes slideInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .ct-eyebrow {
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

        .ct-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: clamp(2rem, 5vw, 3.2rem);
          color: #1a2e6e;
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .ct-title span {
          background: linear-gradient(135deg, #2347c5, #1565c0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .ct-subtitle {
          color: #6272a4;
          font-size: 0.95rem;
          max-width: 620px;
          margin: 0 auto;
          line-height: 1.7;
          font-weight: 500;
        }

        /* ════ CONTENT GRID ════ */
        .ct-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-bottom: 80px;
          animation: fadeIn 0.7s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* ════ LEFT SIDE - CONTACT INFO ════ */
        .ct-info-section {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .ct-info-card {
          background: #fff;
          border-radius: 16px;
          padding: 28px;
          box-shadow: 0 2px 12px rgba(35,71,197,0.08);
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: slideInLeft 0.6s ease-out 0.1s both;
          border-left: 5px solid;
        }

        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .ct-info-card:hover {
          box-shadow: 0 12px 32px rgba(35,71,197,0.15);
          transform: translateY(-6px);
        }

        .ct-info-card.phone {
          border-left-color: #e53935;
        }

        .ct-info-card.email {
          border-left-color: #1565c0;
        }

        .ct-info-card.address {
          border-left-color: #43a047;
        }

        .ct-info-card.hours {
          border-left-color: #f57c00;
        }

        .ct-info-icon {
          font-size: 2rem;
          margin-bottom: 12px;
          display: inline-block;
        }

        .ct-info-label {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 0.75rem;
          color: #8892b0;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 8px;
          display: block;
        }

        .ct-info-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.15rem;
          color: #1a2e6e;
          margin-bottom: 8px;
        }

        .ct-info-content {
          color: #6272a4;
          font-size: 0.9rem;
          line-height: 1.7;
        }

        .ct-info-link {
          color: #2347c5;
          text-decoration: none;
          font-weight: 700;
          transition: all 0.2s;
          display: inline-block;
        }

        .ct-info-link:hover {
          color: #1a2e6e;
          transform: translateX(3px);
        }

        .ct-info-multi {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        /* ════ RIGHT SIDE - FORM ════ */
        .ct-form-section {
          animation: slideInRight 0.6s ease-out 0.15s both;
        }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .ct-form-card {
          background: #fff;
          border-radius: 16px;
          padding: 40px;
          box-shadow: 0 4px 20px rgba(35,71,197,0.08);
        }

        .ct-form-header {
          margin-bottom: 28px;
        }

        .ct-form-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.25rem;
          color: #1a2e6e;
          margin-bottom: 8px;
        }

        .ct-form-subtitle {
          color: #6272a4;
          font-size: 0.85rem;
          line-height: 1.6;
        }

        /* ════ FORM INPUTS ════ */
        .ct-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 16px;
        }

        .ct-form-full {
          grid-column: 1 / -1;
        }

        .ct-form-group {
          display: flex;
          flex-direction: column;
          margin-bottom: 20px;
        }

        .ct-form-label {
          display: block;
          font-weight: 800;
          font-size: 0.75rem;
          color: #1a2e6e;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 8px;
        }

        .ct-form-input,
        .ct-form-textarea {
          width: 100%;
          padding: 12px 16px;
          border: 1.5px solid #dbe4ff;
          border-radius: 10px;
          font-family: 'Nunito', sans-serif;
          font-size: 0.9rem;
          color: #1a2236;
          background: #f8faff;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          outline: none;
        }

        .ct-form-input::placeholder,
        .ct-form-textarea::placeholder {
          color: #aab6cc;
        }

        .ct-form-input:focus,
        .ct-form-textarea:focus {
          border-color: #2347c5;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(35,71,197,0.1);
        }

        .ct-form-textarea {
          resize: vertical;
          min-height: 120px;
          font-family: 'Nunito', sans-serif;
        }

        .ct-form-status {
          margin-bottom: 16px;
          padding: 14px 16px;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 600;
          text-align: center;
          animation: slideInDown 0.4s ease-out;
          min-height: 20px;
        }

        .ct-form-status.success {
          background: #e8f5e9;
          color: #2e7d32;
          border: 1px solid #a5d6a7;
        }

        .ct-form-status.error {
          background: #ffebee;
          color: #c62828;
          border: 1px solid #ef9a9a;
        }

        .ct-form-status.loading {
          background: #e3f2fd;
          color: #1565c0;
          border: 1px solid #90caf9;
        }

        /* ════ SUBMIT BUTTON ════ */
        .ct-form-submit {
          width: 100%;
          padding: 14px 28px;
          background: linear-gradient(135deg, #2347c5, #1a2e6e);
          color: #fff;
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 0.95rem;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: 0 4px 16px rgba(35,71,197,0.3);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .ct-form-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 26px rgba(35,71,197,0.35);
        }

        .ct-form-submit:active:not(:disabled) {
          transform: translateY(0);
        }

        .ct-form-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* ════ ADDITIONAL INFO ════ */
        .ct-quick-tips {
          margin-top: 32px;
          padding: 20px;
          background: linear-gradient(135deg, rgba(35,71,197,0.05), rgba(21,101,192,0.05));
          border-radius: 12px;
          border-left: 4px solid #2347c5;
        }

        .ct-tips-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 0.9rem;
          color: #1a2e6e;
          margin-bottom: 10px;
        }

        .ct-tips-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ct-tips-item {
          font-size: 0.8rem;
          color: #6272a4;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ct-tips-item::before {
          content: '✓';
          color: #2347c5;
          font-weight: 800;
          font-size: 0.9rem;
        }

        /* ════ MAP SECTION ════ */
        .ct-map-section {
          margin-top: 80px;
          animation: zoomIn 0.7s ease-out;
        }

        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .ct-map-title {
          text-align: center;
          font-family: 'Baloo 2', cursive;
          font-weight: 900;
          font-size: clamp(1.5rem, 4vw, 2.2rem);
          color: #1a2e6e;
          margin-bottom: 10px;
        }

        .ct-map-subtitle {
          text-align: center;
          color: #6272a4;
          font-size: 0.9rem;
          margin-bottom: 32px;
        }

        .ct-map-container {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(35,71,197,0.15);
          height: 400px;
        }

        .ct-map-iframe {
          width: 100%;
          height: 100%;
          border: none;
        }

        /* ════ SOCIAL LINKS ════ */
        .ct-social-section {
          text-align: center;
          margin-top: 60px;
          padding-top: 60px;
          border-top: 1px solid rgba(35,71,197,0.1);
        }

        .ct-social-title {
          font-family: 'Baloo 2', cursive;
          font-weight: 800;
          font-size: 1.1rem;
          color: #1a2e6e;
          margin-bottom: 20px;
        }

        .ct-social-links {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .ct-social-btn {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 2px solid;
          background: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          text-decoration: none;
        }

        .ct-social-btn.whatsapp {
          border-color: #25d366;
          color: #25d366;
        }

        .ct-social-btn.whatsapp:hover {
          background: #25d366;
          color: #fff;
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(37, 211, 102, 0.3);
        }

        .ct-social-btn.email {
          border-color: #ea4335;
          color: #ea4335;
        }

        .ct-social-btn.email:hover {
          background: #ea4335;
          color: #fff;
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(234, 67, 53, 0.3);
        }

        .ct-social-btn.phone {
          border-color: #2347c5;
          color: #2347c5;
        }

        .ct-social-btn.phone:hover {
          background: #2347c5;
          color: #fff;
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(35, 71, 197, 0.3);
        }

        /* ════ RESPONSIVE ════ */
        @media (max-width: 1000px) {
          .ct-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .ct-form-card {
            padding: 32px;
          }
        }

        @media (max-width: 700px) {
          .ct-inner { padding: 0 20px; }
          .ct-header { margin-bottom: 50px; }
          .ct-title { font-size: 1.8rem; }

          .ct-form-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .ct-form-card {
            padding: 24px;
          }

          .ct-map-container {
            height: 300px;
          }

          .ct-form-submit {
            padding: 12px 24px;
            font-size: 0.9rem;
          }

          .ct-quick-tips {
            margin-top: 24px;
            padding: 16px;
          }

          .ct-info-card {
            padding: 20px;
          }
        }

        @media (max-width: 480px) {
          .ct-inner { padding: 0 16px; }
          .ct-title { font-size: 1.5rem; }
          .ct-header { margin-bottom: 40px; }
          .ct-grid { gap: 30px; }

          .ct-info-card {
            padding: 16px;
          }

          .ct-form-card {
            padding: 18px;
          }

          .ct-form-input,
          .ct-form-textarea {
            padding: 10px 12px;
            font-size: 16px; /* Prevent iOS zoom */
          }

          .ct-map-container {
            height: 250px;
          }

          .ct-social-btn {
            width: 45px;
            height: 45px;
            font-size: 1rem;
          }
        }
      `}</style>

      <section className="ct-section" ref={sectionRef}>
        <div className="ct-inner">
          {/* Header */}
          <div className="ct-header">
            <div className="ct-eyebrow">📞 Get in Touch</div>
            <h1 className="ct-title">
              Contact <span>NVB Public School</span>
            </h1>
            <p className="ct-subtitle">
              Have questions about admissions, academics, or anything else? We'd love to hear from you. Reach out anytime!
            </p>
          </div>

          {/* Main Grid - Info & Form */}
          <div className="ct-grid">
            {/* Left - Contact Info Cards */}
            <div className="ct-info-section">
              {/* Phone Card */}
              <div className="ct-info-card phone">
                <div className="ct-info-icon">📱</div>
                <div className="ct-info-label">Phone Numbers</div>
                <div className="ct-info-title">Call Us</div>
                <div className="ct-info-content">
                  <div className="ct-info-multi">
                    <div>
                      <strong>Primary:</strong>{" "}
                      <a href="tel:8199903200" className="ct-info-link">
                        8199903200
                      </a>
                    </div>
                    <div>
                      <strong>Secondary:</strong>{" "}
                      <a href="tel:9416228207" className="ct-info-link">
                        9416228207
                      </a>
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "#8892b0", marginTop: "6px" }}>
                      Mon – Sat · 9:00 AM – 3:00 PM IST
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="ct-info-card email">
                <div className="ct-info-icon">✉️</div>
                <div className="ct-info-label">Email Address</div>
                <div className="ct-info-title">Email Us</div>
                <div className="ct-info-content">
                  <a href="mailto:nvbpublicschool@gmail.com" className="ct-info-link">
                    nvbpublicschool@gmail.com
                  </a>
                  <div style={{ fontSize: "0.8rem", color: "#8892b0", marginTop: "8px" }}>
                    We respond within 24 hours
                  </div>
                </div>
              </div>

              {/* Address Card */}
              <div className="ct-info-card address">
                <div className="ct-info-icon">📍</div>
                <div className="ct-info-label">Physical Address</div>
                <div className="ct-info-title">Visit Us</div>
                <div className="ct-info-content">
                  <div className="ct-info-multi">
                    <div>
                      <strong>New Vidya Bharti Public School</strong>
                    </div>
                    <div>
                      VPO Dhamar<br />
                      District Rohtak<br />
                      Haryana – 124001, India
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="ct-info-card hours">
                <div className="ct-info-icon">🕐</div>
                <div className="ct-info-label">Office Hours</div>
                <div className="ct-info-title">When to Reach</div>
                <div className="ct-info-content">
                  <div className="ct-info-multi">
                    <div>
                      <strong>School Days:</strong> Monday – Saturday
                    </div>
                    <div>
                      <strong>School Hours:</strong> 9:00 AM – 3:00 PM
                    </div>
                    <div>
                      <strong>Office:</strong> 9:00 AM – 4:00 PM
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div className="ct-form-section">
              <div className="ct-form-card">
                <div className="ct-form-header">
                  <h2 className="ct-form-title">Send Us a Message</h2>
                  <p className="ct-form-subtitle">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </div>

                {formStatus && (
                  <div className={`ct-form-status ${
                    formStatus.includes("✅") ? "success" :
                    formStatus.includes("⏳") ? "loading" : "error"
                  }`}>
                    {formStatus}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="ct-form-grid">
                    {/* Name */}
                    <div className="ct-form-group">
                      <label className="ct-form-label">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        className="ct-form-input"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="ct-form-group">
                      <label className="ct-form-label">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        className="ct-form-input"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="ct-form-group ct-form-full">
                      <label className="ct-form-label">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        className="ct-form-input"
                        placeholder="10-digit mobile number (optional)"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>

                    {/* Subject */}
                    <div className="ct-form-group ct-form-full">
                      <label className="ct-form-label">Subject *</label>
                      <input
                        type="text"
                        name="subject"
                        className="ct-form-input"
                        placeholder="What is this inquiry about?"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    {/* Message */}
                    <div className="ct-form-group ct-form-full">
                      <label className="ct-form-label">Message *</label>
                      <textarea
                        name="message"
                        className="ct-form-textarea"
                        placeholder="Tell us more about your inquiry. Any specific questions or information needed?"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="ct-form-submit"
                    disabled={loading}
                  >
                    {loading ? "⏳ Sending..." : "📨 Send Message"}
                  </button>
                </form>

                {/* Quick Tips */}
                <div className="ct-quick-tips">
                  <div className="ct-tips-title">💡 Quick Tips</div>
                  <ul className="ct-tips-list">
                    <li className="ct-tips-item">For faster response, call us during office hours</li>
                    <li className="ct-tips-item">Admissions queries answered within 24 hours</li>
                    <li className="ct-tips-item">Share as much detail as possible</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="ct-map-section">
            <h2 className="ct-map-title">Find Us on the <span style={{ color: "#2347c5" }}>Map</span></h2>
            <p className="ct-map-subtitle">
              Located in VPO Dhamar, Rohtak - Easy to reach from Haryana and surrounding areas
            </p>
            <div className="ct-map-container">
              <iframe
                className="ct-map-iframe"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3433.0850321827024!2d77.04631831533404!3d29.225566300000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390c43e1b1b1b1b1%3A0x0!2sNEW%20VIDYA%20BHARTI%20PUBLIC%20SCHOOL!5e0!3m2!1sen!2sin!4v1640000000000"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="NVB Public School Location"
              />
            </div>
          </div>

          {/* Social Section */}
          <div className="ct-social-section">
            <h3 className="ct-social-title">Connect With Us</h3>
            <div className="ct-social-links">
              <a
                href="https://wa.me/918199903200"
                target="_blank"
                rel="noreferrer"
                className="ct-social-btn whatsapp"
                title="WhatsApp Us"
              >
                💬
              </a>
              <a
                href="mailto:nvbpublicschool@gmail.com"
                className="ct-social-btn email"
                title="Email Us"
              >
                ✉️
              </a>
              <a
                href="tel:8199903200"
                className="ct-social-btn phone"
                title="Call Us"
              >
                📱
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}