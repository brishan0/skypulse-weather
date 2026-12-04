import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="page-card">
      <h1>Contact Us</h1>
      <p>Have feedback on our weather dashboard or API integration? Reach out below.</p>

      {submitted && (
        <p className="status-msg success" role="status">
          Thank you! Your message has been submitted successfully.
        </p>
      )}

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label htmlFor="user-name">Full Name</label>
          <input
            id="user-name"
            type="text"
            required
            placeholder="Enter your full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label htmlFor="user-email">Email Address</label>
          <input
            id="user-email"
            type="email"
            required
            placeholder="Enter your email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label htmlFor="user-message">Message</label>
          <textarea
            id="user-message"
            rows="4"
            required
            placeholder="Type your message here..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>

        <button type="submit" className="submit-btn">
          Submit Inquiry
        </button>
      </form>
    </section>
  );
}