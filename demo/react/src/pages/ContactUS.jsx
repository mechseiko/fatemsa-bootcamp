// FILE: src/pages/ContactUS.jsx | SESSION 7
// TEACHES: handling forms and controlled inputs in React with useState.
import { useState } from "react";

function ContactUS() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <main className="page">
      <h1>Contact Us</h1>
      <p className="muted">Have questions about the bootcamp or sessions? Reach out to our team.</p>

      <div className="contact-layout">
        <section className="card contact-card">
          <h2>Send a Message</h2>
          {submitted && (
            <div className="alert-success">
              Thank you! Your message has been received. We will get back to you soon.
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="form-group">
              <span>Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </label>

            <label className="form-group">
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>

            <label className="form-group">
              <span>Subject</span>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this regarding?"
                required
              />
            </label>

            <label className="form-group">
              <span>Message</span>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
              />
            </label>

            <button type="submit">Send Message</button>
          </form>
        </section>

        <aside className="card contact-info">
          <h2>Get in Touch</h2>
          <p className="muted">We usually respond within 1–2 business days.</p>
          <div className="info-item">
            <strong>Email</strong>
            <p>support@fatemsa.org</p>
          </div>
          <div className="info-item">
            <strong>Phone</strong>
            <p>+1 (555) 234-5678</p>
          </div>
          <div className="info-item">
            <strong>Location</strong>
            <p>123 Bootcamp Way, Tech City</p>
          </div>
          <div className="info-item">
            <strong>Hours</strong>
            <p>Mon – Fri: 9:00 AM – 5:00 PM</p>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default ContactUS;
