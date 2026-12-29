import { useEffect, useMemo, useRef, useState } from 'react';
import { apiFetch } from '../api/client';

const TABS = ['inquiries', 'projects', 'blogs', 'testimonials', 'careers'];
const INQUIRY_FILTERS = ['all', 'new', 'read', 'archived'];

function isAuthError(err) {
  if (err?.status === 401 || err?.status === 403) return true;
  const message = err?.message || '';
  return /\b(401|403)\b|unauthorized|forbidden|jwt|token/i.test(message);
}

export default function AdminInquiries() {
  const [activeTab, setActiveTab] = useState('inquiries');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [authBlocked, setAuthBlocked] = useState(false);
  const [loading, setLoading] = useState(false);

  const tabRequestRef = useRef(0);

  // Admin Stats (/api/admin/stats)
  const [stats, setStats] = useState(null);

  // Inquiries (Contacts + Quotes)
  const [contacts, setContacts] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [inquiryQuery, setInquiryQuery] = useState('');

  // Projects
  const [projects, setProjects] = useState([]);
  const [projectForm, setProjectForm] = useState({
    title: '',
    summary: '',
    techStack: '',
    published: true,
    featured: false,
  });

  // Blogs
  const [blogs, setBlogs] = useState([]);
  const [blogForm, setBlogForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    tags: '',
    published: true,
  });

  // Testimonials
  const [testimonials, setTestimonials] = useState([]);

  // Careers
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [jobForm, setJobForm] = useState({
    title: '',
    slug: '',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    summary: '',
  });

  function reportError(err, fallback) {
    const msg = err?.message || fallback;
    setErrorMsg(msg);
    if (isAuthError(err)) {
      setAuthBlocked(true);
    }
  }

  async function loadStats() {
    try {
      const data = await apiFetch('/api/admin/stats', { auth: true });
      setStats(data);
      setAuthBlocked(false);
    } catch (err) {
      reportError(err, 'Failed to load admin stats.');
    }
  }

  async function loadTabData(tab = activeTab) {
    const requestId = ++tabRequestRef.current;
    setErrorMsg('');
    setLoading(true);
    try {
      if (tab === 'inquiries') {
        const [cRes, qRes] = await Promise.all([
          apiFetch('/api/contacts', { auth: true }),
          apiFetch('/api/quotes', { auth: true }),
        ]);
        if (tabRequestRef.current !== requestId) return;
        setContacts(Array.isArray(cRes) ? cRes : cRes.contacts || []);
        setQuotes(Array.isArray(qRes) ? qRes : qRes.quotes || []);
      } else if (tab === 'projects') {
        const data = await apiFetch('/api/projects?all=1', { auth: true });
        if (tabRequestRef.current !== requestId) return;
        setProjects(data.projects || []);
      } else if (tab === 'blogs') {
        const data = await apiFetch('/api/blogs?all=1', { auth: true });
        if (tabRequestRef.current !== requestId) return;
        setBlogs(data.blogs || []);
      } else if (tab === 'testimonials') {
        const data = await apiFetch('/api/testimonials/all', { auth: true });
        if (tabRequestRef.current !== requestId) return;
        setTestimonials(data.testimonials || []);
      } else if (tab === 'careers') {
        const [jRes, aRes] = await Promise.all([
          apiFetch('/api/careers/jobs'),
          apiFetch('/api/careers/applications', { auth: true }),
        ]);
        if (tabRequestRef.current !== requestId) return;
        setJobs(jRes.jobs || []);
        setApplications(aRes.applications || []);
      }
      setAuthBlocked(false);
    } catch (err) {
      if (tabRequestRef.current !== requestId) return;
      reportError(err, 'Failed to load data.');
    } finally {
      if (tabRequestRef.current === requestId) setLoading(false);
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  useEffect(() => {
    loadTabData(activeTab);
  }, [activeTab]);

  const filteredContacts = useMemo(() => {
    const q = inquiryQuery.trim().toLowerCase();
    return contacts.filter((c) => {
      const matchesStatus =
        statusFilter === 'all' || (c.status || 'new') === statusFilter;
      const matchesQuery =
        !q ||
        [c.name, c.email, c.message]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(q));
      return matchesStatus && matchesQuery;
    });
  }, [contacts, statusFilter, inquiryQuery]);

  async function handleContactStatus(id, status) {
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch(`/api/contacts/${id}`, {
        method: 'PATCH',
        auth: true,
        body: { status },
      });
      setStatusMsg('Contact status updated.');
      await Promise.all([loadTabData('inquiries'), loadStats()]);
    } catch (err) {
      reportError(err, 'Failed to update contact status.');
    }
  }

  async function handleDeleteQuote(id) {
    if (!window.confirm('Delete this quote request?')) return;
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch(`/api/quotes/${id}`, { method: 'DELETE', auth: true });
      setStatusMsg('Quote deleted.');
      await Promise.all([loadTabData('inquiries'), loadStats()]);
    } catch (err) {
      reportError(err, 'Failed to delete quote.');
    }
  }

  async function handleCreateProject(e) {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    try {
      const body = {
        ...projectForm,
        techStack: projectForm.techStack
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      await apiFetch('/api/projects', { method: 'POST', auth: true, body });
      setProjectForm({
        title: '',
        summary: '',
        techStack: '',
        published: true,
        featured: false,
      });
      setStatusMsg('Project created.');
      loadTabData('projects');
    } catch (err) {
      reportError(err, 'Failed to create project.');
    }
  }

  async function handleProjectPatch(id, patch) {
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch(`/api/projects/${id}`, { method: 'PATCH', auth: true, body: patch });
      setStatusMsg('Project updated.');
      loadTabData('projects');
    } catch (err) {
      reportError(err, 'Failed to update project.');
    }
  }

  async function handleDeleteProject(id) {
    if (!window.confirm('Delete this project?')) return;
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch(`/api/projects/${id}`, { method: 'DELETE', auth: true });
      setStatusMsg('Project deleted.');
      loadTabData('projects');
    } catch (err) {
      reportError(err, 'Failed to delete project.');
    }
  }

  async function handleCreateBlog(e) {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    try {
      const body = {
        ...blogForm,
        tags: blogForm.tags
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      await apiFetch('/api/blogs', { method: 'POST', auth: true, body });
      setBlogForm({
        title: '',
        excerpt: '',
        content: '',
        tags: '',
        published: true,
      });
      setStatusMsg('Blog published.');
      loadTabData('blogs');
    } catch (err) {
      reportError(err, 'Failed to publish blog.');
    }
  }

  async function handleBlogPatch(id, patch) {
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch(`/api/blogs/${id}`, { method: 'PATCH', auth: true, body: patch });
      setStatusMsg('Blog updated.');
      loadTabData('blogs');
    } catch (err) {
      reportError(err, 'Failed to update blog.');
    }
  }

  async function handleDeleteBlog(id) {
    if (!window.confirm('Delete this blog post?')) return;
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch(`/api/blogs/${id}`, { method: 'DELETE', auth: true });
      setStatusMsg('Blog deleted.');
      loadTabData('blogs');
    } catch (err) {
      reportError(err, 'Failed to delete blog.');
    }
  }

  async function handleTestimonialPatch(id, patch) {
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch(`/api/testimonials/${id}`, {
        method: 'PATCH',
        auth: true,
        body: patch,
      });
      setStatusMsg('Testimonial updated.');
      loadTabData('testimonials');
    } catch (err) {
      reportError(err, 'Failed to update testimonial.');
    }
  }

  async function handleDeleteTestimonial(id) {
    if (!window.confirm('Delete this testimonial?')) return;
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch(`/api/testimonials/${id}`, { method: 'DELETE', auth: true });
      setStatusMsg('Testimonial deleted.');
      loadTabData('testimonials');
    } catch (err) {
      reportError(err, 'Failed to delete testimonial.');
    }
  }

  async function handleCreateJob(e) {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    try {
      const slug =
        jobForm.slug.trim() ||
        jobForm.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
      await apiFetch('/api/careers/jobs', {
        method: 'POST',
        auth: true,
        body: { ...jobForm, slug },
      });
      setJobForm({
        title: '',
        slug: '',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        summary: '',
      });
      setStatusMsg('Job posted.');
      loadTabData('careers');
    } catch (err) {
      reportError(err, 'Failed to post job.');
    }
  }

  async function handleDeleteJob(id) {
    if (!window.confirm('Delete this job posting?')) return;
    setStatusMsg('');
    setErrorMsg('');
    try {
      await apiFetch(`/api/careers/jobs/${id}`, { method: 'DELETE', auth: true });
      setStatusMsg('Job deleted.');
      loadTabData('careers');
    } catch (err) {
      reportError(err, 'Failed to delete job.');
    }
  }

  return (
    <section className="admin-panel" aria-labelledby="admin-heading">
      <div className="admin-header">
        <h2 id="admin-heading">Admin Dashboard</h2>
        <button
          type="button"
          onClick={() => {
            loadStats();
            loadTabData(activeTab);
          }}
        >
          Refresh
        </button>
      </div>

      {authBlocked && (
        <div className="admin-card status-err" role="alert">
          Admin access required or session expired. Please sign in with an admin account and click Refresh.
        </div>
      )}

      {stats && (
        <div className="admin-stats">
          <div className="stat-card">
            <span className="stat-label">Total Users</span>
            <strong className="stat-value">{stats.users}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Total Inquiries</span>
            <strong className="stat-value">{stats.inquiries?.total ?? 0}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">New</span>
            <strong className="stat-value">{stats.inquiries?.new ?? 0}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Read</span>
            <strong className="stat-value">{stats.inquiries?.read ?? 0}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Archived</span>
            <strong className="stat-value">{stats.inquiries?.archived ?? 0}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Quotes</span>
            <strong className="stat-value">{stats.quotes ?? 0}</strong>
          </div>
        </div>
      )}

      <div className="admin-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={activeTab === tab ? 'active' : ''}
            onClick={() => setActiveTab(tab)}
          >
            {tab[0].toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {statusMsg && (
        <p className="status-ok" role="status" aria-live="polite">
          {statusMsg}
        </p>
      )}
      {errorMsg && (
        <p className="status-err" role="alert">
          {errorMsg}
        </p>
      )}
      {loading && <p className="status-loading">Loading...</p>}

      {activeTab === 'inquiries' && (
        <div>
          <div className="admin-header">
            <div className="admin-tabs">
              {INQUIRY_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={statusFilter === f ? 'active' : ''}
                  onClick={() => setStatusFilter(f)}
                >
                  {f[0].toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <input
              placeholder="Search name, email, message..."
              value={inquiryQuery}
              onChange={(e) => setInquiryQuery(e.target.value)}
            />
          </div>

          <h3>Contacts ({filteredContacts.length})</h3>
          {filteredContacts.length === 0 ? (
            <p className="empty-state">No matching contact inquiries.</p>
          ) : (
            filteredContacts.map((c) => (
              <div key={c._id} className="admin-card">
                <div>
                  <strong>{c.name}</strong> ({c.email}) — {c.message}
                </div>
                <select
                  style={{ width: 'auto', minWidth: '120px' }}
                  value={c.status || 'new'}
                  onChange={(e) => handleContactStatus(c._id, e.target.value)}
                >
                  <option value="new">new</option>
                  <option value="read">read</option>
                  <option value="archived">archived</option>
                </select>
              </div>
            ))
          )}

          <h3>Quotes ({quotes.length})</h3>
          {quotes.length === 0 ? (
            <p className="empty-state">No quote requests yet.</p>
          ) : (
            quotes.map((q) => (
              <div key={q._id} className="admin-card">
                <div>
                  <strong>{q.name}</strong> ({q.email}) — {q.service || q.projectType || 'Quote'}
                </div>
                <button type="button" onClick={() => handleDeleteQuote(q._id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'projects' && (
        <div>
          <form onSubmit={handleCreateProject} className="admin-form">
            <input
              placeholder="Title"
              value={projectForm.title}
              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
              required
            />
            <input
              placeholder="Summary"
              value={projectForm.summary}
              onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
              required
            />
            <input
              placeholder="Tech stack (comma separated)"
              value={projectForm.techStack}
              onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })}
            />
            <button type="submit">Add Project</button>
          </form>

          {projects.map((p) => (
            <div key={p._id} className="admin-card">
              <div>
                <strong>{p.title}</strong> — {p.summary} ({p.published ? 'Published' : 'Draft'}
                {p.featured ? ', Featured' : ''})
              </div>
              <div className="admin-header">
                <button
                  type="button"
                  onClick={() => handleProjectPatch(p._id, { published: !p.published })}
                >
                  {p.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  type="button"
                  onClick={() => handleProjectPatch(p._id, { featured: !p.featured })}
                >
                  {p.featured ? 'Unfeature' : 'Feature'}
                </button>
                <button type="button" onClick={() => handleDeleteProject(p._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'blogs' && (
        <div>
          <form onSubmit={handleCreateBlog} className="admin-form">
            <input
              placeholder="Title"
              value={blogForm.title}
              onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
              required
            />
            <input
              placeholder="Excerpt"
              value={blogForm.excerpt}
              onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
              required
            />
            <textarea
              placeholder="Content"
              value={blogForm.content}
              onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
              required
            />
            <input
              placeholder="Tags (comma separated)"
              value={blogForm.tags}
              onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })}
            />
            <button type="submit">Publish Blog</button>
          </form>

          {blogs.map((b) => (
            <div key={b._id} className="admin-card">
              <div>
                <strong>{b.title}</strong> — {b.excerpt} ({b.published ? 'Published' : 'Draft'})
              </div>
              <div className="admin-header">
                <button
                  type="button"
                  onClick={() => handleBlogPatch(b._id, { published: !b.published })}
                >
                  {b.published ? 'Unpublish' : 'Publish'}
                </button>
                <button type="button" onClick={() => handleDeleteBlog(b._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'testimonials' && (
        <div>
          {testimonials.map((t) => (
            <div key={t._id} className="admin-card">
              <div>
                <strong>{t.name}</strong>: &ldquo;{t.quote}&rdquo; ({t.approved ? 'Approved' : 'Pending'})
              </div>
              <div className="admin-header">
                <button
                  type="button"
                  onClick={() => handleTestimonialPatch(t._id, { approved: !t.approved })}
                >
                  {t.approved ? 'Unapprove' : 'Approve'}
                </button>
                <button
                  type="button"
                  onClick={() => handleTestimonialPatch(t._id, { featured: !t.featured })}
                >
                  {t.featured ? 'Unfeature' : 'Feature'}
                </button>
                <button type="button" onClick={() => handleDeleteTestimonial(t._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'careers' && (
        <div>
          <form onSubmit={handleCreateJob} className="admin-form">
            <input
              placeholder="Job title"
              value={jobForm.title}
              onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
              required
            />
            <input
              placeholder="Department"
              value={jobForm.department}
              onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })}
            />
            <input
              placeholder="Location"
              value={jobForm.location}
              onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
            />
            <textarea
              placeholder="Summary"
              value={jobForm.summary}
              onChange={(e) => setJobForm({ ...jobForm, summary: e.target.value })}
              required
            />
            <button type="submit">Post Job</button>
          </form>

          <h4>Open Jobs ({jobs.length})</h4>
          {jobs.map((j) => (
            <div key={j._id} className="admin-card">
              <div>
                <strong>{j.title}</strong> — {j.department} ({j.location})
              </div>
              <button type="button" onClick={() => handleDeleteJob(j._id)}>
                Delete
              </button>
            </div>
          ))}

          <h4>Applications ({applications.length})</h4>
          {applications.map((a) => (
            <div key={a._id} className="admin-card">
              <strong>{a.applicantName}</strong> ({a.email}) — {a.jobId?.title || 'Role'}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}