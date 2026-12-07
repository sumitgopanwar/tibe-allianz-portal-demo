import { motion } from 'framer-motion';
import {
  X,
  KeyRound,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';

export default function Sidebar() {
  const {
    activeSuite,
    subTab,
    setSubTab,
    setMobileMenuOpen,
    setLoginModalOpen,
    currentUser,
    isEmployeeMode,
    currentCompany,
    currentSuiteTabs,
  } = usePortal();

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 flex items-center justify-center font-extrabold text-white text-base shadow-lg">
              TB
            </div>
            <div className="overflow-hidden">
              <div className="font-bold text-white tracking-tight leading-tight truncate">{currentCompany.shortName}</div>
              <div className="text-[11px] text-sky-300 font-medium truncate">{currentUser.department}</div>
            </div>
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1 text-sm overflow-y-auto">
          <div className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>{activeSuite.toUpperCase()} Modules</span>
            <span className="text-sky-400">{isEmployeeMode ? 'Employee' : 'Executive'}</span>
          </div>

          {currentSuiteTabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = subTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSubTab(tab.id);
                  setMobileMenuOpen(false);
                }}
                className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
                  isSelected ? 'text-white font-semibold' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="sidebarActivePill"
                    className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-md"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5 truncate">
                  <Icon className="w-4 h-4 shrink-0 text-sky-300" />
                  <span className="truncate">{tab.label}</span>
                </span>
                <span className="relative z-10 text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-200">{tab.step}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-white/10 bg-black/25 space-y-2.5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold flex items-center justify-center text-xs shadow shrink-0">
            {currentUser.initials}
          </div>
          <div className="overflow-hidden">
            <div className="text-xs font-bold text-white truncate">{currentUser.name}</div>
            <div className="text-[11px] text-sky-300 truncate">{currentUser.title}</div>
            <div className="text-[10px] text-emerald-300 font-mono">ID: {currentUser.loginId} • PIN: 1111</div>
          </div>
        </div>
        <button
          onClick={() => setLoginModalOpen(true)}
          className="w-full py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition"
        >
          <KeyRound className="w-3.5 h-3.5 text-sky-300" /> Switch User Login (1111)
        </button>
      </div>
    </div>
  );
}
