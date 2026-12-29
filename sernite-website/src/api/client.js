const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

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

export async function apiFetch(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (auth) {
    const token = getAuthToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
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
}

export async function apiRequest(path, options = {}) {
  if (typeof options === 'string') {
    return apiFetch(path, { method: options });
  }
  const { headers, token, auth, ...rest } = options;
  const useAuth = Boolean(auth || token || headers?.Authorization);
  return apiFetch(path, { ...rest, auth: useAuth });
}