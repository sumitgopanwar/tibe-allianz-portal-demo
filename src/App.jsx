import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  IndianRupee,
  GitMerge,
  Search,
  ShieldCheck,
  Clock,
  CheckCircle2,
  MapPin,
  Plus,
  UserCheck,
  TrendingUp,
  FileClock,
  Wallet,
  RefreshCw,
  CalendarPlus,
  Receipt,
  PlayCircle,
  Radio,
  CheckCircle,
  FilePlus,
  MinusCircle,
  Printer,
  X,
  History,
  Sparkles,
  ArrowRight,
  Building2,
  Layers,
} from 'lucide-react';
import { ROLE_CONFIG, INITIAL_DATA } from './data/mockData';

const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.24, ease: 'easeOut' },
};

export default function App() {
  // Navigation & RBAC State
  const [role, setRole] = useState('admin');
  const [activeSection, setActiveSection] = useState('dashboard');
  const [hrmsTab, setHrmsTab] = useState('visits');
  const [crmTab, setCrmTab] = useState('pipeline');
  const [pipelineFilter, setPipelineFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Brand Theme Switcher State
  const [brandTheme, setBrandTheme] = useState('navy');
  const themes = {
    navy: {
      sidebar: 'bg-[#0b1736]',
      pill: 'from-blue-600/90 to-indigo-600/80',
    },
    indigo: {
      sidebar: 'bg-[#1e1b4b]',
      pill: 'from-indigo-600/90 to-purple-600/80',
    },
    emerald: {
      sidebar: 'bg-[#064e3b]',
      pill: 'from-emerald-600/90 to-teal-600/80',
    },
  };

  // Operational States
  const [punchedIn, setPunchedIn] = useState(true);
  const [onClientVisit, setOnClientVisit] = useState(false);
  const [clBalance, setClBalance] = useState(8);
  const [plBalance, setPlBalance] = useState(12);
  const [payrollRun, setPayrollRun] = useState(false);
  const [totalIncome, setTotalIncome] = useState(1560000);
  const [totalExpense, setTotalExpense] = useState(875000);

  // Collections
  const [syncLogs, setSyncLogs] = useState(INITIAL_DATA.syncLogs);
  const [clientVisits, setClientVisits] = useState(INITIAL_DATA.clientVisits);
  const [hrRequests, setHrRequests] = useState(INITIAL_DATA.hrRequests);
  const [employees] = useState(INITIAL_DATA.employees);
  const [deals, setDeals] = useState(INITIAL_DATA.deals);
  const [projects, setProjects] = useState(INITIAL_DATA.projects);
  const [amcList] = useState(INITIAL_DATA.amcList);
  const [invoices, setInvoices] = useState(INITIAL_DATA.invoices);
  const [expenses, setExpenses] = useState(INITIAL_DATA.expenses);

  // Client Visit Form State
  const [visitClient, setVisitClient] = useState('Novatech Solutions');
  const [visitProject, setVisitProject] = useState('Enterprise ERP & Web Portal');
  const [visitPurpose, setVisitPurpose] = useState('Milestone 2 UI Demo & Payment Sign-off');
  const [visitSummary, setVisitSummary] = useState('Client approved Milestone 2 screens; requested invoice for ₹1,50,000.');
  const [visitFollowup, setVisitFollowup] = useState('2026-12-10');
  const [visitExpense, setVisitExpense] = useState(650);

  // Drawers, Modals & Toast
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [previewInvoice, setPreviewInvoice] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // Modal Form Inputs
  const [newLead, setNewLead] = useState({ company: '', title: '', pipeline: 'IT Services', value: 350000 });
  const [leaveForm, setLeaveForm] = useState({ type: 'CL', days: 1, reason: 'Personal family work' });
  const [claimForm, setClaimForm] = useState({ desc: 'Client Visit Cab & Lunch - Andheri', amt: 850 });
  const [invoiceForm, setInvoiceForm] = useState({ client: 'Novatech Solutions', project: 'Milestone 2 - Backend API & Dashboard', base: 150000 });
  const [expenseForm, setExpenseForm] = useState({ category: 'Cloud Hosting (AWS)', desc: 'Production Server & DB Hosting', amount: 18500 });

  const currentUser = ROLE_CONFIG[role];

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3400);
  };

  const pushSyncLog = (badge, color, text) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSyncLogs((prev) => [{ id: Date.now(), time, badge, color, text }, ...prev]);
  };

  // Derived KPIs
  const activePipelineSum = useMemo(
    () => deals.filter((d) => d.stage !== 'Won').reduce((sum, d) => sum + d.value, 0),
    [deals]
  );
  const unpaidInvoices = useMemo(() => invoices.filter((i) => i.status !== 'Paid'), [invoices]);
  const receivablesSum = useMemo(() => unpaidInvoices.reduce((sum, i) => sum + i.total, 0), [unpaidInvoices]);
  const pendingPayoutCount = useMemo(() => expenses.filter((e) => e.status !== 'Paid').length, [expenses]);
  const netProfit = totalIncome - totalExpense;

  // Live Search Suggestions
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const empMatches = employees
      .filter((e) => e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q))
      .map((e) => ({ label: e.name, sub: `${e.role} • HRMS`, target: 'hrms' }));
    const dealMatches = deals
      .filter((d) => d.company.toLowerCase().includes(q) || d.title.toLowerCase().includes(q))
      .map((d) => ({ label: d.company, sub: `${d.title} (${d.stage}) • CRM`, target: 'crm' }));
    const invMatches = invoices
      .filter((i) => i.id.toLowerCase().includes(q) || i.client.toLowerCase().includes(q))
      .map((i) => ({ label: `${i.id} — ${i.client}`, sub: `₹${i.total.toLocaleString('en-IN')} (${i.status}) • Accounts`, target: 'accounts' }));
    return [...empMatches, ...dealMatches, ...invMatches].slice(0, 5);
  }, [searchQuery, employees, deals, invoices]);

  // Handlers
  const handleRoleSwitch = (newRole) => {
    setRole(newRole);
    setActiveSection('dashboard');
    triggerToast(`Switched RBAC workspace to ${ROLE_CONFIG[newRole].title}`);
  };

  const handleClientVisitAction = () => {
    if (!onClientVisit) {
      setOnClientVisit(true);
      pushSyncLog('HRMS Live', 'bg-amber-100 text-amber-800', `Checked in at ${visitClient} (${visitProject}). Status: On Client Visit.`);
      triggerToast(`Checked in at ${visitClient}!`);
    } else {
      setOnClientVisit(false);
      const amt = Number(visitExpense) || 0;

      setClientVisits((prev) => [
        {
          id: Date.now(),
          date: '03 Dec 2026 (Just Now)',
          mode: 'On Client Visit',
          client: visitClient,
          project: visitProject,
          summary: visitSummary || visitPurpose,
          synced: amt > 0 ? `CRM Timeline + ₹${amt} Accounts Claim` : 'CRM Timeline + Weekly Report',
        },
        ...prev,
      ]);

      setDeals((prev) =>
        prev.map((d) =>
          d.company === visitClient
            ? { ...d, timeline: [`03 Dec (HRMS Sync): ${visitSummary} (Next Follow-Up: ${visitFollowup})`, ...d.timeline] }
            : d
        )
      );

      if (amt > 0) {
        setExpenses((prev) => [
          {
            id: Date.now() + 1,
            category: 'HRMS Client Visit Claim',
            desc: `${currentUser.name} — Travel to ${visitClient}`,
            amount: amt,
            status: 'Pending Payout',
          },
          ...prev,
        ]);
      }

      pushSyncLog(
        'HRMS → CRM → Accounts',
        'bg-emerald-100 text-emerald-800',
        `Visit at ${visitClient} synced to CRM timeline${amt > 0 ? ` & ₹${amt} claim queued in Accounts` : ''}.`
      );
      triggerToast('Visit synced across HRMS, CRM & Accounts!');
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
    pushSyncLog('HRMS → Payroll', 'bg-blue-100 text-blue-800', `Leave (${days}d ${leaveForm.type}) approved & synced to Payroll.`);
    triggerToast('Leave applied & balance updated!');
  };

  const handleSubmitClaim = (e) => {
    e.preventDefault();
    const amt = Number(claimForm.amt) || 500;
    setHrRequests((prev) => [
      {
        id: Date.now(),
        type: 'Travel Claim',
        employee: currentUser.name,
        detail: claimForm.desc,
        amount: `₹${amt.toLocaleString('en-IN')}`,
        status: 'Queued in Accounts',
      },
      ...prev,
    ]);
    setExpenses((prev) => [
      {
        id: Date.now() + 1,
        category: 'HRMS Reimbursement Sync',
        desc: `${currentUser.name} — ${claimForm.desc}`,
        amount: amt,
        status: 'Pending Payout',
      },
      ...prev,
    ]);
    setActiveModal(null);
    pushSyncLog('HRMS → Accounts', 'bg-purple-100 text-purple-800', `Reimbursement ₹${amt} pushed to Accounts Pending Payouts.`);
    triggerToast('Claim submitted & synced to Accounts!');
  };

  const handleRunPayroll = () => {
    if (payrollRun) {
      triggerToast('December 2026 Payroll is already processed.');
      return;
    }
    setPayrollRun(true);
    const amount = 640000;
    setTotalExpense((prev) => prev + amount);
    setExpenses((prev) => [
      {
        id: Date.now(),
        category: 'HRMS Monthly Payroll',
        desc: 'Dec 2026 Net Salary Disbursement (100 Staff)',
        amount,
        status: 'Paid',
      },
      ...prev,
    ]);
    pushSyncLog('HRMS → Accounts', 'bg-emerald-100 text-emerald-800', 'Dec 2026 Payroll (₹6,40,000) run; PDF payslips sent & P&L updated.');
    triggerToast('Payroll executed & synced to Accounts P&L!');
  };

  const handleAddLead = (e) => {
    e.preventDefault();
    const company = newLead.company.trim() || 'Horizon Tech Pvt Ltd';
    const title = newLead.title.trim() || 'Custom Web Application';
    const value = Number(newLead.value) || 250000;
    setDeals((prev) => [
      {
        id: Date.now(),
        company,
        title,
        pipeline: newLead.pipeline,
        stage: 'New',
        value,
        owner: currentUser.name,
        gstin: '27AABCH8811K1Z0',
        timeline: ['03 Dec: New lead captured in CRM pipeline'],
      },
      ...prev,
    ]);
    setNewLead({ company: '', title: '', pipeline: 'IT Services', value: 350000 });
    setActiveModal(null);
    pushSyncLog('CRM Pipeline', 'bg-blue-100 text-blue-800', `New deal "${title}" (${company}) added to ${newLead.pipeline}.`);
    triggerToast('New lead added to CRM pipeline!');
  };

  const handleAdvanceDeal = (dealId) => {
    const stages = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won'];
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d;
        const idx = stages.indexOf(d.stage);
        if (idx >= stages.length - 1) return d;
        const nextStage = stages[idx + 1];

        if (nextStage === 'Won') {
          setProjects((pPrev) => [
            {
              id: Date.now(),
              name: d.title,
              client: d.company,
              progress: 10,
              milestone: 'Milestone 1: Kickoff & SOW Sign-Off',
              team: 'Sumit G., Sneha I.',
              deadline: '15 Jan 2027',
            },
            ...pPrev,
          ]);
          pushSyncLog(
            'CRM → HRMS & Accounts',
            'bg-emerald-100 text-emerald-800',
            `Deal WON (${d.company})! Auto-created Software Project & signaled Accounts for advance invoice.`
          );
          triggerToast(`Deal WON! Project auto-created for ${d.company}`);
        } else {
          triggerToast(`Moved ${d.company} to ${nextStage}`);
        }

        return {
          ...d,
          stage: nextStage,
          timeline: [`03 Dec: Deal moved to "${nextStage}" stage`, ...d.timeline],
        };
      })
    );
  };

  const handleCompleteMilestone = (projId) => {
    const target = projects.find((p) => p.id === projId);
    if (!target) return;
    setProjects((prev) => prev.map((p) => (p.id === projId ? { ...p, progress: Math.min(100, p.progress + 25) } : p)));
    const invNo = `INV-2026-${107 + invoices.length}`;
    setInvoices((prev) => [
      {
        id: invNo,
        client: target.client,
        project: `${target.name} — Milestone Billing`,
        base: 150000,
        gst: 27000,
        total: 177000,
        status: 'Sent',
      },
      ...prev,
    ]);
    pushSyncLog('CRM → Accounts', 'bg-blue-100 text-blue-800', `Milestone completed for ${target.client}; GST Invoice ${invNo} generated.`);
    triggerToast(`Milestone signed off & Invoice ${invNo} created!`);
  };

  const handleCreateInvoice = (e) => {
    e.preventDefault();
    const base = Number(invoiceForm.base) || 100000;
    const gst = Math.round(base * 0.18);
    const total = base + gst;
    const invNo = `INV-2026-${107 + invoices.length}`;
    setInvoices((prev) => [
      { id: invNo, client: invoiceForm.client, project: invoiceForm.project, base, gst, total, status: 'Sent' },
      ...prev,
    ]);
    setActiveModal(null);
    pushSyncLog('Accounts → CRM', 'bg-purple-100 text-purple-800', `Created GST Invoice ${invNo} (₹${total.toLocaleString('en-IN')}) for ${invoiceForm.client}.`);
    triggerToast(`GST Invoice ${invNo} generated!`);
  };

  const handleMarkInvoicePaid = (invId) => {
    const target = invoices.find((i) => i.id === invId);
    if (!target || target.status === 'Paid') return;
    setInvoices((prev) => prev.map((i) => (i.id === invId ? { ...i, status: 'Paid' } : i)));
    setTotalIncome((prev) => prev + target.total);
    pushSyncLog('Accounts → CRM', 'bg-emerald-100 text-emerald-800', `Payment received for ${invId} (${target.client}); CRM updated to PAID.`);
    triggerToast(`Invoice ${invId} marked Paid!`);
  };

  const handleDisburseExpense = (expId) => {
    const target = expenses.find((e) => e.id === expId);
    if (!target || target.status === 'Paid') return;
    setExpenses((prev) => prev.map((e) => (e.id === expId ? { ...e, status: 'Paid' } : e)));
    setTotalExpense((prev) => prev + target.amount);
    pushSyncLog('Accounts → HRMS', 'bg-emerald-100 text-emerald-800', `Disbursed ₹${target.amount.toLocaleString('en-IN')} (${target.desc}); HRMS updated.`);
    triggerToast('Payout completed & synced back to HRMS!');
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    const amount = Number(expenseForm.amount) || 5000;
    setExpenses((prev) => [
      { id: Date.now(), category: expenseForm.category, desc: expenseForm.desc, amount, status: 'Paid' },
      ...prev,
    ]);
    setTotalExpense((prev) => prev + amount);
    setActiveModal(null);
    triggerToast('Operational expense logged & P&L updated!');
  };

  const navItems = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard, color: 'text-sky-400' },
    { id: 'hrms', label: 'HRMS & Payroll', icon: Users, color: 'text-emerald-400', badge: 'Live', badgeStyle: 'bg-emerald-500/20 text-emerald-300' },
    { id: 'crm', label: 'CRM & IT Projects', icon: Briefcase, color: 'text-amber-400', badge: deals.length, badgeStyle: 'bg-amber-500/20 text-amber-300' },
    { id: 'accounts', label: 'Accounts & Billing', icon: IndianRupee, color: 'text-purple-400', badge: pendingPayoutCount, badgeStyle: 'bg-rose-500/20 text-rose-300' },
    { id: 'architecture', label: 'Sync & RBAC Blueprint', icon: GitMerge, color: 'text-sky-400' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#f4f7fb]">
      {/* ==================== ANIMATED LEFT SIDEBAR ==================== */}
      <aside className={`w-64 ${themes[brandTheme].sidebar} text-slate-200 flex flex-col justify-between shrink-0 z-30 shadow-xl transition-colors duration-300`}>
        <div>
          {/* Brand Logo */}
          <div className="h-16 px-5 flex items-center gap-3 border-b border-white/10">
            <motion.div
              whileHover={{ rotate: 6, scale: 1.05 }}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 flex items-center justify-center font-extrabold text-white text-base shadow-lg shadow-blue-500/30"
            >
              TA
            </motion.div>
            <div>
              <div className="font-bold text-white tracking-tight leading-tight">TIBE Allianz</div>
              <div className="text-[11px] text-sky-300 font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> SaaS Operations Suite
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-3 space-y-1.5 text-sm">
            <div className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Workspace Modules
            </div>
            {navItems
              .filter((item) => currentUser.allowed.includes(item.id))
              .map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
                      isActive ? 'text-white font-semibold' : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeSidebarPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className={`absolute inset-0 bg-gradient-to-r ${themes[brandTheme].pill} rounded-xl shadow-md`}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.color}`} />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span className={`relative z-10 text-[10px] px-2 py-0.5 rounded-full font-bold ${item.badgeStyle}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
          </nav>
        </div>

        {/* Bottom Profile Card */}
        <div className="p-4 border-t border-white/10 bg-black/20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-bold flex items-center justify-center text-xs shadow">
              {currentUser.initials}
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-semibold text-white truncate">{currentUser.name}</div>
              <div className="text-[11px] text-sky-300 truncate">{currentUser.title}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ==================== MAIN WORKSPACE ==================== */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Frosted Glass Sticky Header */}
        <header className="h-16 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-6 flex items-center justify-between gap-4 shrink-0 z-20">
          {/* Universal Search with Instant Results */}
          <div className="relative w-80 hidden md:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search employees, clients, invoices..."
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-100/90 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 transition"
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
                      onClick={() => {
                        setActiveSection(res.target);
                        setSearchQuery('');
                      }}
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

          {/* Right Controls: Theme Switcher + RBAC Switcher + Daily Attendance Punch */}
          <div className="flex items-center gap-3 ml-auto">
            {/* 3 Live Brand Theme Dots */}
            <div
              className="hidden lg:flex items-center gap-2 bg-slate-100 px-2.5 py-1.5 rounded-xl border border-slate-200"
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

            <div className="flex items-center gap-2 bg-blue-50/90 border border-blue-200 px-3 py-1.5 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-blue-700" />
              <span className="text-xs font-semibold text-blue-900 hidden sm:inline">RBAC View:</span>
              <select
                value={role}
                onChange={(e) => handleRoleSwitch(e.target.value)}
                className="text-xs font-bold text-blue-800 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="admin">Super Admin / Management</option>
                <option value="hr">HR Manager</option>
                <option value="sales">Sales Manager / BDE</option>
                <option value="pm">Project Manager / Tech Lead</option>
                <option value="finance">Finance / Accounts Manager</option>
                <option value="employee">Employee / Developer</option>
              </select>
            </div>

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setPunchedIn(!punchedIn);
                triggerToast(!punchedIn ? 'Daily attendance Checked In (09:32 AM).' : 'Daily attendance Checked Out & synced.');
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white shadow-sm transition ${
                punchedIn ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-700 hover:bg-slate-800'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{punchedIn ? 'Checked In (09:32 AM)' : 'Checked Out (06:35 PM)'}</span>
            </motion.button>
          </div>
        </header>

        {/* Scrollable Content Canvas */}
        <main className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {/* ==================== 1. EXECUTIVE DASHBOARD ==================== */}
            {activeSection === 'dashboard' && (
              <motion.div key="dashboard" {...fadeUp} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-bold text-slate-900">Executive Overview Dashboard</h1>
                    <p className="text-xs text-slate-500">Live operational pulse across HRMS, CRM & Accounts for TIBE Allianz</p>
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setActiveSection('hrms')}
                      className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl hover:bg-slate-50 flex items-center gap-1.5 shadow-xs"
                    >
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" /> Log Client Visit
                    </motion.button>
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setActiveModal('newLead')}
                      className="px-3.5 py-2 text-xs font-semibold bg-blue-700 text-white rounded-xl hover:bg-blue-800 flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" /> New CRM Lead
                    </motion.button>
                  </div>
                </div>

                {/* 4 Animated KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      label: "Today's Workforce",
                      value: '94 / 100',
                      badge: '94% Active',
                      badgeColor: 'text-emerald-600',
                      sub: onClientVisit ? '67 WFO • 22 WFH • 5 On Client Visit' : '68 WFO • 22 WFH • 4 On Client Visit',
                      icon: UserCheck,
                      iconBg: 'bg-emerald-50 text-emerald-600',
                    },
                    {
                      label: 'Active CRM Pipeline',
                      value: `₹${activePipelineSum.toLocaleString('en-IN')}`,
                      badge: `${deals.length} Deals`,
                      badgeColor: 'text-blue-600',
                      sub: 'IT Services, SaaS Products & AMC',
                      icon: TrendingUp,
                      iconBg: 'bg-blue-50 text-blue-600',
                    },
                    {
                      label: 'Pending Receivables',
                      value: `₹${receivablesSum.toLocaleString('en-IN')}`,
                      badge: `${unpaidInvoices.length} Invoices`,
                      badgeColor: 'text-amber-600',
                      sub: 'Linked to CRM Milestones',
                      icon: FileClock,
                      iconBg: 'bg-amber-50 text-amber-600',
                    },
                    {
                      label: 'Monthly Net Profit',
                      value: `₹${netProfit.toLocaleString('en-IN')}`,
                      badge: '+18.4%',
                      badgeColor: 'text-emerald-600',
                      sub: 'Live Income − (Ops + Payroll)',
                      icon: Wallet,
                      iconBg: 'bg-purple-50 text-purple-600',
                    },
                  ].map((kpi, idx) => {
                    const Icon = kpi.icon;
                    return (
                      <motion.div
                        key={kpi.label}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.06 }}
                        whileHover={{ y: -3 }}
                        className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-500 uppercase">{kpi.label}</span>
                          <span className={`p-2 rounded-xl ${kpi.iconBg}`}>
                            <Icon className="w-4 h-4" />
                          </span>
                        </div>
                        <div className="mt-3 flex items-baseline gap-2">
                          <span className="text-2xl font-extrabold text-slate-900">{kpi.value}</span>
                          <span className={`text-xs font-semibold ${kpi.badgeColor}`}>{kpi.badge}</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">{kpi.sub}</p>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Animated Chart + Live Cross-Module Sync Stream */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h2 className="text-sm font-bold text-slate-900">Revenue vs. Expenses Overview (FY 2026–27)</h2>
                        <p className="text-xs text-slate-500">Includes CRM milestone billing, operational costs & HRMS payroll sync</p>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-blue-600" /> Revenue
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-slate-300" /> Expenses
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-6 gap-4 items-end h-44 pt-4 px-2 border-b border-slate-100">
                      {INITIAL_DATA.monthlyChart.map((bar, idx) => (
                        <div key={bar.month} className="flex flex-col items-center gap-1.5 group">
                          <div className="w-full flex justify-center gap-1.5 items-end h-32">
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${(bar.revenue / 16) * 100}%` }}
                              transition={{ duration: 0.6, delay: idx * 0.08, ease: 'easeOut' }}
                              title={`Revenue: ₹${bar.revenue}L`}
                              className={`w-4 rounded-t-md ${bar.current ? 'bg-emerald-500' : 'bg-blue-600'} group-hover:opacity-85`}
                            />
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${(bar.expense / 16) * 100}%` }}
                              transition={{ duration: 0.6, delay: idx * 0.08 + 0.1, ease: 'easeOut' }}
                              title={`Expenses: ₹${bar.expense}L`}
                              className="w-4 bg-slate-300 rounded-t-md group-hover:bg-slate-400"
                            />
                          </div>
                          <span className={`text-[11px] ${bar.current ? 'font-bold text-blue-700' : 'font-medium text-slate-500'}`}>
                            {bar.month}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live Sync Stream */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                        <RefreshCw className="w-4 h-4 text-blue-600" /> Live Cross-Module Sync
                      </h2>
                      <span className="text-[10px] font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                        Zero Re-Entry
                      </span>
                    </div>
                    <div className="space-y-2.5 overflow-y-auto max-h-48 pr-1 text-xs">
                      <AnimatePresence initial={false}>
                        {syncLogs.map((log) => (
                          <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: 12 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1"
                          >
                            <div className="flex justify-between items-center">
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${log.color}`}>{log.badge}</span>
                              <span className="text-[10px] text-slate-400">{log.time}</span>
                            </div>
                            <p className="text-slate-700 leading-snug">{log.text}</p>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* Pending Approvals Bar */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <h2 className="text-sm font-bold text-slate-900 mb-3">Pending Approvals & Cross-Module Action Items</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-800">HRMS Claim Approval</div>
                        <div className="text-slate-500">Rohan Kulkarni • ₹1,200 Client Cab</div>
                      </div>
                      <button
                        onClick={() => {
                          setActiveSection('hrms');
                          setHrmsTab('ess');
                        }}
                        className="px-3 py-1.5 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800"
                      >
                        Review
                      </button>
                    </div>
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-800">CRM Proposal Sign-Off</div>
                        <div className="text-slate-500">Novatech Solutions • ₹6,50,000</div>
                      </div>
                      <button
                        onClick={() => setActiveSection('crm')}
                        className="px-3 py-1.5 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800"
                      >
                        Open Deal
                      </button>
                    </div>
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-800">Accounts Overdue Alert</div>
                        <div className="text-slate-500">Metro Logistics • INV-2026-106</div>
                      </div>
                      <button
                        onClick={() => setActiveSection('accounts')}
                        className="px-3 py-1.5 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700"
                      >
                        Collect
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ==================== 2. HRMS & PAYROLL MODULE ==================== */}
            {activeSection === 'hrms' && (
              <motion.div key="hrms" {...fadeUp} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-bold text-slate-900">Human Resource Management System (HRMS)</h1>
                    <p className="text-xs text-slate-500">Attendance, Client Visit Sync, Employee Self-Service, KYC Onboarding & Payroll</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setActiveModal('applyLeave')}
                      className="px-3 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 flex items-center gap-1.5"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 text-blue-600" /> Apply Leave
                    </button>
                    <button
                      onClick={() => setActiveModal('submitClaim')}
                      className="px-3 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 flex items-center gap-1.5"
                    >
                      <Receipt className="w-3.5 h-3.5 text-amber-600" /> Submit Travel Claim
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      onClick={handleRunPayroll}
                      className="px-3.5 py-2 text-xs font-semibold bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 flex items-center gap-1.5 shadow-sm"
                    >
                      <PlayCircle className="w-3.5 h-3.5" /> Run Monthly Payroll
                    </motion.button>
                  </div>
                </div>

                {/* Animated Sub-Tabs */}
                <div className="flex gap-6 border-b border-slate-200 text-sm">
                  {[
                    { id: 'visits', label: 'Client Meeting Sync & Attendance' },
                    { id: 'ess', label: 'Leaves, Claims & Payroll' },
                    { id: 'directory', label: 'Employee Directory, KYC & Assets' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setHrmsTab(tab.id)}
                      className={`relative pb-2.5 transition ${
                        hrmsTab === tab.id ? 'text-blue-700 font-semibold' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {tab.label}
                      {hrmsTab === tab.id && (
                        <motion.div layoutId="hrmsSubTabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-700" />
                      )}
                    </button>
                  ))}
                </div>

                {hrmsTab === 'visits' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-900">Field Client Visit Tracker</h2>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                            onClientVisit ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {onClientVisit ? `On Visit: ${visitClient}` : 'In Office (WFO)'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        Checking out automatically updates your <b>Weekly Work Report</b>, adds notes to the <b>CRM Client Timeline</b>, and routes travel bills to <b>Accounts</b>.
                      </p>

                      <div className="space-y-3 text-xs">
                        <div>
                          <label className="font-semibold text-slate-700 block mb-1">Select Client (from CRM)</label>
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
                          <label className="font-semibold text-slate-700 block mb-1">Linked Project</label>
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
                          <label className="font-semibold text-slate-700 block mb-1">Visit Purpose / Agenda</label>
                          <input
                            type="text"
                            value={visitPurpose}
                            onChange={(e) => setVisitPurpose(e.target.value)}
                            className="w-full p-2 border border-slate-300 rounded-xl"
                          />
                        </div>

                        <AnimatePresence>
                          {onClientVisit && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="p-3 bg-blue-50 border border-blue-200 rounded-xl space-y-2.5 overflow-hidden"
                            >
                              <div className="text-[11px] font-bold text-blue-900 flex items-center gap-1.5">
                                <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" /> Checked In at Client Site — Enter Summary:
                              </div>
                              <textarea
                                rows={2}
                                value={visitSummary}
                                onChange={(e) => setVisitSummary(e.target.value)}
                                className="w-full p-2 border border-blue-200 rounded-lg bg-white text-xs"
                              />
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[11px] font-semibold text-slate-700">Next Follow-Up</label>
                                  <input
                                    type="date"
                                    value={visitFollowup}
                                    onChange={(e) => setVisitFollowup(e.target.value)}
                                    className="w-full p-1.5 border border-blue-200 rounded-lg bg-white text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="text-[11px] font-semibold text-slate-700">Travel Claim (₹)</label>
                                  <input
                                    type="number"
                                    value={visitExpense}
                                    onChange={(e) => setVisitExpense(e.target.value)}
                                    className="w-full p-1.5 border border-blue-200 rounded-lg bg-white text-xs"
                                  />
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          onClick={handleClientVisitAction}
                          className={`w-full py-2.5 rounded-xl font-semibold text-white transition flex items-center justify-center gap-2 shadow-sm ${
                            onClientVisit ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-700 hover:bg-blue-800'
                          }`}
                        >
                          {onClientVisit ? <CheckCircle className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                          <span>{onClientVisit ? 'Complete Visit Check-Out & Sync All' : 'Start Client Meeting Check-In'}</span>
                        </motion.button>
                      </div>
                    </div>

                    <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h2 className="text-sm font-bold text-slate-900">Auto-Compiled Weekly Work Report & Client Visits</h2>
                          <p className="text-xs text-slate-500">Synced live with CRM Customer Timelines</p>
                        </div>
                        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">Auto-Sync Active</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b border-slate-200">
                              <th className="p-2.5 font-semibold">Date & Mode</th>
                              <th className="p-2.5 font-semibold">Client & Project</th>
                              <th className="p-2.5 font-semibold">Summary / Outcome</th>
                              <th className="p-2.5 font-semibold">CRM & Accounts Sync</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {clientVisits.map((v) => (
                              <tr key={v.id} className="hover:bg-slate-50/70">
                                <td className="p-2.5">
                                  <div className="font-semibold">{v.date}</div>
                                  <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-semibold">{v.mode}</span>
                                </td>
                                <td className="p-2.5">
                                  <div className="font-bold text-slate-800">{v.client}</div>
                                  <div className="text-slate-500">{v.project}</div>
                                </td>
                                <td className="p-2.5 text-slate-700">{v.summary}</td>
                                <td className="p-2.5">
                                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">{v.synced}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {hrmsTab === 'ess' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
                        <div className="text-xs text-slate-500 font-medium">Casual Leave (CL) Balance</div>
                        <div className="text-2xl font-bold text-blue-700 mt-1">{clBalance} Days</div>
                      </div>
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
                        <div className="text-xs text-slate-500 font-medium">Privilege Leave (PL) Balance</div>
                        <div className="text-2xl font-bold text-emerald-700 mt-1">{plBalance} Days</div>
                      </div>
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
                        <div className="text-xs text-slate-500 font-medium">Pending Reimbursements</div>
                        <div className="text-2xl font-bold text-amber-600 mt-1">₹1,850</div>
                      </div>
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
                        <div className="text-xs text-slate-500 font-medium">Dec 2026 Payroll Status</div>
                        <div className="text-sm font-bold text-slate-800 mt-2 flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${payrollRun ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                          {payrollRun ? 'Processed & Synced' : 'Ready to Run (₹6,40,000)'}
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                      <h3 className="text-sm font-bold text-slate-900 mb-3">Leave & Travel Reimbursement Requests</h3>
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 border-b">
                            <th className="p-2.5">Type</th>
                            <th className="p-2.5">Employee</th>
                            <th className="p-2.5">Details</th>
                            <th className="p-2.5">Amount / Days</th>
                            <th className="p-2.5">Status</th>
                            <th className="p-2.5">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {hrRequests.map((r) => (
                            <tr key={r.id}>
                              <td className="p-2.5 font-semibold">{r.type}</td>
                              <td className="p-2.5">{r.employee}</td>
                              <td className="p-2.5 text-slate-600">{r.detail}</td>
                              <td className="p-2.5 font-bold">{r.amount}</td>
                              <td className="p-2.5">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                                    r.status.includes('Approved') || r.status.includes('Queued')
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
                                      triggerToast('Request approved!');
                                    }}
                                    className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-semibold"
                                  >
                                    Approve
                                  </button>
                                ) : (
                                  '—'
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {hrmsTab === 'directory' && (
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                    <h3 className="text-sm font-bold text-slate-900 mb-1">Employee Directory, Digital KYC & Assigned IT Assets</h3>
                    <p className="text-xs text-slate-500 mb-4">Centralized workforce records with onboarding verification & hardware inventory</p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 border-b">
                            <th className="p-2.5">Employee</th>
                            <th className="p-2.5">Role & Department</th>
                            <th className="p-2.5">Reporting Manager</th>
                            <th className="p-2.5">Digital KYC (PAN/Aadhaar/NDA)</th>
                            <th className="p-2.5">Assigned Assets</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {employees.map((e) => (
                            <tr key={e.id} className="hover:bg-slate-50/70">
                              <td className="p-2.5">
                                <div className="font-bold text-slate-900">{e.name}</div>
                                <div className="text-slate-400">{e.id}</div>
                              </td>
                              <td className="p-2.5">
                                <div className="font-semibold">{e.role}</div>
                                <div className="text-slate-500">{e.dept}</div>
                              </td>
                              <td className="p-2.5">{e.manager}</td>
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
                )}
              </motion.div>
            )}

            {/* ==================== 3. CRM & IT PROJECTS MODULE ==================== */}
            {activeSection === 'crm' && (
              <motion.div key="crm" {...fadeUp} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-bold text-slate-900">Customer Relationship Management (CRM)</h1>
                    <p className="text-xs text-slate-500">Visual Sales Pipelines, 360° Client Timelines, Software Milestones & AMC Renewals</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={pipelineFilter}
                      onChange={(e) => setPipelineFilter(e.target.value)}
                      className="text-xs font-semibold bg-white border border-slate-300 rounded-xl px-3 py-2"
                    >
                      <option value="ALL">All Service Pipelines</option>
                      <option value="IT Services">Pipeline: IT Services / Custom Software</option>
                      <option value="Software Products">Pipeline: Software Products / SaaS</option>
                      <option value="AMC & Consulting">Pipeline: IT Consulting & AMC</option>
                    </select>
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setActiveModal('newLead')}
                      className="px-3.5 py-2 text-xs font-semibold bg-blue-700 text-white rounded-xl hover:bg-blue-800 flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Lead / Deal
                    </motion.button>
                  </div>
                </div>

                {/* CRM Sub-Tabs */}
                <div className="flex gap-6 border-b border-slate-200 text-sm">
                  {[
                    { id: 'pipeline', label: 'Visual Sales Pipeline' },
                    { id: 'projects', label: 'IT Projects & Milestones' },
                    { id: 'amc', label: 'AMC, Hosting & Domain Renewals' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setCrmTab(tab.id)}
                      className={`relative pb-2.5 transition ${
                        crmTab === tab.id ? 'text-blue-700 font-semibold' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {tab.label}
                      {crmTab === tab.id && (
                        <motion.div layoutId="crmSubTabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-700" />
                      )}
                    </button>
                  ))}
                </div>

                {crmTab === 'pipeline' && (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {['New', 'Qualified', 'Proposal', 'Negotiation'].map((stage) => {
                      const items = deals.filter((d) => d.stage === stage && (pipelineFilter === 'ALL' || d.pipeline === pipelineFilter));
                      const sum = items.reduce((acc, d) => acc + d.value, 0);
                      return (
                        <div key={stage} className="bg-slate-200/60 p-3 rounded-2xl border border-slate-200/80 flex flex-col gap-3">
                          <div className="flex items-center justify-between px-1">
                            <span className="text-xs font-bold text-slate-800">
                              {stage} ({items.length})
                            </span>
                            <span className="text-[11px] font-bold text-blue-700">₹{(sum / 100000).toFixed(1)}L</span>
                          </div>
                          <div className="space-y-2.5">
                            <AnimatePresence>
                              {items.map((d) => (
                                <motion.div
                                  layout
                                  key={d.id}
                                  initial={{ opacity: 0, scale: 0.96 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.94 }}
                                  whileHover={{ y: -2 }}
                                  className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 transition space-y-2"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <button
                                      onClick={() => setSelectedDeal(d)}
                                      className="text-left font-bold text-xs text-blue-800 hover:underline flex items-center gap-1"
                                    >
                                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                                      {d.company}
                                    </button>
                                    <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium shrink-0">
                                      {d.pipeline}
                                    </span>
                                  </div>
                                  <div className="text-xs text-slate-600">{d.title}</div>
                                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                                    <span className="text-xs font-extrabold text-slate-900">₹{d.value.toLocaleString('en-IN')}</span>
                                    <button
                                      onClick={() => handleAdvanceDeal(d.id)}
                                      className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition flex items-center gap-1"
                                    >
                                      {d.stage === 'Negotiation' ? 'Mark Won ✓' : 'Next Stage'}
                                      {d.stage !== 'Negotiation' && <ArrowRight className="w-3 h-3" />}
                                    </button>
                                  </div>
                                </motion.div>
                              ))}
                            </AnimatePresence>
                            {items.length === 0 && (
                              <div className="text-[11px] text-slate-400 text-center py-8">No deals in this stage</div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {crmTab === 'projects' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.map((p) => (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] font-bold uppercase bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{p.client}</span>
                            <h3 className="text-sm font-bold text-slate-900 mt-1">{p.name}</h3>
                          </div>
                          <span className="text-xs font-bold text-blue-700">{p.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${p.progress}%` }}
                            transition={{ duration: 0.5 }}
                            className="bg-gradient-to-r from-blue-600 to-sky-500 h-full rounded-full"
                          />
                        </div>
                        <div className="text-xs text-slate-600">
                          <b>Active Phase:</b> {p.milestone}
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t text-xs">
                          <span className="text-slate-500">
                            Team: {p.team} • Due: {p.deadline}
                          </span>
                          <button
                            onClick={() => handleCompleteMilestone(p.id)}
                            className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition"
                          >
                            Sign Off Milestone & Invoice
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {crmTab === 'amc' && (
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                    <h3 className="text-sm font-bold text-slate-900 mb-3">
                      Annual Maintenance Contracts (AMC), Cloud Hosting & Domain Tracker
                    </h3>
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 border-b">
                          <th className="p-2.5">Client Name</th>
                          <th className="p-2.5">Service / Asset</th>
                          <th className="p-2.5">Renewal Date</th>
                          <th className="p-2.5">Annual Value</th>
                          <th className="p-2.5">Alert Status</th>
                          <th className="p-2.5">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {amcList.map((a) => (
                          <tr key={a.id}>
                            <td className="p-2.5 font-bold">{a.client}</td>
                            <td className="p-2.5">{a.service}</td>
                            <td className="p-2.5">{a.date}</td>
                            <td className="p-2.5 font-bold">{a.value}</td>
                            <td className="p-2.5">
                              <span
                                className={`px-2 py-0.5 rounded-full font-semibold ${
                                  a.status.includes('Overdue') ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {a.status}
                              </span>
                            </td>
                            <td className="p-2.5">
                              <button
                                onClick={() => triggerToast(`Renewal reminder sent to ${a.client}!`)}
                                className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg font-semibold hover:bg-blue-100"
                              >
                                Send Reminder
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            )}

            {/* ==================== 4. ACCOUNTS & BILLING MODULE ==================== */}
            {activeSection === 'accounts' && (
              <motion.div key="accounts" {...fadeUp} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-bold text-slate-900">Accounts Management & GST Billing</h1>
                    <p className="text-xs text-slate-500">Client Invoices, Payment Receivables, HRMS Payout Queue & Monthly P&L Summary</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveModal('newExpense')}
                      className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 flex items-center gap-1.5"
                    >
                      <MinusCircle className="w-3.5 h-3.5 text-rose-600" /> Log Expense
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setActiveModal('newInvoice')}
                      className="px-3.5 py-2 text-xs font-semibold bg-blue-700 text-white rounded-xl hover:bg-blue-800 flex items-center gap-1.5 shadow-sm"
                    >
                      <FilePlus className="w-3.5 h-3.5" /> Create GST Invoice
                    </motion.button>
                  </div>
                </div>

                {/* P&L Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
                    <div className="text-xs font-medium text-slate-500">Total Collected Income (Dec)</div>
                    <div className="text-2xl font-extrabold text-emerald-700 mt-1">₹{totalIncome.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
                    <div className="text-xs font-medium text-slate-500">Total Expenses + Payroll (Dec)</div>
                    <div className="text-2xl font-extrabold text-rose-600 mt-1">₹{totalExpense.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-4 rounded-2xl shadow-md">
                    <div className="text-xs font-medium text-blue-200">Net Profit (Income − Expenses)</div>
                    <div className="text-2xl font-extrabold mt-1">₹{netProfit.toLocaleString('en-IN')}</div>
                  </div>
                </div>

                {/* Invoices Table */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-bold text-slate-900">Client Invoices & Payment Tracking (Synced with CRM)</h2>
                    <span className="text-xs text-slate-500">
                      Click <b>View GST PDF</b> to preview printable invoice
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 border-b">
                          <th className="p-2.5">Invoice #</th>
                          <th className="p-2.5">Client & Project</th>
                          <th className="p-2.5">Base Amount</th>
                          <th className="p-2.5">GST (18%)</th>
                          <th className="p-2.5">Total Payable</th>
                          <th className="p-2.5">Status</th>
                          <th className="p-2.5">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {invoices.map((inv) => (
                          <tr key={inv.id} className="hover:bg-slate-50/70">
                            <td className="p-2.5 font-bold text-blue-700">{inv.id}</td>
                            <td className="p-2.5">
                              <div className="font-bold">{inv.client}</div>
                              <div className="text-slate-500">{inv.project}</div>
                            </td>
                            <td className="p-2.5">₹{inv.base.toLocaleString('en-IN')}</td>
                            <td className="p-2.5">₹{inv.gst.toLocaleString('en-IN')}</td>
                            <td className="p-2.5 font-extrabold">₹{inv.total.toLocaleString('en-IN')}</td>
                            <td className="p-2.5">
                              <span
                                className={`px-2 py-0.5 rounded-full font-semibold ${
                                  inv.status === 'Paid'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : inv.status === 'Overdue'
                                    ? 'bg-rose-100 text-rose-700'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {inv.status}
                              </span>
                            </td>
                            <td className="p-2.5 flex gap-1.5">
                              <button
                                onClick={() => setPreviewInvoice(inv)}
                                className="px-2.5 py-1 border border-slate-300 rounded-lg font-semibold hover:bg-slate-50"
                              >
                                View GST PDF
                              </button>
                              {inv.status !== 'Paid' && (
                                <button
                                  onClick={() => handleMarkInvoicePaid(inv.id)}
                                  className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700"
                                >
                                  Mark Paid
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Expenses & HRMS Payout Queue */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <h2 className="text-sm font-bold text-slate-900 mb-3">Outgoing Expenses & HRMS Reimbursement / Payroll Queue</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 border-b">
                          <th className="p-2.5">Category & Source</th>
                          <th className="p-2.5">Description</th>
                          <th className="p-2.5">Amount</th>
                          <th className="p-2.5">Status</th>
                          <th className="p-2.5">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {expenses.map((exp) => (
                          <tr key={exp.id}>
                            <td className="p-2.5 font-semibold">{exp.category}</td>
                            <td className="p-2.5 text-slate-600">{exp.desc}</td>
                            <td className="p-2.5 font-bold">₹{exp.amount.toLocaleString('en-IN')}</td>
                            <td className="p-2.5">
                              <span
                                className={`px-2 py-0.5 rounded-full font-semibold ${
                                  exp.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {exp.status}
                              </span>
                            </td>
                            <td className="p-2.5">
                              {exp.status !== 'Paid' ? (
                                <button
                                  onClick={() => handleDisburseExpense(exp.id)}
                                  className="px-2.5 py-1 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800"
                                >
                                  Disburse & Sync
                                </button>
                              ) : (
                                '✓ Synced'
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ==================== 5. SYNC & RBAC BLUEPRINT ==================== */}
            {activeSection === 'architecture' && (
              <motion.div key="architecture" {...fadeUp} className="space-y-6">
                <div>
                  <h1 className="text-xl font-bold text-slate-900">Cross-Module Architecture & RBAC Blueprint</h1>
                  <p className="text-xs text-slate-500">How HRMS, CRM & Accounts eliminate duplicate data entry for TIBE Allianz</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="bg-white p-5 rounded-2xl border-t-4 border-emerald-500 shadow-xs space-y-2.5">
                    <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-emerald-600" /> 1. HRMS Module
                    </div>
                    <p className="text-slate-600">
                      Captures daily attendance, field client check-ins, leaves, travel receipts, and project timesheets.
                    </p>
                    <div className="p-3 bg-emerald-50 rounded-xl text-emerald-900 font-medium">
                      Sends → Client visit notes to CRM; Approved payroll & travel claims to Accounts.
                    </div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border-t-4 border-blue-600 shadow-xs space-y-2.5">
                    <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-blue-600" /> 2. CRM Module
                    </div>
                    <p className="text-slate-600">
                      Manages leads, visual pipelines, proposals/SOWs, software milestones, and AMC renewals.
                    </p>
                    <div className="p-3 bg-blue-50 rounded-xl text-blue-900 font-medium">
                      Sends → Active projects & client list to HRMS; Milestone invoice triggers to Accounts.
                    </div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border-t-4 border-purple-600 shadow-xs space-y-2.5">
                    <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-purple-600" /> 3. Accounts Module
                    </div>
                    <p className="text-slate-600">
                      Generates GST invoices, logs client payments, disburses HR payouts, and builds monthly P&L.
                    </p>
                    <div className="p-3 bg-purple-50 rounded-xl text-purple-900 font-medium">
                      Sends → Live payment status to CRM; Reimbursement "Paid" status back to HRMS.
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* ==================== 360 CLIENT PROFILE SPRING DRAWER ==================== */}
      <AnimatePresence>
        {selectedDeal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDeal(null)}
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
                    360° Client Profile
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 mt-1">{selectedDeal.company}</h2>
                  <p className="text-xs text-slate-500">
                    {selectedDeal.pipeline} • GSTIN: {selectedDeal.gstin}
                  </p>
                </div>
                <button onClick={() => setSelectedDeal(null)} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 overflow-y-auto flex-1 space-y-5 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="text-slate-500">Deal Value</div>
                    <div className="text-base font-bold text-slate-900 mt-0.5">₹{selectedDeal.value.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="text-slate-500">Account Owner</div>
                    <div className="text-base font-bold text-blue-700 mt-0.5">{selectedDeal.owner}</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                    <History className="w-4 h-4 text-blue-600" /> Unified Communication & HRMS Visit Timeline
                  </h3>
                  <div className="space-y-3 border-l-2 border-blue-200 pl-3 ml-1">
                    {selectedDeal.timeline.map((item, idx) => (
                      <div key={idx} className="relative">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-600 absolute -left-[17px] top-1.5" />
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-slate-700">{item}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ==================== ANIMATED MODALS ==================== */}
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
              {activeModal === 'newLead' && (
                <form onSubmit={handleAddLead} className="space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-sm">Add New CRM Lead / Deal</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Client / Company Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g., SkyLine Logistics Ltd"
                      value={newLead.company}
                      onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Project / Requirement Title</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g., Custom Fleet Tracking Web App"
                      value={newLead.title}
                      onChange={(e) => setNewLead({ ...newLead, title: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-1">Service Pipeline</label>
                      <select
                        value={newLead.pipeline}
                        onChange={(e) => setNewLead({ ...newLead, pipeline: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      >
                        <option value="IT Services">IT Services</option>
                        <option value="Software Products">Software Products</option>
                        <option value="AMC & Consulting">AMC & Consulting</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Estimated Value (₹)</label>
                      <input
                        type="number"
                        value={newLead.value}
                        onChange={(e) => setNewLead({ ...newLead, value: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 font-semibold bg-blue-700 text-white rounded-xl">Create Lead</button>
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
                    <h3 className="font-bold text-sm">Submit Travel / Bill Reimbursement</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Expense Description</label>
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

              {activeModal === 'newInvoice' && (
                <form onSubmit={handleCreateInvoice} className="space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-sm">Create GST Invoice (Linked to CRM)</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Client Name</label>
                    <select
                      value={invoiceForm.client}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, client: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    >
                      <option value="Novatech Solutions">Novatech Solutions</option>
                      <option value="TechMatrix India Pvt Ltd">TechMatrix India Pvt Ltd</option>
                      <option value="DataPro Retail Systems">DataPro Retail Systems</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Project / Milestone Description</label>
                    <input
                      type="text"
                      value={invoiceForm.project}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, project: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Taxable Base Amount (₹) — 18% GST Auto-Added</label>
                    <input
                      type="number"
                      value={invoiceForm.base}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, base: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 font-semibold bg-blue-700 text-white rounded-xl">Generate Invoice</button>
                  </div>
                </form>
              )}

              {activeModal === 'newExpense' && (
                <form onSubmit={handleAddExpense} className="space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-sm">Log Company / Project Expense</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Expense Category</label>
                    <select
                      value={expenseForm.category}
                      onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    >
                      <option value="Cloud Hosting (AWS)">Cloud Hosting (AWS)</option>
                      <option value="Office Rent & Utilities">Office Rent & Utilities</option>
                      <option value="Software & Domain Licenses">Software & Domain Licenses</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Description</label>
                    <input
                      type="text"
                      value={expenseForm.desc}
                      onChange={(e) => setExpenseForm({ ...expenseForm, desc: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Amount (₹)</label>
                    <input
                      type="number"
                      value={expenseForm.amount}
                      onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 font-semibold bg-rose-600 text-white rounded-xl">Save Expense</button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== PRINTABLE GST INVOICE MODAL ==================== */}
      <AnimatePresence>
        {previewInvoice && (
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
              className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl"
            >
              <div id="printable-invoice" className="space-y-4 text-xs">
                <div className="flex justify-between items-start border-b pb-4">
                  <div>
                    <div className="text-lg font-extrabold text-blue-900">TIBE ALLIANZ IT SOLUTIONS</div>
                    <div className="text-slate-500">Navi Mumbai, Maharashtra • GSTIN: 27AABCT8890K1Z2</div>
                    <div className="text-slate-500">SAC Code: 998314 (IT Design & Development Services)</div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-bold text-slate-900">TAX INVOICE</div>
                    <div className="font-semibold text-blue-700">{previewInvoice.id}</div>
                    <div className="text-slate-500">Date: 03 Dec 2026</div>
                  </div>
                </div>
                <div className="flex justify-between bg-slate-50 p-3 rounded-xl">
                  <div>
                    <div className="text-slate-400 uppercase font-semibold text-[10px]">Billed To</div>
                    <div className="font-bold text-sm text-slate-900">{previewInvoice.client}</div>
                    <div className="text-slate-500">GSTIN: 27AABCN1234F1Z5</div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-400 uppercase font-semibold text-[10px]">Payment Status</div>
                    <div className="font-bold text-sm text-emerald-700">{previewInvoice.status.toUpperCase()}</div>
                  </div>
                </div>
                <table className="w-full text-left border border-slate-200">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="p-2 border-b">Service Description</th>
                      <th className="p-2 border-b text-right">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border-b">{previewInvoice.project}</td>
                      <td className="p-2 border-b text-right">₹{previewInvoice.base.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr>
                      <td className="p-2 border-b text-slate-600">CGST (9%) + SGST (9%)</td>
                      <td className="p-2 border-b text-right">₹{previewInvoice.gst.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="font-bold bg-blue-50">
                      <td className="p-2">Grand Total (INR)</td>
                      <td className="p-2 text-right text-blue-900">₹{previewInvoice.total.toLocaleString('en-IN')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t">
                <button onClick={() => setPreviewInvoice(null)} className="px-3 py-1.5 text-xs border rounded-xl">Close</button>
                <button
                  onClick={() => window.print()}
                  className="px-4 py-1.5 text-xs font-semibold bg-blue-700 text-white rounded-xl flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== FLOATING ANIMATED TOAST ==================== */}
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