import { useState } from 'react';
import { api } from '../services/api';
import { TEST_ACCOUNTS } from '../data/mockData';

// Shared by the full-screen login and the "switch account" popup.
export default function LoginForm({ onSuccess }) {
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { user } = await api.login(loginId.trim(), password);
      onSuccess(user);
    } catch (err) {
      api.logout();
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 text-xs">
      <div>
        <label className="block font-bold text-slate-700 mb-1">Login ID</label>
        <input
          required
          autoFocus
          value={loginId}
          onChange={(e) => setLoginId(e.target.value)}
          placeholder="e.g. ADM-01"
          className="w-full p-2.5 border rounded-xl"
        />
      </div>
      <div>
        <label className="block font-bold text-slate-700 mb-1">Password</label>
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2.5 border rounded-xl"
        />
      </div>
      {error && <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-medium">{error}</div>}
      <button
        type="submit"
        disabled={busy}
        className="w-full py-2.5 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800 disabled:opacity-60"
      >
        {busy ? 'Signing in…' : 'Sign In'}
      </button>
      {import.meta.env.DEV && (
        <div className="pt-2 border-t">
          <div className="text-[10px] uppercase font-bold text-slate-400 mb-1.5">Dev only: tap to fill Login ID</div>
          <div className="flex flex-wrap gap-1.5">
            {TEST_ACCOUNTS.map((a) => (
              <button
                key={a.loginId}
                type="button"
                onClick={() => setLoginId(a.loginId)}
                className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-mono text-[10px] font-bold"
              >
                {a.loginId}
              </button>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}
