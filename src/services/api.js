// Thin API client. Set VITE_API_URL in .env (e.g. http://localhost:4000) and on Vercel.
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';
const TOKEN_KEY = 'tibe_token';

// Storage can be blocked (private mode, strict browser settings), so never let it crash the app.
export const getToken = () => {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
};
export const setToken = (t) => {
  try { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
};

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const token = auth ? getToken() : null;
  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.');
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) {
    // Session expired or token invalid: sign the user out everywhere.
    setToken(null);
    window.dispatchEvent(new Event('tibe-auth-expired'));
  }
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const api = {
  login: async (loginId, password) => {
    const d = await request('/auth/login', { method: 'POST', body: { loginId, password }, auth: false });
    setToken(d.token);
    return d;
  },
  me: () => request('/auth/me'),
  logout: () => setToken(null),
  employees: () => request('/employees'),
  deals: () => request('/deals'),
  createDeal: (b) => request('/deals', { method: 'POST', body: b }),
  advanceDeal: (id, stage) => request(`/deals/${id}/stage`, { method: 'PATCH', body: { stage } }),
  invoices: () => request('/invoices'),
  createInvoice: (b) => request('/invoices', { method: 'POST', body: b }),
  requests: () => request('/requests'),
  createRequest: (b) => request('/requests', { method: 'POST', body: b }),
  setRequestStatus: (id, status) => request(`/requests/${id}/status`, { method: 'PATCH', body: { status } }),
};
