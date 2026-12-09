import React, { useState } from 'react';
import { Lock, KeyRound, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

export default function AuthGate({ children }) {
  const { isSignedOut, users, authenticateAndSwitchUser } = usePortal();
  const [loginId, setLoginId] = useState(users[0]?.loginId || 'ADM-01');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isSignedOut) return children;

  const selectedUser = users.find((u) => u.loginId === loginId);

  const handleLogin = (e) => {
    e.preventDefault();
    const res = authenticateAndSwitchUser(loginId, password);
    if (!res.ok) {
      setErrorMsg(res.error);
    } else {
      setErrorMsg('');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#07112b] via-[#0c1c45] to-slate-900 flex items-center justify-center p-4">
      <form
        onSubmit={handleLogin}
        className="bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl border border-slate-200 space-y-5 text-xs"
      >
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-950 text-sky-300 flex items-center justify-center shadow-md">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-extrabold text-slate-900">TIBE Allianz Enterprise ERP</h1>
          <p className="text-slate-500">Sign in with your Employee Login ID & Password</p>
        </div>

        <div className="space-y-3">
          <div>
            <label className="font-bold text-slate-700 block mb-1">Select or Enter Login ID</label>
            <select
              value={loginId}
              onChange={(e) => {
                setLoginId(e.target.value);
                setErrorMsg('');
              }}
              className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-bold text-slate-900"
            >
              {users.map((u) => (
                <option key={u.loginId} value={u.loginId}>
                  {u.loginId} — {u.name} ({u.title})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Password</label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                required
                type={showPwd ? 'text' : 'password'}
                placeholder="Enter employee password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrorMsg('');
                }}
                className="w-full pl-9 pr-9 p-2.5 border border-slate-300 rounded-xl bg-slate-50 focus:bg-white font-semibold"
              />
              <button
                type="button"
                onClick={() => setShowPwd((p) => !p)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700"
              >
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {selectedUser && (
            <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between text-[11px]">
              <span className="text-blue-900">
                Demo Hint for <b>{selectedUser.loginId}</b>: <code className="font-mono font-bold">{selectedUser.password}</code>
              </span>
              <button
                type="button"
                onClick={() => setPassword(selectedUser.password)}
                className="px-2 py-0.5 bg-blue-700 text-white rounded font-bold"
              >
                Auto-Fill
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold">
              {errorMsg}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-extrabold flex items-center justify-center gap-2 shadow-md"
        >
          <span>Sign In to Workspace</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}