import { useState } from 'react';
import { apiRequest } from '../api/client';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: 'Web Development',
  budget: '',
  timeline: '',
  details: '',
};

export default function QuoteForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus('');

    try {
      const res = await apiRequest('/api/quotes', {
        method: 'POST',
        body: form,
      });
      setStatus(res.message || 'Quote request submitted.');
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus(err.message || 'Unable to submit quote request.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required />
      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required />
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
      <input name="service" value={form.service} onChange={handleChange} placeholder="Service" required />
      <input name="budget" value={form.budget} onChange={handleChange} placeholder="Budget" />
      <input name="timeline" value={form.timeline} onChange={handleChange} placeholder="Timeline" />
      <textarea name="details" value={form.details} onChange={handleChange} placeholder="Project details" required />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Request Quote'}
      </button>
      {status && <p>{status}</p>}
    </form>
  );
}