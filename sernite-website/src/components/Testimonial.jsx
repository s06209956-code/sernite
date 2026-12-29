import { useEffect, useState } from 'react';
import { apiFetch } from '../api/client';

const FALLBACK_TESTIMONIALS = [
  {
    _id: 'fallback-1',
    name: 'Aarav Mehta',
    role: 'Founder, Northstar Labs',
    quote: 'Sernite delivered our MVP and admin console ahead of schedule with clean, maintainable code.',
    featured: true,
  },
  {
    _id: 'fallback-2',
    name: 'Priya Nair',
    role: 'Product Lead, FinEdge',
    quote: 'Reliable API architecture, clear communication, and zero surprises during launch.',
    featured: false,
  },
];

function Testimonials() {
  const [items, setItems] = useState(FALLBACK_TESTIMONIALS);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', role: '', quote: '' });
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let active = true;

    async function loadTestimonials() {
      try {
        const data = await apiFetch('/api/testimonials');
        if (!active) return;
        const list = Array.isArray(data) ? data : data.testimonials || [];
        if (list.length > 0) {
          setItems(list);
        }
      } catch {
        // Fallback items remain visible if API is offline or empty
      } finally {
        if (active) setLoading(false);
      }
    }

    loadTestimonials();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch('/api/testimonials', {
        method: 'POST',
        body: {
          name: form.name.trim(),
          role: form.role.trim(),
          quote: form.quote.trim(),
        },
      });
      setForm({ name: '', role: '', quote: '' });
      setStatusMsg('Thanks! Your testimonial has been submitted for admin approval.');
    } catch (err) {
      setErrorMsg(err.message || 'Could not submit testimonial.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-heading">
          <span>CLIENT FEEDBACK</span>
          <h2>What Our Clients Say</h2>
        </div>

        {loading && <p className="testimonials-status">Loading testimonials...</p>}

        <div className="testimonials-grid">
          {items.map((item) => (
            <article className="testimonial-card" key={item._id}>
              <p className="testimonial-quote">"{item.quote}"</p>
              <div className="testimonial-author">
                <strong>{item.name}</strong>
                {item.role && <span>{item.role}</span>}
              </div>
            </article>
          ))}
        </div>

        <form className="testimonial-form" onSubmit={handleSubmit}>
          <h3>Share Your Experience</h3>
          <input
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Role / Company (optional)"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          />
          <textarea
            placeholder="Write your feedback..."
            value={form.quote}
            onChange={(e) => setForm({ ...form, quote: e.target.value })}
            required
          />
          <button type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Testimonial'}
          </button>
          {statusMsg && <p className="status-ok">{statusMsg}</p>}
          {errorMsg && <p className="status-err">{errorMsg}</p>}
        </form>
      </div>
    </section>
  );
}

export default Testimonials;