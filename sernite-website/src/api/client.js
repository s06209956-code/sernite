const RAW_API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_BASE = RAW_API_BASE.replace(/\/+$/, '');
const DEFAULT_TIMEOUT_MS = 15000;

export function getAuthToken() {
  return localStorage.getItem('token') || '';
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
}

export function clearAuthToken() {
  localStorage.removeItem('token');
}

export async function apiFetch(
  path,
  { method = 'GET', body, auth = false, timeout = DEFAULT_TIMEOUT_MS } = {}
) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (auth) {
    const token = getAuthToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));
    if (res.status === 401 && auth) {
      clearAuthToken();
    }
    if (!res.ok) {
      const err = new Error(data.message || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      const timeoutErr = new Error('Request timed out. Please try again.');
      timeoutErr.status = 408;
      throw timeoutErr;
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

export async function apiRequest(path, options = {}) {
  if (typeof options === 'string') {
    return apiFetch(path, { method: options });
  }
  const { headers, token, auth, ...rest } = options;
  const useAuth = Boolean(auth || token || headers?.Authorization);
  return apiFetch(path, { ...rest, auth: useAuth });
}