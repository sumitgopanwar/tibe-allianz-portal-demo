import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { useAuth } from '../../context/AuthContext';
import LoginForm from '../LoginForm';

export default function LoginModal() {
  const { setLoginModalOpen, triggerToast } = usePortal();
  const { applyUser, logout } = useAuth();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl text-xs">
        <div className="flex items-center justify-between border-b pb-3">
          <h3 className="text-base font-extrabold text-slate-900">Switch account</h3>
          <button onClick={() => setLoginModalOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
        </div>
        <LoginForm
          onSuccess={(user) => {
            const acc = applyUser(user);
            setLoginModalOpen(false);
            triggerToast(`Logged in as ${acc.name}`);
          }}
        />
        <button
          onClick={() => { setLoginModalOpen(false); logout(); }}
          className="w-full py-2 border rounded-xl font-bold text-slate-600 hover:bg-slate-50"
        >
          Sign out
        </button>
      </div>
    </motion.div>
  );
}
