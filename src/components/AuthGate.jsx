import React from 'react';
import { usePortal } from '../context/PortalContext';

export default function AuthGate({ children }) {
  const { users, isSignedOut, switchUser } = usePortal();

  if (isSignedOut) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="bg-white max-w-md w-full rounded-2xl border border-slate-200 shadow-lg p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-700 text-white font-extrabold flex items-center justify-center">
              TB
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-900">TIBE Allianz ERP</h1>
              <p className="text-xs text-slate-500">Click any employee below to sign in instantly (no password)</p>
            </div>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto">
            {users.map((u) => (
              <button
                key={u.loginId}
                onClick={() => switchUser(u.loginId)}
                className="w-full p-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/60 flex items-center justify-between text-left transition"
              >
                <div>
                  <div className="text-xs font-bold text-slate-900">{u.name}</div>
                  <div className="text-[11px] text-slate-500">{u.title} • {u.department}</div>
                </div>
                <span className="text-xs font-bold text-blue-700">Sign In →</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return children;
}