import { motion } from 'framer-motion';
import {
  X,
} from 'lucide-react';
import { TEST_ACCOUNTS } from '../../data/mockData';
import { usePortal } from '../../context/PortalContext';

export default function LoginModal() {
  const {
    activeLoginId,
    setActiveLoginId,
    setActiveSuite,
    setSubTab,
    setLoginModalOpen,
    invoices,
    triggerToast,
  } = usePortal();

  return (
    <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/70 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-xs">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-base font-extrabold text-slate-900">Sign In (Universal Test PIN: 1111)</h3>
                <button onClick={() => setLoginModalOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                {TEST_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.loginId}
                    onClick={() => {
                      setActiveLoginId(acc.loginId);
                      const defSuite = acc.allowedSuites[0] || 'hrms';
                      setActiveSuite(defSuite);
                      setSubTab(defSuite === 'hrms' ? (acc.isAdminOrHr ? 'events' : 'profile') : defSuite === 'crm' ? 'pipeline' : 'invoices');
                      setLoginModalOpen(false);
                      triggerToast(`Logged in as ${acc.name}`);
                    }}
                    className={`p-2.5 rounded-xl border text-left flex items-center justify-between ${
                      acc.loginId === activeLoginId ? 'bg-blue-50 border-blue-400' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-slate-900">{acc.name}</div>
                      <div className="text-[11px] text-slate-500">{acc.title}</div>
                    </div>
                    <span className="font-mono text-[10px] font-bold bg-slate-100 px-2 py-1 rounded">{acc.loginId}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
    </>
  );
}
