import { useState } from 'react';
import './contact.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUEST_TIMEOUT_MS = 10000;

const initialForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ loading: false, error: '', success: '' });

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus({
        loading: false,
        error: 'Please fill in your name, email, and message.',
        success: '',
      });
      return;
    }

    if (!emailRegex.test(payload.email)) {
      setStatus({
        loading: false,
        error: 'Please enter a valid email address.',
        success: '',
      });
      return;
    }

    setStatus({ loading: true, error: '', success: '' });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch(`${API_BASE}/api/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || 'Submission failed');
      }

      setStatus({
        loading: false,
        error: '',
        success: data.message || 'Inquiry stored successfully.',
      });
      setFormData(initialForm);
    } catch (err) {
      const message =
        err.name === 'AbortError'
          ? 'Request timed out. Check if the Express server and MongoDB connection are responding.'
          : err.message || 'Submission failed';

      setStatus({ loading: false, error: message, success: '' });
    } finally {
      clearTimeout(timer);
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <span>GET IN TOUCH</span>
          <h2>Start a Project With Sernite</h2>
          <p>
            Share your requirements for web, mobile, cloud, AI/ML, or custom software and
            our team will follow up.
          </p>
          <div className="contact-details">
            <div><strong>Email:</strong> hello@sernite.example</div>
            <div><strong>Response Time:</strong> Within 1 business day</div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <label>
            Full Name *
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </label>

          <label>
            Email Address *
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@company.com"
              required
            />
          </label>

          <label>
            Phone
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX"
            />
          </label>

          <label>
            Subject
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Project inquiry / Quote"
            />
          </label>

          <label>
            Message *
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your goals, timeline, and scope..."
              required
            />
          </label>

          <button className="contact-submit" type="submit" disabled={status.loading}>
            {status.loading ? 'Sending...' : 'Send Inquiry'}
          </button>

          {status.error && (
            <p className="contact-status error" role="status" aria-live="polite">
              {status.error}
            </p>
          )}
          {status.success && (
            <p className="contact-status success" role="status" aria-live="polite">
              {status.success}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;