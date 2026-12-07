// Thin API client. Set VITE_API_URL in .env (e.g. http://localhost:4000) and on Vercel.
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';
const TOKEN_KEY = 'tibe_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY));

async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const api = {
  login: async (loginId, password) => { const d = await request('/auth/login', { method: 'POST', body: { loginId, password } }); setToken(d.token); return d; },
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
