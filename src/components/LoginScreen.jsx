import LoginForm from './LoginForm';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen() {
  const { applyUser } = useAuth();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50/40 to-indigo-50/50 p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-sm w-full p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 flex items-center justify-center font-extrabold text-white shadow-lg">
            TB
          </div>
          <div>
            <div className="font-extrabold text-slate-900 leading-tight">TIBE Portal</div>
            <div className="text-[11px] text-slate-500">HRM · CRM · Accounts</div>
          </div>
        </div>
        <LoginForm onSuccess={(user) => applyUser(user)} />
      </div>
    </div>
  );
}
