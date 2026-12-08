import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Briefcase,
  IndianRupee,
  Clock,
  ClipboardList,
  UserCog,
  Wallet,
  MapPin,
  Cake,
  Receipt,
  Landmark,
  FolderKanban,
  FilePlus,
  Ticket,
  ShieldCheck,
  LogOut,
  X,
  Sparkles,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { HRM_TABS, CRM_TABS, ACCOUNTS_TABS } from '../constants/tabs';

const TAB_ICONS = {
  attendance: Clock,
  timesheet: ClipboardList,
  onboarding: UserCog,
  payroll: Wallet,
  clientVisits: MapPin,
  events: Cake,
  ess: Receipt,
  loans: Landmark,
  pipeline: Briefcase,
  projects: FolderKanban,
  estimates: FilePlus,
  tickets: Ticket,
  invoices: IndianRupee,
  expenses: Receipt,
  compliance: ShieldCheck,
};

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const {
    currentUser,
    setIsSignedOut,
    activeSuite,
    setActiveSuite,
    subTab,
    setSubTab,
    employees,
    deals,
    invoices,
  } = usePortal();

  const currentTabs =
    activeSuite === 'hrms' ? HRM_TABS : activeSuite === 'crm' ? CRM_TABS : ACCOUNTS_TABS;

  const unpaidCount = invoices.filter((i) => i.status !== 'Paid').length;

  const handleSelectTab = (tabId) => {
    setSubTab(tabId);
    if (onCloseMobile) onCloseMobile();
  };

  const handleSelectSuite = (suiteId) => {
    setActiveSuite(suiteId);
    setSubTab(suiteId === 'hrms' ? 'attendance' : suiteId === 'crm' ? 'pipeline' : 'invoices');
    if (onCloseMobile) onCloseMobile();
  };

  const SidebarInner = () => (
    <div className="flex flex-col justify-between h-full bg-gradient-to-b from-[#07112b] via-[#0c1c45] to-[#081330] text-slate-200 select-none">
      {/* Top Brand Header */}
      <div>
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 p-0.5 shadow-lg shrink-0 flex items-center justify-center">
              <img
                src="/tibe-allianz-logo.png"
                alt="TIBE"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="w-full h-full object-contain rounded-lg bg-white"
              />
              <span className="font-extrabold text-white text-sm">TB</span>
            </div>
            <div className="overflow-hidden">
              <div className="font-extrabold text-white text-sm tracking-tight truncate">
                TIBE Allianz ERP
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-sky-300 truncate">
                Enterprise Suite v2.0
              </div>
            </div>
          </div>
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Quick Suite Switcher inside Sidebar */}
        <div className="px-3.5 pt-4 pb-2">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-1.5 mb-2">
            Enterprise Suites
          </div>
          <div className="grid grid-cols-3 gap-1.5 bg-black/30 p-1 rounded-xl border border-white/10">
            {[
              { id: 'hrms', label: 'HRMS', icon: Users, badge: employees.length },
              { id: 'crm', label: 'CRM', icon: Briefcase, badge: deals.length },
              { id: 'accounts', label: 'Accounts', icon: IndianRupee, badge: unpaidCount },
            ].map((s) => {
              const Icon = s.icon;
              const isSelected = activeSuite === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => handleSelectSuite(s.id)}
                  className={`relative py-2 px-1.5 rounded-lg text-[11px] font-extrabold flex flex-col items-center gap-1 transition ${
                    isSelected ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="sidebarSuiteHighlight"
                      className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-md"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5 text-sky-300" />
                  <span className="relative z-10">{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Suite Sub-Navigation Tabs with Framer Motion Pill */}
        <nav className="px-3.5 py-2 space-y-1 overflow-y-auto max-h-[calc(100vh-290px)]">
          <div className="px-1.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>{activeSuite.toUpperCase()} Modules</span>
            <span className="text-sky-400 font-mono">{currentTabs.length} Tabs</span>
          </div>

          {currentTabs.map((tab) => {
            const Icon = TAB_ICONS[tab.id] || Sparkles;
            const isSelected = subTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectTab(tab.id)}
                className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-colors ${
                  isSelected
                    ? 'text-white font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 font-medium'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="sidebarActiveTabPill"
                    className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-indigo-600/90 to-blue-700/90 rounded-xl shadow-lg border border-sky-400/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5 truncate">
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-white/5 text-sky-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate">{tab.label}</span>
                </span>
                <span
                  className={`relative z-10 text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-black/25 text-sky-200' : 'text-slate-400'
                  }`}
                >
                  {tab.step}
                </span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Logged-In User Card */}
      <div className="p-4 border-t border-white/10 bg-black/30 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-400 to-blue-600 text-slate-950 font-extrabold flex items-center justify-center text-xs shadow-md shrink-0">
            {currentUser.initials}
          </div>
          <div className="overflow-hidden">
            <div className="text-xs font-extrabold text-white truncate">{currentUser.name}</div>
            <div className="text-[11px] text-sky-300 truncate">{currentUser.title}</div>
            <div className="text-[10px] text-emerald-400 font-semibold truncate">
              ● {currentUser.department}
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsSignedOut(true)}
          className="w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-rose-600/80 text-slate-200 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition"
        >
          <LogOut className="w-3.5 h-3.5" /> Sign Out / Switch User
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col z-30 shadow-2xl">
        <SidebarInner />
      </aside>

      {/* Mobile Slide-Out Sidebar Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 32 }}
              className="fixed top-0 left-0 bottom-0 w-72 z-50 shadow-2xl lg:hidden"
            >
              <SidebarInner />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}