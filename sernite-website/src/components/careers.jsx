import { useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../api/client';

const FALLBACK_JOBS = [
  {
    _id: 'fallback-fullstack-dev',
    title: 'Full-Stack MERN Engineer',
    department: 'Engineering',
    location: 'Remote / India',
    type: 'Full-time',
    summary: 'Build scalable React interfaces, REST APIs, and MongoDB data models with role-based access.',
  },
  {
    _id: 'fallback-product-designer',
    title: 'UI/UX & Design Systems Engineer',
    department: 'Design',
    location: 'Hybrid',
    type: 'Contract',
    summary: 'Craft responsive marketing pages, dashboards, and accessible component patterns.',
  },
];

function Careers() {
  const [jobs, setJobs] = useState(FALLBACK_JOBS);
  const [loading, setLoading] = useState(true);
  const [department, setDepartment] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);
  const [form, setForm] = useState({
    applicantName: '',
    email: '',
    portfolioUrl: '',
    coverNote: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let active = true;

    async function loadJobs() {
      try {
        const data = await apiFetch('/api/careers/jobs');
        if (!active) return;
        const list = Array.isArray(data) ? data : data.jobs || [];
        if (list.length > 0) {
          setJobs(list);
        }
      } catch {
        // Keep fallback roles visible if API is offline or empty
      } finally {
        if (active) setLoading(false);
      }
    }

    loadJobs();
    return () => {
      active = false;
    };
  }, []);

  const departments = useMemo(() => {
    const set = new Set(jobs.map((j) => j.department).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [jobs]);

  const visibleJobs = useMemo(() => {
    if (department === 'All') return jobs;
    return jobs.filter((j) => j.department === department);
  }, [jobs, department]);

  function openApplication(job) {
    setSelectedJob(job);
    setStatusMsg('');
    setErrorMsg('');
  }

  async function handleApply(e) {
    e.preventDefault();
    if (!selectedJob) return;

    setSubmitting(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch(`/api/careers/jobs/${encodeURIComponent(selectedJob._id)}/apply`, {
        method: 'POST',
        body: {
          applicantName: form.applicantName.trim(),
          email: form.email.trim(),
          portfolioUrl: form.portfolioUrl.trim(),
          coverNote: form.coverNote.trim(),
        },
      });
      setForm({ applicantName: '', email: '', portfolioUrl: '', coverNote: '' });
      setStatusMsg(`Application submitted for ${selectedJob.title}.`);
    } catch (err) {
      setErrorMsg(err.message || 'Could not submit application.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="careers-section" id="careers">
      <div className="careers-container">
        <div className="careers-heading">
          <span>JOIN US</span>
          <h2>Open Roles</h2>
          <p>Work with our team on production web systems, APIs, and client platforms.</p>
        </div>

        <div className="careers-filters">
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              className={department === dept ? 'active' : ''}
              onClick={() => setDepartment(dept)}
            >
              {dept}
            </button>
          ))}
        </div>

        {loading && <p className="careers-status">Loading open roles...</p>}

        <div className="careers-grid">
          {visibleJobs.map((job) => (
            <article className="career-card" key={job._id}>
              <div className="career-meta">
                <span>{job.department || 'General'}</span>
                <span>{job.location || 'Remote'}</span>
                {job.type && <span>{job.type}</span>}
              </div>
              <h3>{job.title}</h3>
              <p>{job.summary}</p>
              <button type="button" className="career-apply-btn" onClick={() => openApplication(job)}>
                Apply Now
              </button>
            </article>
          ))}
        </div>

        {selectedJob && (
          <form className="career-apply-form" onSubmit={handleApply}>
            <h3>Apply for {selectedJob.title}</h3>
            <input
              type="text"
              placeholder="Your full name"
              value={form.applicantName}
              onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <input
              type="url"
              placeholder="Portfolio / LinkedIn / GitHub URL (optional)"
              value={form.portfolioUrl}
              onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
            />
            <textarea
              placeholder="Short note / relevant experience"
              value={form.coverNote}
              onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
              required
            />
            <div className="career-form-actions">
              <button type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
              <button type="button" onClick={() => setSelectedJob(null)}>
                Cancel
              </button>
            </div>
            {statusMsg && <p className="status-ok">{statusMsg}</p>}
            {errorMsg && <p className="status-err">{errorMsg}</p>}
          </form>
        )}
      </div>
    </section>
  );
}

export default Careers;