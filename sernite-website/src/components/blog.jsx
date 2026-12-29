import { useEffect, useRef, useState } from 'react';
import { apiFetch } from '../api/client';
import './blog.css';

const FALLBACK_POSTS = [
  {
    _id: 'mern-architecture-guide',
    slug: 'mern-architecture-guide',
    tags: ['Full Stack'],
    createdAt: '2026-12-01',
    title: 'Scaling MERN Applications for Enterprise Clients',
    excerpt:
      'Practical patterns for REST APIs, JWT auth, MongoDB indexing, and maintainable React architecture.',
    content:
      'Practical patterns for REST APIs, JWT auth, MongoDB indexing, and maintainable React architecture.',
  },
  {
    _id: 'ai-workflows-in-business',
    slug: 'ai-workflows-in-business',
    tags: ['AI & ML'],
    createdAt: '2026-12-01',
    title: 'Where AI Automation Delivers Real ROI',
    excerpt:
      'How startups and growing teams deploy focused ML models without overcomplicating operations.',
    content:
      'How startups and growing teams deploy focused ML models without overcomplicating operations.',
  },
  {
    _id: 'cloud-readiness-checklist',
    slug: 'cloud-readiness-checklist',
    tags: ['Cloud'],
    createdAt: '2026-12-01',
    title: 'Production Readiness Checklist Before Launch',
    excerpt:
      'Environment security, error handling, responsive QA, and monitoring essentials for client releases.',
    content:
      'Environment security, error handling, responsive QA, and monitoring essentials for client releases.',
  },
];

function formatDate(dateValue) {
  if (!dateValue) return '';
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return String(dateValue);
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function Blog() {
  const [posts, setPosts] = useState(FALLBACK_POSTS);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const detailRequestRef = useRef(0);

  useEffect(() => {
    let active = true;

    async function loadPosts() {
      try {
        const data = await apiFetch('/api/blogs');
        if (!active) return;
        const list = Array.isArray(data) ? data : data.blogs || [];
        if (list.length > 0) {
          setPosts(list);
        }
      } catch {
        // Fallback posts stay visible if API is offline or empty
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPosts();
    return () => {
      active = false;
    };
  }, []);

  async function handleReadArticle(e, post) {
    e.preventDefault();
    const requestId = ++detailRequestRef.current;
    setSelectedPost(post);
    setDetailLoading(true);
    try {
      const slugOrId = post.slug || post._id || post.id;
      const data = await apiFetch(`/api/blogs/${encodeURIComponent(slugOrId)}`);
      if (detailRequestRef.current !== requestId) return;
      setSelectedPost(data.blog || data || post);
    } catch {
      // Keep the card data already set
    } finally {
      if (detailRequestRef.current === requestId) setDetailLoading(false);
    }
  }

  function handleBackToPosts() {
    detailRequestRef.current += 1;
    setDetailLoading(false);
    setSelectedPost(null);
  }

  return (
    <section className="blog-section" id="blog" aria-labelledby="blog-heading">
      <div className="blog-container">
        <div className="blog-heading">
          <span>INSIGHTS &amp; UPDATES</span>
          <h2 id="blog-heading">Latest Blog Posts</h2>
          <p>
            Engineering notes, architecture guides, and perspectives from the Sernite team.
          </p>
        </div>

        {loading && (
          <p className="blog-status" role="status" aria-live="polite">
            Loading articles...
          </p>
        )}

        {selectedPost ? (
          <article className="blog-card blog-detail">
            <div>
              <button
                type="button"
                className="blog-back-btn"
                onClick={handleBackToPosts}
              >
                ← Back to Blog Posts
              </button>

              <div className="blog-meta">
                <span className="blog-category">
                  {selectedPost.category || selectedPost.tags?.[0] || 'Engineering'}
                </span>
                <span>{selectedPost.date || formatDate(selectedPost.createdAt)}</span>
              </div>

              <h3>{selectedPost.title}</h3>
              {detailLoading ? (
                <p className="blog-status">Loading full article...</p>
              ) : (
                <p className="blog-prose">
                  {selectedPost.content || selectedPost.excerpt}
                </p>
              )}
            </div>
          </article>
        ) : (
          <div className="blog-grid">
            {posts.map((post) => {
              const key = post._id || post.id || post.slug;
              const category = post.category || post.tags?.[0] || 'Engineering';
              const dateLabel = post.date || formatDate(post.createdAt);

              return (
                <article className="blog-card" key={key}>
                  <div>
                    <div className="blog-meta">
                      <span className="blog-category">{category}</span>
                      <span>{dateLabel}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>

                  <a
                    className="blog-link"
                    href={`#blog-${post.slug || key}`}
                    onClick={(e) => handleReadArticle(e, post)}
                  >
                    Read Article →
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

export default Blog;