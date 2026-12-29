import { useEffect, useState } from 'react';
import { apiRequest, getAuthToken, setAuthToken } from '../api/client';
import '../components/adminInquiries.css';

export default function UserDashboard() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  async function loadProfile(isMounted = () => true) {
    setLoading(true);
    setStatus('');
    try {
      const res = await apiRequest('/api/auth/me', { auth: true });
      if (!isMounted()) return;
      setProfile(res.user || res);
    } catch (err) {
      if (!isMounted()) return;
      setAuthToken('');
      setProfile(null);
      setStatus(err.message || 'Session expired. Please log in again.');
    } finally {
      if (isMounted()) setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    if (getAuthToken()) {
      loadProfile(() => active);
    }
    return () => {
      active = false;
    };
  }, []);

  function switchMode(nextMode) {
    setMode(nextMode);
    setStatus('');
    setPassword('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    try {
      const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const payload =
        mode === 'register'
          ? { name: name.trim(), email: email.trim(), password }
          : { email: email.trim(), password };

      const res = await apiRequest(endpoint, { method: 'POST', body: payload });
      if (res.token) {
        setAuthToken(res.token);
      }
      setPassword('');
      await loadProfile();
    } catch (err) {
      setStatus(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setAuthToken('');
    setProfile(null);
    setPassword('');
    setStatus('Logged out.');
  }

  if (!profile) {
    return (
      <section className="admin-panel">
        <h2>{mode === 'register' ? 'Create Account' : 'User Login'}</h2>
        <div className="admin-tabs" style={{ marginBottom: 12 }}>
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => switchMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => switchMode('register')}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              autoComplete="name"
              required
            />
          )}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="email"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 6 chars)"
            autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
            minLength={6}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'register' ? 'Register' : 'Sign In'}
          </button>
        </form>
        {status && <p>{status}</p>}
      </section>
    );
  }

  return (
    <section className="admin-panel">
      <div className="admin-header">
        <h2>My Dashboard</h2>
        <div>
          <span>{profile.email}</span>
          <button type="button" onClick={() => loadProfile()} disabled={loading}>
            Refresh
          </button>
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <span className="stat-label">Name</span>
          <strong className="stat-value">{profile.name || '-'}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Role</span>
          <strong className="stat-value">{profile.role || 'user'}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Admin Access</span>
          <a href="#admin">Open Admin Panel</a>
        </div>
      </div>

      {status && <p>{status}</p>}
    </section>
  );
}