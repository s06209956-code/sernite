import { useEffect, useRef, useState } from 'react';
import { apiFetch } from '../api/client';
import './projects.css';

const FALLBACK_PROJECTS = [
  {
    _id: 'sernite-commerce-core',
    slug: 'sernite-commerce-core',
    title: 'Enterprise Commerce Platform',
    summary: 'Multi-tenant storefront with role-based admin workflows, indexed catalog search, and order webhooks.',
    description:
      'Built with React and Node/Express on MongoDB, featuring JWT auth, paginated catalog queries, and structured error handling.',
    techStack: ['React', 'Node.js', 'MongoDB'],
    featured: true,
    liveUrl: '',
    repoUrl: '',
  },
  {
    _id: 'ops-automation-suite',
    slug: 'ops-automation-suite',
    title: 'AI Operations & Triage Console',
    summary: 'Automated inquiry classification, quote routing, and audit trails for distributed support teams.',
    description:
      'Combines validation pipelines, queue-friendly status transitions, and an admin dashboard for fast SLA tracking.',
    techStack: ['TypeScript', 'Express', 'AI Workflows'],
    featured: false,
    liveUrl: '',
    repoUrl: '',
  },
];

function Projects() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const detailRequestRef = useRef(0);

  useEffect(() => {
    let active = true;

    async function loadProjects() {
      try {
        const data = await apiFetch('/api/projects');
        if (!active) return;
        const list = Array.isArray(data) ? data : data.projects || [];
        if (list.length > 0) {
          setProjects(list);
        }
      } catch {
        // Keep fallback cards visible if the backend is offline or empty
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProjects();
    return () => {
      active = false;
    };
  }, []);

  async function handleOpenProject(e, project) {
    e.preventDefault();
    const requestId = ++detailRequestRef.current;
    setSelectedProject(project);
    setDetailLoading(true);
    try {
      const slugOrId = project.slug || project._id;
      const data = await apiFetch(`/api/projects/${encodeURIComponent(slugOrId)}`);
      if (detailRequestRef.current !== requestId) return;
      setSelectedProject(data.project || data || project);
    } catch {
      // Keep already loaded project
    } finally {
      if (detailRequestRef.current === requestId) setDetailLoading(false);
    }
  }

  function handleBackToList() {
    detailRequestRef.current += 1;
    setDetailLoading(false);
    setSelectedProject(null);
  }

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-heading">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="projects-eyebrow">SELECTED WORK</span>
          <h2 id="projects-heading">Featured Projects</h2>
          <p>Production systems delivered across web platforms, APIs, and applied automation.</p>
        </div>

        {loading && (
          <p className="projects-status" role="status" aria-live="polite">
            Loading projects...
          </p>
        )}

        {selectedProject ? (
          <article className="project-card project-detail">
            <button
              type="button"
              className="project-back-btn"
              onClick={handleBackToList}
            >
              ← Back to Projects
            </button>
            <h3>{selectedProject.title}</h3>
            <p className="project-lead">{selectedProject.summary}</p>
            {detailLoading ? (
              <p className="projects-status">Loading case study...</p>
            ) : (
              <p className="project-body">{selectedProject.description || selectedProject.summary}</p>
            )}
            {Array.isArray(selectedProject.techStack) && selectedProject.techStack.length > 0 && (
              <div className="project-tags">
                {selectedProject.techStack.map((tech) => (
                  <span key={tech} className="project-tag">
                    {tech}
                  </span>
                ))}
              </div>
            )}
            {(selectedProject.liveUrl || selectedProject.repoUrl) && (
              <div className="project-actions">
                {selectedProject.liveUrl && (
                  <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                    Live Demo →
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a href={selectedProject.repoUrl} target="_blank" rel="noreferrer">
                    Repository →
                  </a>
                )}
              </div>
            )}
          </article>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => {
              const key = project._id || project.slug;
              return (
                <article className="project-card" key={key}>
                  <div className="project-card-body">
                    <div className="project-card-top">
                      <span className="project-label">Case Study</span>
                      {project.featured && <span className="project-badge">Featured</span>}
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    {Array.isArray(project.techStack) && selectedProject?.techStack !== project.techStack && project.techStack.length > 0 && (
                      <div className="project-tags">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="project-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <a
                    className="project-link"
                    href={`#project-${project.slug || key}`}
                    onClick={(e) => handleOpenProject(e, project)}
                  >
                    View Case Study →
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;