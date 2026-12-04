import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Search,
  ShieldCheck,
  Clock,
  CheckCircle2,
  MapPin,
  Plus,
  UserCheck,
  Wallet,
  RefreshCw,
  CalendarPlus,
  Receipt,
  PlayCircle,
  Radio,
  CheckCircle,
  Printer,
  X,
  Sparkles,
  ArrowRight,
  Navigation,
  Cake,
  CheckSquare,
  Square,
  CreditCard,
  Eye,
  Menu,
  FileCheck2,
  Laptop,
  PhoneCall,
  Building2,
  ChevronRight,
  SlidersHorizontal,
} from 'lucide-react';
import { ROLE_CONFIG, INITIAL_DATA } from './data/mockData';

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.2, ease: 'easeOut' },
};

const HRMS_MODULES = [
  {
    id: 'attendance',
    step: '01',
    shortLabel: 'Geo-Fence & Attendance',
    sub: '100m HQ & Regularization',
    icon: Navigation,
    accent: 'text-blue-600 bg-blue-50',
  },
  {
    id: 'visits',
    step: '02',
    shortLabel: 'Client Visits & Work Log',
    sub: 'Field Check-In & Reports',
    icon: MapPin,
    accent: 'text-emerald-600 bg-emerald-50',
  },
  {
    id: 'ess',
    step: '03',
    shortLabel: 'Leaves & GL Claims',
    sub: 'CL/PL & Travel Bills',
    icon: CalendarPlus,
    accent: 'text-amber-600 bg-amber-50',
  },
  {
    id: 'payroll',
    step: '04',
    shortLabel: '6-Step Payroll & Payslips',
    sub: 'Batch Run & Salary PDF',
    icon: Wallet,
    accent: 'text-purple-600 bg-purple-50',
  },
  {
    id: 'lifecycle',
    step: '05',
    shortLabel: 'Directory, ID & Exits',
    sub: 'KYC, ID Card & Recovery',
    icon: CreditCard,
    accent: 'text-indigo-600 bg-indigo-50',
  },
];

export default function App() {
  // Primary Navigation & Responsive Drawer State
  const [role, setRole] = useState('admin');
  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard' | 'hrms' | 'phase2'
  const [hrmsTab, setHrmsTab] = useState('attendance'); // 'attendance' | 'visits' | 'ess' | 'payroll' | 'lifecycle'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);

  // Live Brand Theme Switcher
  const [brandTheme, setBrandTheme] = useState('navy');
  const themes = {
    navy: { sidebar: 'bg-[#0b1736]', pill: 'from-blue-600 to-indigo-600' },
    indigo: { sidebar: 'bg-[#1e1b4b]', pill: 'from-indigo-600 to-purple-600' },
    emerald: { sidebar: 'bg-[#064e3b]', pill: 'from-emerald-600 to-teal-600' },
  };

  // Core HRMS States
  const [punchedIn, setPunchedIn] = useState(true);
  const [onClientVisit, setOnClientVisit] = useState(false);
  const [clBalance, setClBalance] = useState(8);
  const [plBalance, setPlBalance] = useState(12);
  const [payrollRun, setPayrollRun] = useState(false);
  const [activeInsightIdx, setActiveInsightIdx] = useState(0);

  // HRMS Collections
  const [syncLogs, setSyncLogs] = useState(INITIAL_DATA.syncLogs || []);
  const [attendanceSnap, setAttendanceSnap] = useState(INITIAL_DATA.attendanceSnapshot);
  const [geoPolicies, setGeoPolicies] = useState(INITIAL_DATA.geoFencePolicies || []);
  const [regRequests, setRegRequests] = useState(INITIAL_DATA.regularizationRequests || []);
  const [clientVisits, setClientVisits] = useState(INITIAL_DATA.clientVisits || []);
  const [hrRequests, setHrRequests] = useState(INITIAL_DATA.hrRequests || []);
  const [payrollSteps, setPayrollSteps] = useState(INITIAL_DATA.payrollWizardSteps || []);
  const [payslips] = useState(INITIAL_DATA.payslips || []);
  const [employees] = useState(INITIAL_DATA.employees || []);
  const [hrLetters] = useState(INITIAL_DATA.hrLetters || []);
  const [exitChecklists, setExitChecklists] = useState(INITIAL_DATA.exitChecklists || []);
  const [complianceList, setComplianceList] = useState(INITIAL_DATA.complianceStatus || []);
  const [selectedIdEmp, setSelectedIdEmp] = useState((INITIAL_DATA.employees || [])[0]);

  // Phase 2 Preview Collections (CRM & Accounts Sync)
  const [deals] = useState(INITIAL_DATA.deals || []);
  const [invoices] = useState(INITIAL_DATA.invoices || []);
  const [expenses, setExpenses] = useState(INITIAL_DATA.expenses || []);

  // Client Visit Form State
  const [visitClient, setVisitClient] = useState('Novatech Solutions');
  const [visitProject, setVisitProject] = useState('Enterprise ERP & Web Portal');
  const [visitPurpose, setVisitPurpose] = useState('Milestone 2 UI Demo & Requirement Sign-Off');
  const [visitSummary, setVisitSummary] = useState('Client reviewed UI screens and approved Phase 1 delivery timeline.');
  const [visitFollowup, setVisitFollowup] = useState('2026-12-10');
  const [visitExpense, setVisitExpense] = useState(650);

  // Modals, Drawers & Notifications
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [previewPayslip, setPreviewPayslip] = useState(null);
  const [previewLetter, setPreviewLetter] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // Modal Form States
  const [newGeo, setNewGeo] = useState({
    locationName: 'TIBE Allianz — Mumbai Client Hub',
    city: 'BKC, Mumbai',
    radiusMeters: 150,
    wfhWeeklyLimit: 2,
    selfieRequired: true,
  });
  const [leaveForm, setLeaveForm] = useState({ type: 'CL', days: 1, reason: 'Personal family work' });
  const [claimForm, setClaimForm] = useState({ category: 'TADA-01', desc: 'Client Visit Cab & Lunch - Andheri', amt: 850 });

  const currentUser = ROLE_CONFIG[role] || ROLE_CONFIG.admin;
  const insightsList = INITIAL_DATA.aiInsights || [];
  const currentInsight = insightsList[activeInsightIdx % Math.max(1, insightsList.length)];

  // Ctrl+K / Alt+K Search Shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey || e.altKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3400);
  };

  const pushLog = (badge, color, text) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSyncLogs((prev) => [{ id: Date.now(), time, badge, color, text }, ...prev]);
  };

  // Unified Navigation Helper
  const openHrmsModule = (tabId) => {
    setActiveView('hrms');
    setHrmsTab(tabId);
    setMobileMenuOpen(false);
  };

  const openTopView = (viewId) => {
    setActiveView(viewId);
    setMobileMenuOpen(false);
  };

  // Derived Metrics
  const presentTotal = attendanceSnap.presentWfo + attendanceSnap.presentWfh + attendanceSnap.onClientVisit;
  const completedPayrollSteps = useMemo(() => payrollSteps.filter((s) => s.completed).length, [payrollSteps]);
  const pendingHrCount = useMemo(
    () => hrRequests.filter((r) => r.status === 'Pending Approval').length + regRequests.filter((r) => r.status === 'Pending').length,
    [hrRequests, regRequests]
  );

  // Instant Search across Employees & HRMS Modules
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const empMatches = employees
      .filter((e) => e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q) || e.id.toLowerCase().includes(q) || e.dept.toLowerCase().includes(q))
      .map((e) => ({
        label: `${e.name} (${e.id})`,
        sub: `${e.role} • ${e.workMode}`,
        action: () => {
          setSelectedEmployee(e);
          setSearchQuery('');
        },
      }));
    const modMatches = HRMS_MODULES.filter((m) => m.shortLabel.toLowerCase().includes(q) || m.sub.toLowerCase().includes(q)).map((m) => ({
      label: `HRMS ${m.step}: ${m.shortLabel}`,
      sub: m.sub,
      action: () => {
        openHrmsModule(m.id);
        setSearchQuery('');
      },
    }));
    return [...empMatches, ...modMatches].slice(0, 6);
  }, [searchQuery, employees]);

  // Handlers
  const handleRoleSwitch = (newRole) => {
    setRole(newRole);
    triggerToast(`Switched RBAC workspace to ${(ROLE_CONFIG[newRole] || ROLE_CONFIG.admin).title}`);
  };

  const handleAddGeoPolicy = (e) => {
    e.preventDefault();
    const policy = {
      id: `GF-0${geoPolicies.length + 1}`,
      locationName: newGeo.locationName,
      city: newGeo.city,
      radiusMeters: Number(newGeo.radiusMeters) || 100,
      captureMode: 'GPS Geo-Fence + Mobile App',
      selfieRequired: newGeo.selfieRequired,
      autoPunchIntervalMin: 15,
      wfhWeeklyLimit: Number(newGeo.wfhWeeklyLimit) || 0,
      gracePeriodMin: 15,
      lateExemptionsPerMonth: 3,
      status: 'Active',
    };
    setGeoPolicies((prev) => [policy, ...prev]);
    setActiveModal(null);
    pushLog('Geo-Fence Policy', 'bg-blue-100 text-blue-800', `Configured ${policy.radiusMeters}m Geo-Fence rule for ${policy.locationName}.`);
    triggerToast('Geo-Fence attendance zone saved!');
  };

  const handleApproveRegularization = (regId) => {
    setRegRequests((prev) => prev.map((r) => (r.id === regId ? { ...r, status: 'Approved' } : r)));
    setAttendanceSnap((prev) => ({
      ...prev,
      lateArrival: Math.max(0, prev.lateArrival - 1),
      presentWfo: prev.presentWfo + 1,
    }));
    pushLog('Attendance Sync', 'bg-emerald-100 text-emerald-800', `Regularization ${regId} approved; payable attendance units updated.`);
    triggerToast('Attendance regularization approved!');
  };

  const handleClientVisitAction = () => {
    if (!onClientVisit) {
      setOnClientVisit(true);
      setAttendanceSnap((prev) => ({
        ...prev,
        onClientVisit: prev.onClientVisit + 1,
        presentWfo: Math.max(0, prev.presentWfo - 1),
      }));
      pushLog('Field Check-In', 'bg-amber-100 text-amber-800', `${currentUser.name} checked in at ${visitClient}. Status: On Client Visit.`);
      triggerToast(`Checked in at ${visitClient}!`);
    } else {
      setOnClientVisit(false);
      setAttendanceSnap((prev) => ({
        ...prev,
        onClientVisit: Math.max(0, prev.onClientVisit - 1),
        presentWfo: prev.presentWfo + 1,
      }));
      const amt = Number(visitExpense) || 0;

      setClientVisits((prev) => [
        {
          id: Date.now(),
          date: '04 Dec 2026 (Just Now)',
          mode: 'On Client Visit',
          employee: currentUser.name,
          client: visitClient,
          project: visitProject,
          summary: visitSummary || visitPurpose,
          synced: amt > 0 ? `Daily Work Report + ₹${amt} Claim` : 'Daily Work Report Updated',
        },
        ...prev,
      ]);

      if (amt > 0) {
        setHrRequests((prev) => [
          {
            id: Date.now() + 1,
            type: 'Travel Claim (TADA-01)',
            employee: currentUser.name,
            detail: `Client Visit Travel — ${visitClient} (Next Follow-Up: ${visitFollowup})`,
            amount: `₹${amt.toLocaleString('en-IN')}`,
            status: 'Queued in Accounts',
          },
          ...prev,
        ]);
        setExpenses((prev) => [
          {
            id: Date.now() + 2,
            category: 'HRMS Client Visit Claim (TADA-01)',
            desc: `${currentUser.name} — Travel to ${visitClient}`,
            amount: amt,
            status: 'Pending Payout',
          },
          ...prev,
        ]);
      }

      pushLog(
        'Visit → Work Log & Claims',
        'bg-emerald-100 text-emerald-800',
        `Completed visit at ${visitClient}; Daily Work Report updated${amt > 0 ? ` & ₹${amt} travel claim added` : ''}.`
      );
      triggerToast('Client visit checked out & synced!');
    }
  };

  const handleApplyLeave = (e) => {
    e.preventDefault();
    const days = Number(leaveForm.days) || 1;
    if (leaveForm.type === 'CL') setClBalance((b) => Math.max(0, b - days));
    else setPlBalance((b) => Math.max(0, b - days));

    setHrRequests((prev) => [
      {
        id: Date.now(),
        type: `${leaveForm.type} Leave`,
        employee: currentUser.name,
        detail: `${days} Day(s) — ${leaveForm.reason}`,
        amount: `${days} Day(s)`,
        status: 'Approved',
      },
      ...prev,
    ]);
    setActiveModal(null);
    pushLog('Leave → Payroll Step 1', 'bg-blue-100 text-blue-800', `${days}d ${leaveForm.type} leave approved & synced with Payroll payable units.`);
    triggerToast('Leave applied & balance updated!');
  };

  const handleSubmitClaim = (e) => {
    e.preventDefault();
    const amt = Number(claimForm.amt) || 500;
    setHrRequests((prev) => [
      {
        id: Date.now(),
        type: `Expense Claim (${claimForm.category})`,
        employee: currentUser.name,
        detail: `${claimForm.desc} (Receipt Attached)`,
        amount: `₹${amt.toLocaleString('en-IN')}`,
        status: 'Queued in Accounts',
      },
      ...prev,
    ]);
    setExpenses((prev) => [
      {
        id: Date.now() + 1,
        category: `HRMS Reimbursement (${claimForm.category})`,
        desc: `${currentUser.name} — ${claimForm.desc}`,
        amount: amt,
        status: 'Pending Payout',
      },
      ...prev,
    ]);
    setActiveModal(null);
    pushLog('Expense → Payroll Step 4', 'bg-purple-100 text-purple-800', `Reimbursement ₹${amt} (${claimForm.category}) queued for payout.`);
    triggerToast('Expense claim submitted!');
  };

  const togglePayrollStep = (stepNum) => {
    setPayrollSteps((prev) => prev.map((s) => (s.step === stepNum ? { ...s, completed: !s.completed } : s)));
  };

  const handleRunPayroll = () => {
    if (completedPayrollSteps < 6) {
      triggerToast('Verify all 6 Payroll checklist steps before running the batch.');
      return;
    }
    if (payrollRun) {
      triggerToast('December 2026 Payroll is already processed.');
      return;
    }
    setPayrollRun(true);
    pushLog('Payroll Executed', 'bg-emerald-100 text-emerald-800', 'Dec 2026 Payroll (₹6,40,000 for 100 staff) processed; PDF Payslips unlocked.');
    triggerToast('6-Step Payroll processed! Salary Slips are ready.');
  };

  const toggleExitTask = (exitId, taskIdx) => {
    setExitChecklists((prev) =>
      prev.map((ex) => {
        if (ex.id !== exitId) return ex;
        const updatedTasks = ex.tasks.map((t, idx) => (idx === taskIdx ? { ...t, done: !t.done } : t));
        return { ...ex, tasks: updatedTasks };
      })
    );
    triggerToast('Exit clearance task updated!');
  };

  // Reusable Sidebar Content (Rendered in Desktop Sidebar & Mobile Drawer)
  const SidebarContent = () => (
    <div className="flex flex-col justify-between h-full">
      <div>
        {/* Brand Logo */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 flex items-center justify-center font-extrabold text-white text-base shadow-lg shadow-blue-500/30">
              TA
            </div>
            <div>
              <div className="font-bold text-white tracking-tight leading-tight">TIBE Allianz</div>
              <div className="text-[11px] text-sky-300 font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> PeopleOS HRMS Suite
              </div>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
            aria-label="Close Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Sections */}
        <nav className="p-3 space-y-1 text-sm overflow-y-auto">
          <div className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Overview
          </div>
          <button
            onClick={() => openTopView('dashboard')}
            className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
              activeView === 'dashboard' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            {activeView === 'dashboard' && (
              <div className={`absolute inset-0 bg-gradient-to-r ${themes[brandTheme].pill} rounded-xl shadow-md`} />
            )}
            <span className="relative z-10 flex items-center gap-3">
              <LayoutDashboard className="w-4 h-4 text-sky-300" />
              <span>HR Executive Cockpit</span>
            </span>
          </button>

          <div className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>Core HRMS Modules</span>
            {pendingHrCount > 0 && (
              <span className="bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded-full text-[9px]">
                {pendingHrCount} Pending
              </span>
            )}
          </div>

          {HRMS_MODULES.map((mod) => {
            const Icon = mod.icon;
            const isSelected = activeView === 'hrms' && hrmsTab === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => openHrmsModule(mod.id)}
                className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
                  isSelected ? 'text-white font-semibold' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {isSelected && (
                  <div className={`absolute inset-0 bg-gradient-to-r ${themes[brandTheme].pill} rounded-xl shadow-md`} />
                )}
                <span className="relative z-10 flex items-center gap-2.5 truncate">
                  <Icon className="w-4 h-4 shrink-0 text-emerald-300" />
                  <span className="truncate">{mod.shortLabel}</span>
                </span>
                <span className="relative z-10 text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-200">
                  {mod.step}
                </span>
              </button>
            );
          })}

          {/* Phase 2 Preview Link */}
          <div className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Upcoming Integration
          </div>
          <button
            onClick={() => openTopView('phase2')}
            className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
              activeView === 'phase2' ? 'text-white font-semibold' : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {activeView === 'phase2' && (
              <div className={`absolute inset-0 bg-gradient-to-r ${themes[brandTheme].pill} rounded-xl shadow-md`} />
            )}
            <span className="relative z-10 flex items-center gap-2.5 truncate">
              <Briefcase className="w-4 h-4 shrink-0 text-amber-300" />
              <span className="truncate">CRM & Accounts Sync</span>
            </span>
            <span className="relative z-10 text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
              Phase 2
            </span>
          </button>
        </nav>
      </div>

      {/* Bottom Logged-In User Card */}
      <div className="p-4 border-t border-white/10 bg-black/20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold flex items-center justify-center text-xs shadow shrink-0">
            {currentUser.initials}
          </div>
          <div className="overflow-hidden">
            <div className="text-xs font-semibold text-white truncate">{currentUser.name}</div>
            <div className="text-[11px] text-sky-300 truncate">{currentUser.title}</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#f1f5f9]">
      {/* ==================== DESKTOP SIDEBAR ==================== */}
      <aside className={`hidden lg:flex w-64 ${themes[brandTheme].sidebar} text-slate-200 flex-col shrink-0 z-30 shadow-xl transition-colors duration-300`}>
        <SidebarContent />
      </aside>

      {/* ==================== MOBILE SLIDE-OUT SIDEBAR DRAWER ==================== */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className={`fixed top-0 left-0 bottom-0 w-72 ${themes[brandTheme].sidebar} text-slate-200 z-50 shadow-2xl lg:hidden`}
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ==================== MAIN WORKSPACE ==================== */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Control Header */}
        <header className="h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0 z-20">
          {/* Mobile Hamburger + Search */}
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search staff, ID, or HR policy (Ctrl+K)..."
                className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-slate-100/90 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 transition"
              />
              <AnimatePresence>
                {searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute left-0 right-0 mt-1.5 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden z-50"
                  >
                    {searchResults.map((res, i) => (
                      <button
                        key={i}
                        onClick={res.action}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50 transition border-b border-slate-100 last:border-none"
                      >
                        <div className="text-xs font-bold text-slate-900">{res.label}</div>
                        <div className="text-[11px] text-slate-500">{res.sub}</div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2.5">
            {/* 3 Brand Theme Switcher Dots */}
            <div
              className="hidden md:flex items-center gap-1.5 bg-slate-100 px-2.5 py-1.5 rounded-xl border border-slate-200"
              title="Switch Portal Theme"
            >
              <button
                onClick={() => setBrandTheme('navy')}
                className={`w-3.5 h-3.5 rounded-full bg-[#0b1736] transition hover:scale-110 ${
                  brandTheme === 'navy' ? 'ring-2 ring-offset-1 ring-blue-600' : ''
                }`}
              />
              <button
                onClick={() => setBrandTheme('indigo')}
                className={`w-3.5 h-3.5 rounded-full bg-indigo-700 transition hover:scale-110 ${
                  brandTheme === 'indigo' ? 'ring-2 ring-offset-1 ring-indigo-600' : ''
                }`}
              />
              <button
                onClick={() => setBrandTheme('emerald')}
                className={`w-3.5 h-3.5 rounded-full bg-emerald-700 transition hover:scale-110 ${
                  brandTheme === 'emerald' ? 'ring-2 ring-offset-1 ring-emerald-600' : ''
                }`}
              />
            </div>

            {/* RBAC Role View Switcher */}
            <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 px-2.5 py-1.5 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
              <span className="text-xs font-semibold text-blue-900 hidden xl:inline">Role:</span>
              <select
                value={role}
                onChange={(e) => handleRoleSwitch(e.target.value)}
                className="text-xs font-bold text-blue-800 bg-transparent focus:outline-none cursor-pointer max-w-[125px] sm:max-w-none"
              >
                <option value="admin">Super Admin / CEO</option>
                <option value="hr">HR Manager</option>
                <option value="pm">Tech Lead / Manager</option>
                <option value="finance">Payroll & Compliance</option>
                <option value="employee">Employee / Developer</option>
              </select>
            </div>

            {/* Daily Attendance Punch Button */}
            <button
              onClick={() => {
                setPunchedIn(!punchedIn);
                triggerToast(!punchedIn ? 'Geo-Fence Web Clock-In recorded (09:32 AM).' : 'Web Clock-Out recorded (06:35 PM).');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow-sm transition shrink-0 ${
                punchedIn ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-700 hover:bg-slate-800'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{punchedIn ? 'Clocked In (09:32 AM)' : 'Clocked Out'}</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content Canvas */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <AnimatePresence mode="wait">
            {/* ===================================================================== */}
            {/* 1. HR EXECUTIVE COCKPIT (KREDILY + KEKA INSPIRED)                     */}
            {/* ===================================================================== */}
            {activeView === 'dashboard' && (
              <motion.div key="dashboard" {...fadeUp} className="space-y-6">
                {/* Welcome Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-extrabold text-slate-900">
                      Good afternoon, {currentUser.name.split(' ')[0]}
                    </h1>
                    <p className="text-xs text-slate-500">
                      Friday, 04 Dec 2026 • TIBE Allianz Pvt Ltd ({attendanceSnap.totalEmployees} Employees) • Shift: {attendanceSnap.officeHours}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => openHrmsModule('visits')}
                      className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl hover:bg-slate-50 flex items-center gap-1.5 shadow-xs"
                    >
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" /> Field Visit Check-In
                    </button>
                    <button
                      onClick={() => openHrmsModule('payroll')}
                      className="px-3.5 py-2 text-xs font-semibold bg-blue-700 text-white rounded-xl hover:bg-blue-800 flex items-center gap-1.5 shadow-sm"
                    >
                      <PlayCircle className="w-3.5 h-3.5" /> Open 6-Step Payroll
                    </button>
                  </div>
                </div>

                {/* AI HR Insight Banner */}
                {currentInsight && (
                  <div className="bg-gradient-to-r from-[#0b1736] via-blue-900 to-indigo-900 text-white p-4 rounded-2xl shadow-md flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-sky-400/20 text-sky-300 shrink-0 mt-0.5">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                          TIBE PeopleOS Insight • {currentInsight.title}
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-slate-100 mt-0.5">{currentInsight.message}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-auto">
                      <button
                        onClick={() => openHrmsModule('attendance')}
                        className="px-3 py-1.5 bg-white text-blue-950 rounded-xl text-xs font-bold hover:bg-sky-50 transition"
                      >
                        Inspect HRMS →
                      </button>
                      <button
                        onClick={() => setActiveInsightIdx((i) => i + 1)}
                        className="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-semibold text-slate-200"
                      >
                        Next Tip
                      </button>
                    </div>
                  </div>
                )}

                {/* 4 Core HR KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500 uppercase">Today's Workforce</span>
                      <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600"><UserCheck className="w-4 h-4" /></span>
                    </div>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-slate-900">{presentTotal} / {attendanceSnap.totalEmployees}</span>
                      <span className="text-xs font-semibold text-emerald-600">94% Active</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {attendanceSnap.presentWfo} WFO • {attendanceSnap.presentWfh} WFH • {attendanceSnap.onClientVisit} Client Visit
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500 uppercase">Geo-Fence & Shifts</span>
                      <span className="p-2 rounded-xl bg-blue-50 text-blue-600"><Navigation className="w-4 h-4" /></span>
                    </div>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-slate-900">{geoPolicies.length} Zones</span>
                      <span className="text-xs font-semibold text-blue-600">100m HQ Active</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {regRequests.filter((r) => r.status === 'Pending').length} regularization requests pending
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500 uppercase">Dec 2026 Payroll</span>
                      <span className="p-2 rounded-xl bg-purple-50 text-purple-600"><Wallet className="w-4 h-4" /></span>
                    </div>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-slate-900">₹6,40,000</span>
                      <span className="text-xs font-semibold text-purple-600">{completedPayrollSteps}/6 Steps</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {payrollRun ? 'Processed & Payslips Issued' : 'Ready for 6-Step Verification'}
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500 uppercase">Leave & Expense Queue</span>
                      <span className="p-2 rounded-xl bg-amber-50 text-amber-600"><Receipt className="w-4 h-4" /></span>
                    </div>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-slate-900">{hrRequests.length} Items</span>
                      <span className="text-xs font-semibold text-amber-600">CL: {clBalance}d • PL: {plBalance}d</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">GL-coded claims synced to Payroll</p>
                  </div>
                </div>

                {/* Live Attendance Snapshot + 5-Step HRMS Workflow Launcher */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Live Attendance Snapshot */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        Live Attendance Snapshot
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">Live</span>
                      </h2>
                      <button onClick={() => openHrmsModule('attendance')} className="text-xs font-semibold text-blue-700 hover:underline">
                        Configure →
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100">
                        <div className="text-slate-500">On Time (WFO/WFH)</div>
                        <div className="text-lg font-extrabold text-emerald-700 mt-0.5">
                          {attendanceSnap.presentWfo + attendanceSnap.presentWfh}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100">
                        <div className="text-slate-500">On Client Visit</div>
                        <div className="text-lg font-extrabold text-blue-700 mt-0.5">{attendanceSnap.onClientVisit}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-100">
                        <div className="text-slate-500">Late Arrival</div>
                        <div className="text-lg font-extrabold text-amber-700 mt-0.5">{attendanceSnap.lateArrival}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-100">
                        <div className="text-slate-500">On Leave / Absent</div>
                        <div className="text-lg font-extrabold text-rose-700 mt-0.5">
                          {attendanceSnap.onLeave} / {attendanceSnap.absent}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Guided 5-Module HRMS Launcher */}
                  <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-slate-900">Guided HRMS Workflow Launcher</h2>
                      <span className="text-[11px] text-slate-400">Select any stage to open</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {HRMS_MODULES.map((mod) => {
                        const Icon = mod.icon;
                        return (
                          <button
                            key={mod.id}
                            onClick={() => openHrmsModule(mod.id)}
                            className="p-3.5 rounded-xl border border-slate-200/90 hover:border-blue-400 bg-slate-50/60 hover:bg-white transition text-left flex flex-col justify-between gap-2 group shadow-2xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${mod.accent}`}>
                                <Icon className="w-4 h-4" />
                              </span>
                              <span className="text-[10px] font-mono font-bold text-slate-400 group-hover:text-blue-600">
                                STEP {mod.step}
                              </span>
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 group-hover:text-blue-700">{mod.shortLabel}</div>
                              <div className="text-[11px] text-slate-500">{mod.sub}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Statutory Compliance Scorecard + Activity Feed + Celebrations */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Statutory Compliance Status */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-slate-900">Indian Statutory Compliance</h2>
                      <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">PF • ESIC • PT • TDS</span>
                    </div>
                    <div className="space-y-2.5 text-xs">
                      {complianceList.map((c) => (
                        <div key={c.code} className="p-3 rounded-xl border border-slate-200/80 bg-slate-50/60 flex items-center justify-between gap-2">
                          <div>
                            <div className="font-bold text-slate-900">{c.name}</div>
                            <div className="text-slate-500">Due: {c.dueDate} • {c.amount}</div>
                          </div>
                          <button
                            onClick={() => {
                              setComplianceList((prev) => prev.map((x) => (x.code === c.code ? { ...x, status: 'Compliant' } : x)));
                              triggerToast(`${c.code} verified & marked Compliant!`);
                            }}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                              c.status === 'Compliant'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                            }`}
                          >
                            {c.status}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live HRMS Audit & Sync Feed */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                        <RefreshCw className="w-4 h-4 text-blue-600" /> Live HR Workflow Activity
                      </h2>
                      <span className="text-[10px] font-semibold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">Real-Time</span>
                    </div>
                    <div className="space-y-2.5 overflow-y-auto max-h-60 pr-1 text-xs">
                      {syncLogs.map((log) => (
                        <div key={log.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
                          <div className="flex justify-between items-center">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${log.color}`}>{log.badge}</span>
                            <span className="text-[10px] text-slate-400">{log.time}</span>
                          </div>
                          <p className="text-slate-700 leading-snug">{log.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Birthdays & Work Anniversaries */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                    <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <Cake className="w-4 h-4 text-pink-500" /> Birthdays & Anniversaries
                    </h2>
                    <div className="space-y-2.5 text-xs">
                      {(INITIAL_DATA.upcomingCelebrations || []).map((cel, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-800 font-bold flex items-center justify-center text-[11px]">
                              {cel.initials}
                            </div>
                            <div>
                              <div className="font-bold text-slate-900">{cel.name}</div>
                              <div className="text-[11px] text-slate-500">{cel.event} • {cel.date}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => triggerToast(`Sent warm wishes to ${cel.name}!`)}
                            className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg font-semibold hover:bg-blue-100"
                          >
                            Wish
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ===================================================================== */}
            {/* 2. DEDICATED HRMS WORKSPACE (STYLED PILL WORKFLOW BAR + 5 MODULES)    */}
            {/* ===================================================================== */}
            {activeView === 'hrms' && (
              <motion.div key="hrms" {...fadeUp} className="space-y-6">
                {/* HRMS Header & Quick Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-extrabold text-slate-900">Human Resource Management System (HRMS)</h1>
                    <p className="text-xs text-slate-500">
                      End-to-end attendance geo-fencing, field client visits, leave/expense approvals, 6-step payroll & employee lifecycle
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setActiveModal('newGeo')}
                      className="px-3 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 flex items-center gap-1.5 shadow-2xs"
                    >
                      <Navigation className="w-3.5 h-3.5 text-blue-600" /> + Geo-Fence Zone
                    </button>
                    <button
                      onClick={() => setActiveModal('applyLeave')}
                      className="px-3 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 flex items-center gap-1.5 shadow-2xs"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 text-emerald-600" /> Apply Leave
                    </button>
                    <button
                      onClick={() => setActiveModal('submitClaim')}
                      className="px-3 py-2 text-xs font-semibold bg-blue-700 text-white rounded-xl hover:bg-blue-800 flex items-center gap-1.5 shadow-sm"
                    >
                      <Receipt className="w-3.5 h-3.5" /> + Expense Claim
                    </button>
                  </div>
                </div>

                {/* STYLED 5-STEP PILL WORKFLOW BAR (Replaces Plain Unstyled Links) */}
                <div className="bg-white p-2 rounded-2xl border border-slate-200/90 shadow-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                    {HRMS_MODULES.map((tab) => {
                      const Icon = tab.icon;
                      const isActive = hrmsTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setHrmsTab(tab.id)}
                          className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 ${
                            isActive
                              ? 'bg-gradient-to-r from-blue-50 to-indigo-50/80 border-blue-400 shadow-xs ring-1 ring-blue-400/30'
                              : 'bg-slate-50/60 border-transparent hover:bg-slate-100/80 hover:border-slate-200'
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs ${
                              isActive ? 'bg-blue-700 text-white shadow-xs' : tab.accent
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="overflow-hidden">
                            <div className="flex items-center gap-1.5">
                              <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-blue-700' : 'text-slate-400'}`}>
                                {tab.step}
                              </span>
                              <span className={`text-xs font-bold truncate ${isActive ? 'text-blue-950' : 'text-slate-700'}`}>
                                {tab.shortLabel}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">{tab.sub}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* ==================== MODULE 01: GEO-FENCE & ATTENDANCE POLICIES ==================== */}
                {hrmsTab === 'attendance' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {geoPolicies.map((gp) => (
                        <div key={gp.id} className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[10px] font-bold uppercase bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                                {gp.id} • {gp.captureMode}
                              </span>
                              <h3 className="text-sm font-bold text-slate-900 mt-1">{gp.locationName}</h3>
                              <p className="text-xs text-slate-500">{gp.city}</p>
                            </div>
                            <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 shrink-0">
                              {gp.radiusMeters}m Radius
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100 text-xs text-slate-600">
                            <div className="p-2 rounded-lg bg-slate-50">
                              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Selfie Check</span>
                              <b className="text-slate-800">{gp.selfieRequired ? 'Mandatory (1st Punch)' : 'Optional'}</b>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-50">
                              <span className="text-slate-400 block text-[10px] uppercase font-semibold">GPS Ping Interval</span>
                              <b className="text-slate-800">Every {gp.autoPunchIntervalMin} mins</b>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-50">
                              <span className="text-slate-400 block text-[10px] uppercase font-semibold">WFH Allowance</span>
                              <b className="text-slate-800">{gp.wfhWeeklyLimit} day(s) / week</b>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-50">
                              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Grace & Exemptions</span>
                              <b className="text-slate-800">{gp.gracePeriodMin}m ({gp.lateExemptionsPerMonth}/mo)</b>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Attendance Regularization Queue */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Attendance Regularization & Late Penalty Waivers</h3>
                          <p className="text-xs text-slate-500">Approving a regularization automatically updates payable units in Payroll Step 1</p>
                        </div>
                        <button
                          onClick={() => openHrmsModule('visits')}
                          className="text-xs font-semibold text-blue-700 hover:underline flex items-center gap-1"
                        >
                          Next: Client Visits <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b">
                              <th className="p-2.5">Employee</th>
                              <th className="p-2.5">Date</th>
                              <th className="p-2.5">Discrepancy</th>
                              <th className="p-2.5">Requested Log</th>
                              <th className="p-2.5">Status</th>
                              <th className="p-2.5">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {regRequests.map((r) => (
                              <tr key={r.id} className="hover:bg-slate-50/70">
                                <td className="p-2.5 font-bold text-slate-900">{r.employee} ({r.empId})</td>
                                <td className="p-2.5">{r.date}</td>
                                <td className="p-2.5 text-slate-600">{r.issue}</td>
                                <td className="p-2.5 font-medium">{r.requestedTime}</td>
                                <td className="p-2.5">
                                  <span
                                    className={`px-2 py-0.5 rounded-full font-semibold ${
                                      r.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                    }`}
                                  >
                                    {r.status}
                                  </span>
                                </td>
                                <td className="p-2.5">
                                  {r.status === 'Pending' ? (
                                    <button
                                      onClick={() => handleApproveRegularization(r.id)}
                                      className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700"
                                    >
                                      Approve & Sync
                                    </button>
                                  ) : (
                                    <span className="text-emerald-700 font-semibold">✓ Synced</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* ==================== MODULE 02: FIELD CLIENT VISITS & DAILY WORK REPORT ==================== */}
                {hrmsTab === 'visits' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Field Client Visit Check-In/Out Form */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3 text-xs">
                      <div className="flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-900">Field Client Visit Console</h2>
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                            onClientVisit ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {onClientVisit ? `On Visit: ${visitClient}` : 'In Office (WFO)'}
                        </span>
                      </div>
                      <p className="text-slate-500">
                        Check in at a client location and log your outcome on check-out to auto-update your <b>Daily Work Report</b> and <b>Travel Claim</b>.
                      </p>

                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Client Organization</label>
                        <select
                          value={visitClient}
                          onChange={(e) => setVisitClient(e.target.value)}
                          className="w-full p-2 border border-slate-300 rounded-xl bg-slate-50"
                        >
                          <option value="Novatech Solutions">Novatech Solutions (Mumbai)</option>
                          <option value="TechMatrix India Pvt Ltd">TechMatrix India Pvt Ltd (Pune)</option>
                          <option value="DataPro Retail Systems">DataPro Retail Systems (Thane)</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Project / Engagement</label>
                        <select
                          value={visitProject}
                          onChange={(e) => setVisitProject(e.target.value)}
                          className="w-full p-2 border border-slate-300 rounded-xl bg-slate-50"
                        >
                          <option value="Enterprise ERP & Web Portal">Enterprise ERP & Web Portal</option>
                          <option value="Mobile Field App v2.0">Mobile Field App v2.0</option>
                          <option value="Annual AMC & Cloud Support">Annual AMC & Cloud Support</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Visit Purpose</label>
                        <input
                          type="text"
                          value={visitPurpose}
                          onChange={(e) => setVisitPurpose(e.target.value)}
                          className="w-full p-2 border border-slate-300 rounded-xl"
                        />
                      </div>

                      {onClientVisit && (
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl space-y-2">
                          <div className="text-[11px] font-bold text-blue-900 flex items-center gap-1.5">
                            <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" /> Checked In — Enter Meeting Summary:
                          </div>
                          <textarea
                            rows={2}
                            value={visitSummary}
                            onChange={(e) => setVisitSummary(e.target.value)}
                            className="w-full p-2 border border-blue-200 rounded-lg bg-white"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[10px] font-semibold text-slate-600">Next Follow-Up</label>
                              <input type="date" value={visitFollowup} onChange={(e) => setVisitFollowup(e.target.value)} className="w-full p-1.5 border rounded bg-white" />
                            </div>
                            <div>
                              <label className="text-[10px] font-semibold text-slate-600">Travel Claim (₹)</label>
                              <input type="number" value={visitExpense} onChange={(e) => setVisitExpense(e.target.value)} className="w-full p-1.5 border rounded bg-white" />
                            </div>
                          </div>
                        </div>
                      )}

                      <button
                        onClick={handleClientVisitAction}
                        className={`w-full py-2.5 rounded-xl font-semibold text-white flex items-center justify-center gap-1.5 shadow-xs ${
                          onClientVisit ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-700 hover:bg-blue-800'
                        }`}
                      >
                        {onClientVisit ? <CheckCircle className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                        <span>{onClientVisit ? 'Complete Check-Out & Sync Report' : 'Start Client Visit Check-In'}</span>
                      </button>
                    </div>

                    {/* Auto-Compiled Daily Work Reports Table */}
                    <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Auto-Compiled Daily Work Reports & Field Logs</h3>
                          <p className="text-xs text-slate-500">Every field check-out automatically logs here without manual spreadsheet entry</p>
                        </div>
                        <button
                          onClick={() => openHrmsModule('ess')}
                          className="text-xs font-semibold text-blue-700 hover:underline flex items-center gap-1"
                        >
                          Next: Leaves & Claims <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b">
                              <th className="p-2.5">Date & Employee</th>
                              <th className="p-2.5">Client & Project</th>
                              <th className="p-2.5">Work Outcome</th>
                              <th className="p-2.5">Auto-Sync Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {clientVisits.map((v) => (
                              <tr key={v.id} className="hover:bg-slate-50/70">
                                <td className="p-2.5">
                                  <div className="font-bold text-slate-900">{v.date}</div>
                                  <div className="text-slate-500">{v.employee || 'Sumit Gopanwar'}</div>
                                </td>
                                <td className="p-2.5">
                                  <div className="font-bold text-slate-800">{v.client}</div>
                                  <div className="text-slate-500">{v.project}</div>
                                </td>
                                <td className="p-2.5 text-slate-700">{v.summary}</td>
                                <td className="p-2.5">
                                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-semibold">
                                    {v.synced}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* ==================== MODULE 03: LEAVES & GL-CODED EXPENSE CLAIMS ==================== */}
                {hrmsTab === 'ess' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="text-xs text-slate-500 font-medium">Casual Leave (CL) Balance</div>
                        <div className="text-2xl font-extrabold text-blue-700 mt-1">{clBalance} Days</div>
                      </div>
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="text-xs text-slate-500 font-medium">Privilege Leave (PL) Balance</div>
                        <div className="text-2xl font-extrabold text-emerald-700 mt-1">{plBalance} Days</div>
                      </div>
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="text-xs text-slate-500 font-medium">Daily Conveyance / Meal Limit</div>
                        <div className="text-2xl font-extrabold text-slate-800 mt-1">₹1,500 / day</div>
                      </div>
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="text-xs text-slate-500 font-medium">GL Expense Categories</div>
                        <div className="text-2xl font-extrabold text-amber-600 mt-1">{(INITIAL_DATA.expenseCategories || []).length} Codes</div>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Employee Leaves & GL-Coded Expense Claims</h3>
                          <p className="text-xs text-slate-500">Approved claims automatically flow into Payroll Step 4</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setActiveModal('applyLeave')}
                            className="px-3 py-1.5 text-xs font-semibold bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100"
                          >
                            + Apply Leave
                          </button>
                          <button
                            onClick={() => setActiveModal('submitClaim')}
                            className="px-3 py-1.5 text-xs font-semibold bg-amber-50 text-amber-800 rounded-lg hover:bg-amber-100"
                          >
                            + Submit Claim
                          </button>
                          <button
                            onClick={() => openHrmsModule('payroll')}
                            className="text-xs font-semibold text-blue-700 hover:underline flex items-center gap-1 ml-2"
                          >
                            Next: 6-Step Payroll <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b">
                              <th className="p-2.5">Category / GL Code</th>
                              <th className="p-2.5">Employee</th>
                              <th className="p-2.5">Details & Receipt</th>
                              <th className="p-2.5">Amount / Days</th>
                              <th className="p-2.5">Status</th>
                              <th className="p-2.5">Manager Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {hrRequests.map((r) => (
                              <tr key={r.id} className="hover:bg-slate-50/70">
                                <td className="p-2.5 font-bold text-slate-800">{r.type}</td>
                                <td className="p-2.5">{r.employee}</td>
                                <td className="p-2.5 text-slate-600">{r.detail}</td>
                                <td className="p-2.5 font-bold">{r.amount}</td>
                                <td className="p-2.5">
                                  <span
                                    className={`px-2 py-0.5 rounded-full font-semibold ${
                                      r.status === 'Approved' || r.status.includes('Queued')
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : 'bg-amber-100 text-amber-800'
                                    }`}
                                  >
                                    {r.status}
                                  </span>
                                </td>
                                <td className="p-2.5">
                                  {r.status === 'Pending Approval' ? (
                                    <button
                                      onClick={() => {
                                        setHrRequests((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: 'Approved' } : x)));
                                        triggerToast('Request approved & synced to Payroll!');
                                      }}
                                      className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700"
                                    >
                                      Approve
                                    </button>
                                  ) : (
                                    <span className="text-emerald-700 font-semibold">✓ Synced</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* ==================== MODULE 04: 6-STEP PAYROLL WIZARD & PAYSLIP PDF ==================== */}
                {hrmsTab === 'payroll' && (
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <h2 className="text-sm font-bold text-slate-900">6-Step Guided Payroll Run Wizard (December 2026)</h2>
                          <p className="text-xs text-slate-500">Verify all 6 pre-payroll checks before executing salary disbursement</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                            {completedPayrollSteps} / 6 Steps Verified
                          </span>
                          <button
                            onClick={handleRunPayroll}
                            className={`px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-sm transition ${
                              payrollRun ? 'bg-slate-600' : 'bg-emerald-600 hover:bg-emerald-700'
                            }`}
                          >
                            <PlayCircle className="w-4 h-4" />
                            <span>{payrollRun ? 'Dec 2026 Payroll Processed ✓' : 'Execute Payroll Batch (₹6,40,000)'}</span>
                          </button>
                        </div>
                      </div>

                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-blue-600 to-emerald-500 h-full transition-all duration-300"
                          style={{ width: `${(completedPayrollSteps / 6) * 100}%` }}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                        {payrollSteps.map((st) => (
                          <button
                            key={st.step}
                            onClick={() => togglePayrollStep(st.step)}
                            className={`p-3.5 rounded-xl border text-left transition flex items-start gap-3 ${
                              st.completed ? 'bg-emerald-50/50 border-emerald-200' : 'bg-slate-50 border-slate-200 hover:border-blue-300'
                            }`}
                          >
                            {st.completed ? (
                              <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            ) : (
                              <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            )}
                            <div>
                              <div className="font-bold text-slate-900">
                                Step {st.step}: {st.title}
                              </div>
                              <div className="text-slate-500 mt-0.5">{st.subtitle}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Printable Salary Slips Table */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Employee Salary Slips & Statutory Deductions</h3>
                          <p className="text-xs text-slate-500">Click <b>View Payslip PDF</b> to preview and print an isolated A4 salary slip</p>
                        </div>
                        <button
                          onClick={() => openHrmsModule('lifecycle')}
                          className="text-xs font-semibold text-blue-700 hover:underline flex items-center gap-1"
                        >
                          Next: Directory & ID Studio <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b">
                              <th className="p-2.5">Employee</th>
                              <th className="p-2.5">PAN / UAN</th>
                              <th className="p-2.5">Gross Earnings</th>
                              <th className="p-2.5">EPF + PT + TDS</th>
                              <th className="p-2.5">Net Take-Home</th>
                              <th className="p-2.5">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {payslips.map((ps) => {
                              const gross = ps.earnings.basic + ps.earnings.hra + ps.earnings.specialAllowance;
                              const totalDed = ps.deductions.epf + ps.deductions.professionalTax + ps.deductions.tds;
                              return (
                                <tr key={ps.empId} className="hover:bg-slate-50/70">
                                  <td className="p-2.5">
                                    <div className="font-bold text-slate-900">{ps.name} ({ps.empId})</div>
                                    <div className="text-slate-500">{ps.role}</div>
                                  </td>
                                  <td className="p-2.5 text-slate-600">PAN: {ps.pan}<div className="text-[11px]">UAN: {ps.uan}</div></td>
                                  <td className="p-2.5 font-semibold">₹{gross.toLocaleString('en-IN')}</td>
                                  <td className="p-2.5 text-rose-600 font-semibold">− ₹{totalDed.toLocaleString('en-IN')}</td>
                                  <td className="p-2.5 font-extrabold text-emerald-700">₹{ps.netPay.toLocaleString('en-IN')}</td>
                                  <td className="p-2.5">
                                    <button
                                      onClick={() => setPreviewPayslip(ps)}
                                      className="px-3 py-1.5 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 flex items-center gap-1"
                                    >
                                      <Eye className="w-3.5 h-3.5" /> View Payslip PDF
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* ==================== MODULE 05: DIRECTORY, ID STUDIO, LETTERS & EXIT CHECKLIST ==================== */}
                {hrmsTab === 'lifecycle' && (
                  <div className="space-y-6">
                    {/* Employee Directory Table (Click any employee to open 360° Drawer) */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Employee Directory, Work Mode & IT Assets</h3>
                          <p className="text-xs text-slate-500">Click any employee name to open their full 360° HR Profile Drawer</p>
                        </div>
                        <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg">
                          {employees.length} Key Profiles Shown
                        </span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b">
                              <th className="p-2.5">Employee (Click for 360°)</th>
                              <th className="p-2.5">Role & Dept</th>
                              <th className="p-2.5">Work Mode</th>
                              <th className="p-2.5">Digital KYC</th>
                              <th className="p-2.5">Assigned Hardware & Access</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {employees.map((e) => (
                              <tr key={e.id} className="hover:bg-blue-50/40 transition">
                                <td className="p-2.5">
                                  <button
                                    onClick={() => setSelectedEmployee(e)}
                                    className="font-bold text-blue-800 hover:underline text-left"
                                  >
                                    {e.name}
                                  </button>
                                  <div className="text-slate-400">{e.id} • Mgr: {e.manager}</div>
                                </td>
                                <td className="p-2.5">
                                  <div className="font-semibold">{e.role}</div>
                                  <div className="text-slate-500">{e.dept}</div>
                                </td>
                                <td className="p-2.5">
                                  <span
                                    className={`px-2 py-0.5 rounded-full font-semibold ${
                                      e.workMode.includes('Field') ? 'bg-amber-100 text-amber-800' : 'bg-blue-50 text-blue-700'
                                    }`}
                                  >
                                    {e.workMode}
                                  </span>
                                </td>
                                <td className="p-2.5">
                                  <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-semibold">{e.kyc}</span>
                                </td>
                                <td className="p-2.5 text-slate-600">{e.assets}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Bottom Grid: ID Card Studio + Offboarding Checklist & HR Letters */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Digital ID Studio */}
                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                            <CreditCard className="w-4 h-4 text-blue-600" /> Digital ID Studio
                          </h3>
                          <select
                            value={selectedIdEmp?.id || ''}
                            onChange={(e) => setSelectedIdEmp(employees.find((emp) => emp.id === e.target.value) || employees[0])}
                            className="text-xs border rounded-lg px-2 py-1 bg-slate-50 font-semibold"
                          >
                            {employees.map((e) => (
                              <option key={e.id} value={e.id}>{e.name}</option>
                            ))}
                          </select>
                        </div>

                        {selectedIdEmp && (
                          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-white">
                            <div className="bg-gradient-to-r from-[#0b1736] to-blue-800 p-4 text-white text-center">
                              <div className="text-xs font-extrabold tracking-widest uppercase">TIBE ALLIANZ PVT LTD</div>
                              <div className="text-[10px] text-sky-300">Kopar Khairane, Navi Mumbai</div>
                            </div>
                            <div className="p-4 text-center space-y-2 text-xs">
                              <div className="w-14 h-14 mx-auto rounded-full bg-blue-100 text-blue-900 font-extrabold text-base flex items-center justify-center border-2 border-blue-600">
                                {selectedIdEmp.name.split(' ').map((n) => n[0]).join('')}
                              </div>
                              <div>
                                <div className="text-sm font-extrabold text-slate-900">{selectedIdEmp.name}</div>
                                <div className="text-blue-700 font-semibold">{selectedIdEmp.role}</div>
                              </div>
                              <div className="bg-slate-50 p-2.5 rounded-xl text-left space-y-1 text-[11px] border">
                                <div><b>Employee ID:</b> {selectedIdEmp.id}</div>
                                <div><b>Department:</b> {selectedIdEmp.dept}</div>
                                <div><b>Blood Group:</b> {selectedIdEmp.bloodGroup}</div>
                                <div><b>Emergency:</b> {selectedIdEmp.emergencyContact}</div>
                              </div>
                            </div>
                          </div>
                        )}

                        <button
                          onClick={() => triggerToast(`Digital ID Card exported for ${selectedIdEmp?.name}!`)}
                          className="w-full py-2 bg-blue-700 text-white rounded-xl text-xs font-semibold hover:bg-blue-800"
                        >
                          Download Printable ID Card
                        </button>
                      </div>

                      {/* Exit Task Checklist & HR Letters */}
                      <div className="lg:col-span-2 space-y-6">
                        {exitChecklists.map((ex) => {
                          const doneCount = ex.tasks.filter((t) => t.done).length;
                          return (
                            <div key={ex.id} className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <span className="text-[10px] font-bold uppercase bg-rose-100 text-rose-700 px-2 py-0.5 rounded">
                                    Offboarding & Asset Recovery
                                  </span>
                                  <h3 className="text-sm font-bold text-slate-900 mt-1">
                                    {ex.employee} — {ex.role}
                                  </h3>
                                  <p className="text-xs text-slate-500">Last Working Day: {ex.lastWorkingDay}</p>
                                </div>
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                                    doneCount === ex.tasks.length ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                  }`}
                                >
                                  {doneCount} / {ex.tasks.length} Tasks Cleared
                                </span>
                              </div>

                              <div className="space-y-2 text-xs">
                                {ex.tasks.map((t, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => toggleExitTask(ex.id, idx)}
                                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between gap-3 transition ${
                                      t.done ? 'bg-emerald-50/50 border-emerald-200' : 'bg-slate-50 border-slate-200 hover:border-blue-300'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2.5">
                                      {t.done ? (
                                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                                      ) : (
                                        <Square className="w-4 h-4 text-slate-400 shrink-0" />
                                      )}
                                      <div>
                                        <div className={`font-bold ${t.done ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                                          {t.task}
                                        </div>
                                        <div className="text-[11px] text-slate-500">Owner: {t.owner}</div>
                                      </div>
                                    </div>
                                    <span className="text-[10px] font-semibold bg-white border px-2 py-0.5 rounded shrink-0">
                                      {t.trigger}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          );
                        })}

                        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                          <h3 className="text-sm font-bold text-slate-900 mb-3">HR Letters & E-Signed Certificates</h3>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs">
                              <thead>
                                <tr className="bg-slate-100 text-slate-600 border-b">
                                  <th className="p-2">Letter ID</th>
                                  <th className="p-2">Document Title</th>
                                  <th className="p-2">Employee</th>
                                  <th className="p-2">Status</th>
                                  <th className="p-2">Action</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {hrLetters.map((ltr) => (
                                  <tr key={ltr.id}>
                                    <td className="p-2 font-bold text-blue-700">{ltr.id}</td>
                                    <td className="p-2 font-semibold">{ltr.title}</td>
                                    <td className="p-2">{ltr.employee}</td>
                                    <td className="p-2">
                                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">{ltr.status}</span>
                                    </td>
                                    <td className="p-2">
                                      <button
                                        onClick={() => setPreviewLetter(ltr)}
                                        className="px-2.5 py-1 border border-slate-300 rounded-lg font-semibold hover:bg-slate-50"
                                      >
                                        Preview Letter
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* ===================================================================== */}
            {/* 3. PHASE 2 PREVIEW (CRM & ACCOUNTS SYNC ROADMAP)                      */}
            {/* ===================================================================== */}
            {activeView === 'phase2' && (
              <motion.div key="phase2" {...fadeUp} className="space-y-6">
                <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-amber-200 text-amber-900 px-2 py-0.5 rounded">
                      Phase 2 Integration Preview
                    </span>
                    <h1 className="text-lg font-bold text-slate-900 mt-1">CRM & Accounts Auto-Sync Readiness</h1>
                    <p className="text-xs text-slate-600">
                      Once the HRMS module above is approved, these CRM & Accounts endpoints connect automatically to your HRMS data.
                    </p>
                  </div>
                  <button
                    onClick={() => openHrmsModule('attendance')}
                    className="px-4 py-2 bg-blue-700 text-white rounded-xl text-xs font-bold hover:bg-blue-800"
                  >
                    ← Back to Primary HRMS Suite
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
                    <div className="font-bold text-sm text-slate-900">CRM Clients Linked ({deals.length})</div>
                    <p className="text-slate-600">
                      Field visits logged in <b>HRMS Step 02</b> automatically feed client timelines for Novatech Solutions, TechMatrix India, and DataPro Retail.
                    </p>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
                    <div className="font-bold text-sm text-slate-900">Accounts Payout Queue ({expenses.length})</div>
                    <p className="text-slate-600">
                      Travel claims from <b>HRMS Step 03</b> and monthly salary runs from <b>HRMS Step 04</b> queue directly for Finance disbursement.
                    </p>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2">
                    <div className="font-bold text-sm text-slate-900">GST Invoices Ready ({invoices.length})</div>
                    <p className="text-slate-600">
                      18% GST billing and statutory challans (EPF, ESIC, PT, TDS) stay aligned with active project deliverables.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* ==================== 360° EMPLOYEE PROFILE SLIDE-OVER DRAWER ==================== */}
      <AnimatePresence>
        {selectedEmployee && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEmployee(null)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl z-50 flex flex-col"
            >
              <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                    360° Employee Profile • {selectedEmployee.id}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 mt-1">{selectedEmployee.name}</h2>
                  <p className="text-xs text-slate-500">
                    {selectedEmployee.role} • {selectedEmployee.dept}
                  </p>
                </div>
                <button onClick={() => setSelectedEmployee(null)} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto flex-1 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="text-slate-400 text-[10px] uppercase font-bold">Monthly CTC</div>
                    <div className="text-base font-extrabold text-slate-900 mt-0.5">
                      ₹{(selectedEmployee.monthlySalary || 45000).toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="text-slate-400 text-[10px] uppercase font-bold">Reporting Manager</div>
                    <div className="text-sm font-bold text-blue-700 mt-0.5">{selectedEmployee.manager}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 space-y-2">
                  <div className="font-bold text-slate-800 flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600" /> Attendance & Geo-Fence Mode
                  </div>
                  <div className="text-slate-600">{selectedEmployee.workMode}</div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 space-y-2">
                  <div className="font-bold text-slate-800 flex items-center gap-1.5">
                    <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" /> Digital KYC & Compliance
                  </div>
                  <div className="text-emerald-700 font-semibold">{selectedEmployee.kyc}</div>
                  <div className="text-slate-500">Blood Group: {selectedEmployee.bloodGroup} • Emergency: {selectedEmployee.emergencyContact}</div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 space-y-2">
                  <div className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Laptop className="w-3.5 h-3.5 text-indigo-600" /> Assigned IT Hardware & Access
                  </div>
                  <div className="text-slate-600">{selectedEmployee.assets}</div>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedIdEmp(selectedEmployee);
                      setSelectedEmployee(null);
                      openHrmsModule('lifecycle');
                    }}
                    className="flex-1 py-2.5 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800"
                  >
                    Open Digital ID Card
                  </button>
                  <button
                    onClick={() => {
                      const slip = payslips.find((p) => p.empId === selectedEmployee.id) || payslips[0];
                      setSelectedEmployee(null);
                      if (slip) setPreviewPayslip(slip);
                    }}
                    className="flex-1 py-2.5 border border-slate-300 text-slate-800 rounded-xl font-semibold hover:bg-slate-50"
                  >
                    View Payslip PDF
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ==================== PRINTABLE EMPLOYEE PAYSLIP PDF MODAL ==================== */}
      <AnimatePresence>
        {previewPayslip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl"
            >
              <div id="printable-invoice" className="space-y-4 text-xs">
                <div className="flex justify-between items-start border-b pb-4">
                  <div>
                    <div className="text-lg font-extrabold text-blue-900">TIBE ALLIANZ PRIVATE LIMITED</div>
                    <div className="text-slate-500">Kopar Khairane, Navi Mumbai, Maharashtra</div>
                    <div className="text-slate-500">PF Code: MH/THN/0094812 • PT Reg: 2799018241P</div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-bold text-slate-900">SALARY PAYSLIP</div>
                    <div className="font-semibold text-blue-700">{previewPayslip.payMonth}</div>
                    <div className="text-slate-500">Paid Days: {previewPayslip.paidDays} / 31</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border">
                  <div><div className="text-slate-400 text-[10px]">EMPLOYEE NAME</div><div className="font-bold">{previewPayslip.name}</div></div>
                  <div><div className="text-slate-400 text-[10px]">EMP ID / DEPT</div><div className="font-bold">{previewPayslip.empId} • {previewPayslip.department}</div></div>
                  <div><div className="text-slate-400 text-[10px]">PAN / UAN</div><div className="font-bold">{previewPayslip.pan} / {previewPayslip.uan}</div></div>
                  <div><div className="text-slate-400 text-[10px]">BANK A/C</div><div className="font-bold">{previewPayslip.bankAccount}</div></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <table className="w-full text-left border border-slate-200">
                    <thead className="bg-emerald-50 text-emerald-900">
                      <tr><th className="p-2 border-b">Earnings</th><th className="p-2 border-b text-right">Amount (₹)</th></tr>
                    </thead>
                    <tbody>
                      <tr><td className="p-2 border-b">Basic Salary</td><td className="p-2 border-b text-right">₹{previewPayslip.earnings.basic.toLocaleString('en-IN')}</td></tr>
                      <tr><td className="p-2 border-b">House Rent Allowance (HRA)</td><td className="p-2 border-b text-right">₹{previewPayslip.earnings.hra.toLocaleString('en-IN')}</td></tr>
                      <tr><td className="p-2 border-b">Special Allowance</td><td className="p-2 border-b text-right">₹{previewPayslip.earnings.specialAllowance.toLocaleString('en-IN')}</td></tr>
                      <tr className="font-bold bg-slate-50">
                        <td className="p-2">Gross Earnings</td>
                        <td className="p-2 text-right">
                          ₹{(previewPayslip.earnings.basic + previewPayslip.earnings.hra + previewPayslip.earnings.specialAllowance).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <table className="w-full text-left border border-slate-200">
                    <thead className="bg-rose-50 text-rose-900">
                      <tr><th className="p-2 border-b">Statutory Deductions</th><th className="p-2 border-b text-right">Amount (₹)</th></tr>
                    </thead>
                    <tbody>
                      <tr><td className="p-2 border-b">Provident Fund (EPF 12%)</td><td className="p-2 border-b text-right">₹{previewPayslip.deductions.epf.toLocaleString('en-IN')}</td></tr>
                      <tr><td className="p-2 border-b">Maharashtra Professional Tax</td><td className="p-2 border-b text-right">₹{previewPayslip.deductions.professionalTax.toLocaleString('en-IN')}</td></tr>
                      <tr><td className="p-2 border-b">Income Tax (TDS)</td><td className="p-2 border-b text-right">₹{previewPayslip.deductions.tds.toLocaleString('en-IN')}</td></tr>
                      <tr className="font-bold bg-slate-50">
                        <td className="p-2">Total Deductions</td>
                        <td className="p-2 text-right">
                          ₹{(previewPayslip.deductions.epf + previewPayslip.deductions.professionalTax + previewPayslip.deductions.tds).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-3.5 bg-blue-900 text-white rounded-xl flex items-center justify-between">
                  <span className="font-semibold">NET SALARY PAYABLE (CREDITED VIA NEFT)</span>
                  <span className="text-lg font-extrabold">₹{previewPayslip.netPay.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <button onClick={() => setPreviewPayslip(null)} className="px-3 py-1.5 text-xs border rounded-xl">Close</button>
                <button onClick={() => window.print()} className="px-4 py-1.5 text-xs font-semibold bg-blue-700 text-white rounded-xl flex items-center gap-1.5">
                  <Printer className="w-3.5 h-3.5" /> Print / Save Payslip PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== HR LETTER PREVIEW MODAL ==================== */}
      <AnimatePresence>
        {previewLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-xs"
            >
              <div id="printable-invoice" className="space-y-3">
                <div className="border-b pb-3 flex justify-between items-center">
                  <div>
                    <div className="text-base font-extrabold text-blue-900">TIBE ALLIANZ PRIVATE LIMITED</div>
                    <div className="text-slate-500">Ref: {previewLetter.id} • Issued: {previewLetter.issuedDate}</div>
                  </div>
                </div>
                <div className="space-y-2.5 leading-relaxed text-slate-700">
                  <div className="font-bold text-sm text-slate-900 underline">{previewLetter.title}</div>
                  <p>Dear <b>{previewLetter.employee}</b>,</p>
                  <p>
                    This official HR document is issued by <b>TIBE Allianz Private Limited</b> confirming your role, compensation terms, and statutory compliance records in our PeopleOS portal.
                  </p>
                  <p className="pt-3 font-semibold text-slate-900">Authorized Signatory — Human Resources, TIBE Allianz</p>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t">
                <button onClick={() => setPreviewLetter(null)} className="px-3 py-1.5 border rounded-xl">Close</button>
                <button onClick={() => window.print()} className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-semibold">Print Letter</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== ACTION MODALS (GEO-FENCE, LEAVE, CLAIM) ==================== */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl"
            >
              {activeModal === 'newGeo' && (
                <form onSubmit={handleAddGeoPolicy} className="space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-sm">Configure Geo-Fence Attendance Zone</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Office / Client Location Name</label>
                    <input
                      required
                      type="text"
                      value={newGeo.locationName}
                      onChange={(e) => setNewGeo({ ...newGeo, locationName: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-1">City / Area</label>
                      <input
                        type="text"
                        value={newGeo.city}
                        onChange={(e) => setNewGeo({ ...newGeo, city: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Geo-Fence Radius (meters)</label>
                      <input
                        type="number"
                        min={50}
                        max={1000}
                        value={newGeo.radiusMeters}
                        onChange={(e) => setNewGeo({ ...newGeo, radiusMeters: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-1">Max WFH Days / Week</label>
                      <input
                        type="number"
                        min={0}
                        max={5}
                        value={newGeo.wfhWeeklyLimit}
                        onChange={(e) => setNewGeo({ ...newGeo, wfhWeeklyLimit: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-5">
                      <input
                        id="selfieChk"
                        type="checkbox"
                        checked={newGeo.selfieRequired}
                        onChange={(e) => setNewGeo({ ...newGeo, selfieRequired: e.target.checked })}
                      />
                      <label htmlFor="selfieChk" className="font-semibold">Require Selfie Clock-In</label>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 font-semibold bg-blue-700 text-white rounded-xl">Save Geo-Fence</button>
                  </div>
                </form>
              )}

              {activeModal === 'applyLeave' && (
                <form onSubmit={handleApplyLeave} className="space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-sm">Apply for Leave (HRMS Self-Service)</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-1">Leave Type</label>
                      <select
                        value={leaveForm.type}
                        onChange={(e) => setLeaveForm({ ...leaveForm, type: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      >
                        <option value="CL">Casual Leave (CL)</option>
                        <option value="PL">Privilege Leave (PL)</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Number of Days</label>
                      <input
                        type="number"
                        min={1}
                        max={5}
                        value={leaveForm.days}
                        onChange={(e) => setLeaveForm({ ...leaveForm, days: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Reason</label>
                    <input
                      type="text"
                      value={leaveForm.reason}
                      onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 font-semibold bg-blue-700 text-white rounded-xl">Submit Leave</button>
                  </div>
                </form>
              )}

              {activeModal === 'submitClaim' && (
                <form onSubmit={handleSubmitClaim} className="space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-sm">Submit GL-Coded Expense Claim</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Expense Category (GL Code)</label>
                    <select
                      value={claimForm.category}
                      onChange={(e) => setClaimForm({ ...claimForm, category: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    >
                      {(INITIAL_DATA.expenseCategories || []).map((cat) => (
                        <option key={cat.code} value={cat.code}>
                          {cat.code} — {cat.name} (Limit: ₹{cat.dailyLimit})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Expense Description & Bill Ref</label>
                    <input
                      type="text"
                      value={claimForm.desc}
                      onChange={(e) => setClaimForm({ ...claimForm, desc: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Claim Amount (₹)</label>
                    <input
                      type="number"
                      value={claimForm.amt}
                      onChange={(e) => setClaimForm({ ...claimForm, amt: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 font-semibold bg-amber-600 text-white rounded-xl">Submit & Sync</button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== FLOATING TOAST NOTIFICATION ==================== */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-5 right-5 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl text-xs font-medium flex items-center gap-2.5 z-50 border border-slate-700"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}