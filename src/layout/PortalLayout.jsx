import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  IndianRupee,
  UserCheck,
  ChevronDown,
  LogOut,
  RotateCcw,
  CheckCircle2,
  Menu,
  ListChecks,
  ChevronRight,
  KeyRound,
  X,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { HRM_TABS, CRM_TABS, ACCOUNTS_TABS } from '../constants/tabs';
import Sidebar from '../components/Sidebar';

export default function PortalLayout({ children }) {
  const {
    users,
    employees,
    currentUser,
    authenticateAndSwitchUser,
    setIsSignedOut,
    activeSuite,
    setActiveSuite,
    subTab,
    setSubTab,
    timesheetEntries,
    hrRequests,
    loansList,
    deals,
    estimates,
    tickets,
    invoices,
    accountPayouts,
    complianceList,
    resetDemoStorage,
    toastMsg,
  } = usePortal();

  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [switchTargetId, setSwitchTargetId] = useState(null);
  const [switchPwd, setSwitchPwd] = useState('');
  const [switchError, setSwitchError] = useState('');

  const isLeadership = Boolean(currentUser?.isAdminOrHr || currentUser?.canManageProfiles);
  const switchTargetUser = users.find((u) => u.loginId === switchTargetId) || null;

  const initiateUserSwitch = (targetLoginId) => {
    if (!targetLoginId || targetLoginId === currentUser.loginId) return;
    setProfileMenuOpen(false);
    setSwitchTargetId(targetLoginId);
    setSwitchPwd('');
    setSwitchError('');
  };

  const handleConfirmSwitch = (e) => {
    e.preventDefault();
    if (!switchTargetId) return;
    const res = authenticateAndSwitchUser(switchTargetId, switchPwd);
    if (!res.ok) {
      setSwitchError(res.error);
    } else {
      setSwitchTargetId(null);
      setSwitchPwd('');
      setSwitchError('');
    }
  };

  const handleSuiteSwitch = (suiteId) => {
    if (!isLeadership && suiteId !== 'hrms') return;
    setActiveSuite(suiteId);
    if (suiteId !== 'overview') {
      setSubTab(
        suiteId === 'hrms'
          ? isLeadership
            ? 'onboarding'
            : 'attendance'
          : suiteId === 'crm'
          ? 'crmDashboard'
          : 'invoices'
      );
    }
  };

  const currentSubTabs =
    activeSuite === 'crm'
      ? CRM_TABS
      : activeSuite === 'accounts'
      ? ACCOUNTS_TABS
      : HRM_TABS;

  const activeTabMeta =
    activeSuite === 'overview'
      ? { label: 'Overall Command Center', sub: 'HRMS, CRM & Accounts Executive Overview' }
      : currentSubTabs.find((t) => t.id === subTab) || currentSubTabs[0];

  // Leadership sees all suites; Regular employees see ONLY HRMS Suite
  const suitePills = isLeadership
    ? [
        { id: 'overview', label: 'Overall', icon: LayoutDashboard },
        { id: 'hrms', label: 'HRMS Suite', icon: Users },
        { id: 'crm', label: 'CRM Lifecycle', icon: Briefcase },
        { id: 'accounts', label: 'Accounts & GST', icon: IndianRupee },
      ]
    : [{ id: 'hrms', label: 'My HRMS Portal', icon: Users }];

  // Suite-Specific Pending Work Dashboard (Leadership Only)
  const suitePendingDashboard = useMemo(() => {
    if (!isLeadership || activeSuite === 'overview') return null;

    if (activeSuite === 'crm') {
      const pendingLeads = deals.filter((d) => d.stage === 'Lead' || d.stage === 'Pre-Sales').length;
      const pendingProposals = deals.filter((d) => d.stage === 'Proposal').length;
      const pendingQuotes = estimates.filter((e) => e.status !== 'Converted to Deal').length;
      const openTickets = tickets.filter((t) => t.status !== 'Resolved').length;

      return {
        heading: 'CRM Lifecycle — Pending Actions & Follow-Ups',
        cards: [
          {
            label: 'Leads & Pre-Sales Pending',
            value: `${pendingLeads} Deal(s)`,
            sub: 'Awaiting scoping & proposal',
            tone: pendingLeads > 0 ? 'amber' : 'emerald',
            action: 'Open Pipeline',
            onClick: () => setSubTab('pipeline'),
          },
          {
            label: 'Proposals Awaiting Sign-Off',
            value: `${pendingProposals} Proposal(s)`,
            sub: 'Follow up to move to Won',
            tone: pendingProposals > 0 ? 'blue' : 'emerald',
            action: 'Review Deals',
            onClick: () => setSubTab('pipeline'),
          },
          {
            label: 'Unconverted Quotations',
            value: `${pendingQuotes} Quote(s)`,
            sub: 'Ready to convert into pipeline',
            tone: pendingQuotes > 0 ? 'amber' : 'emerald',
            action: 'View Quotes',
            onClick: () => setSubTab('estimates'),
          },
          {
            label: 'Open Support Tickets',
            value: `${openTickets} Ticket(s)`,
            sub: 'Pending SLA resolution',
            tone: openTickets > 0 ? 'rose' : 'emerald',
            action: 'Open Helpdesk',
            onClick: () => setSubTab('tickets'),
          },
        ],
      };
    }

    if (activeSuite === 'accounts') {
      const unpaidInvoices = invoices.filter((i) => i.status !== 'Paid');
      const pendingReceivableAmt = unpaidInvoices.reduce(
        (sum, i) => sum + Math.max(0, Number(i.netReceivable ?? i.total ?? 0) - Number(i.paidAmount || 0)),
        0
      );
      const pendingPayouts = accountPayouts.filter((p) => p.status === 'Pending Payout');
      const pendingPayoutAmt = pendingPayouts.reduce((sum, p) => sum + Number(p.amount || 0), 0);
      const pendingFilings = complianceList.filter((c) => c.status !== 'Compliant').length;

      return {
        heading: 'Accounts & GST — Pending Receivables, Payouts & Filings',
        cards: [
          {
            label: 'Pending Client Receivables',
            value: `₹${pendingReceivableAmt.toLocaleString('en-IN')}`,
            sub: `${unpaidInvoices.length} unpaid / partial invoice(s)`,
            tone: unpaidInvoices.length > 0 ? 'rose' : 'emerald',
            action: 'Collect Payment',
            onClick: () => setSubTab('invoices'),
          },
          {
            label: 'Pending HRMS & Advance Payouts',
            value: `₹${pendingPayoutAmt.toLocaleString('en-IN')}`,
            sub: `${pendingPayouts.length} disbursement(s) queued`,
            tone: pendingPayouts.length > 0 ? 'amber' : 'emerald',
            action: 'Disburse / Adjust',
            onClick: () => setSubTab('expenses'),
          },
          {
            label: 'Pending Statutory Challans',
            value: `${pendingFilings} Filing(s) Due`,
            sub: 'GSTR-3B, EPF, ESIC, PT & TDS',
            tone: pendingFilings > 0 ? 'amber' : 'emerald',
            action: 'File Challans',
            onClick: () => setSubTab('compliance'),
          },
        ],
      };
    }

    const pendingClaimsLeaves = hrRequests.filter((r) => r.status === 'Pending Approval');
    const pendingLoans = loansList.filter((l) => l.status === 'Pending Approval');
    const loggedTodayIds = new Set(
      timesheetEntries.filter((t) => t.date === '09 Dec 2026').map((t) => t.empId)
    );
    const pendingTaskStaffCount = employees.filter((e) => !e.isDirector && !loggedTodayIds.has(e.empId)).length;

    return {
      heading: 'HRMS Leadership Queue — Pending Approvals & Daily Tasks',
      cards: [
        {
          label: 'Pending Leave & Expense Approvals',
          value: `${pendingClaimsLeaves.length} Pending`,
          sub: pendingClaimsLeaves[0] ? `Latest: ${pendingClaimsLeaves[0].employee}` : 'All requests cleared',
          tone: pendingClaimsLeaves.length > 0 ? 'rose' : 'emerald',
          action: 'Review Leaves',
          onClick: () => setSubTab('ess'),
        },
        {
          label: 'Pending Loan Approvals',
          value: `${pendingLoans.length} Request(s)`,
          sub: pendingLoans[0]
            ? `${pendingLoans[0].employee} (₹${pendingLoans[0].principalAmount.toLocaleString('en-IN')})`
            : 'No pending loans',
          tone: pendingLoans.length > 0 ? 'amber' : 'emerald',
          action: 'Review Loans',
          onClick: () => setSubTab('loans'),
        },
        {
          label: 'Pending Daily Work Sheets',
          value: `${pendingTaskStaffCount} Staff Pending`,
          sub: 'Yet to log today’s project hours',
          tone: pendingTaskStaffCount > 0 ? 'amber' : 'emerald',
          action: 'View Timesheets',
          onClick: () => setSubTab('timesheet'),
        },
        {
          label: 'Today’s Celebrations (09 Dec)',
          value: 'Birthdays & Anniv.',
          sub: 'Urmil, Rohit & Gaurav Tibe',
          tone: 'blue',
          action: 'Send AI Wishes',
          onClick: () => setSubTab('events'),
        },
      ],
    };
  }, [
    isLeadership,
    activeSuite,
    deals,
    estimates,
    tickets,
    invoices,
    accountPayouts,
    complianceList,
    hrRequests,
    loansList,
    timesheetEntries,
    employees,
    setSubTab,
  ]);

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50/40 to-indigo-50/50 text-slate-800">
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0 z-20">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              {suitePills.map((suite) => {
                const Icon = suite.icon;
                const isActive = (isLeadership ? activeSuite : 'hrms') === suite.id;
                return (
                  <button
                    key={suite.id}
                    onClick={() => handleSuiteSwitch(suite.id)}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition ${
                      isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="headerSuiteActivePill"
                        className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-600 rounded-lg shadow-xs"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5" />
                    <span className="relative z-10">{suite.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="hidden xl:flex items-center gap-2 text-xs text-slate-500 pl-2 border-l border-slate-200">
              <span className="font-bold text-slate-800">{activeTabMeta?.label}</span>
              <span>•</span>
              <span>{activeTabMeta?.sub}</span>
            </div>
          </div>

          {/* Right: Credential-Verified User Switcher + Profile Menu */}
          <div className="flex items-center gap-2.5 ml-auto">
            <div className="flex items-center gap-1.5 bg-blue-50/70 border border-blue-200 rounded-xl px-2.5 py-1.5">
              <UserCheck className="w-3.5 h-3.5 text-blue-700 shrink-0" />
              <select
                aria-label="Switch user with ID & Password"
                value={currentUser.loginId}
                onChange={(e) => initiateUserSwitch(e.target.value)}
                className="text-xs font-bold bg-transparent text-blue-950 focus:outline-none cursor-pointer"
              >
                {users.map((u) => (
                  <option key={u.loginId} value={u.loginId}>
                    {u.name} ({u.title})
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => setProfileMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 bg-slate-900 text-white px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-slate-800 shadow-xs"
              >
                <span className="w-5 h-5 rounded-full bg-sky-400 text-slate-950 font-extrabold text-[10px] flex items-center justify-center">
                  {currentUser.initials}
                </span>
                <span className="hidden sm:inline">{currentUser.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
              </motion.button>

              <AnimatePresence>
                {profileMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-2xl p-2 z-50 text-xs"
                  >
                    <div className="px-3 py-2 border-b border-slate-100">
                      <div className="font-extrabold text-slate-900">{currentUser.name}</div>
                      <div className="text-[11px] text-slate-500">
                        {currentUser.title} • {currentUser.loginId}
                      </div>
                    </div>

                    <div className="py-1">
                      <div className="px-3 py-1 text-[10px] font-bold uppercase text-slate-400">
                        Switch User (ID & Password Required)
                      </div>
                      <div className="max-h-48 overflow-y-auto space-y-0.5">
                        {users.map((u) => (
                          <button
                            key={u.loginId}
                            onClick={() => initiateUserSwitch(u.loginId)}
                            className={`w-full px-3 py-1.5 rounded-lg text-left flex items-center justify-between ${
                              u.loginId === currentUser.loginId
                                ? 'bg-blue-50 text-blue-700 font-bold'
                                : 'hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <span>{u.name}</span>
                            <span className="text-[10px] font-mono text-slate-400">{u.loginId}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-1 space-y-1">
                      <button
                        onClick={resetDemoStorage}
                        className="w-full px-3 py-1.5 rounded-lg text-left font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
                      </button>
                      <button
                        onClick={() => {
                          setProfileMenuOpen(false);
                          setIsSignedOut(true);
                        }}
                        className="w-full px-3 py-2 rounded-lg text-left font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {suitePendingDashboard && (
            <motion.div
              key={`pending-dash-${activeSuite}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs space-y-3"
            >
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-blue-100 text-blue-700">
                  <ListChecks className="w-4 h-4" />
                </span>
                <h2 className="text-xs sm:text-sm font-extrabold text-slate-900">
                  {suitePendingDashboard.heading}
                </h2>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  suitePendingDashboard.cards.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                } gap-3 text-xs`}
              >
                {suitePendingDashboard.cards.map((card) => {
                  const cardStyles =
                    card.tone === 'rose'
                      ? 'border-rose-200 bg-rose-50/50'
                      : card.tone === 'amber'
                      ? 'border-amber-200 bg-amber-50/50'
                      : card.tone === 'emerald'
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-blue-200 bg-blue-50/40';
                  const valColor =
                    card.tone === 'rose'
                      ? 'text-rose-700'
                      : card.tone === 'amber'
                      ? 'text-amber-800'
                      : card.tone === 'emerald'
                      ? 'text-emerald-700'
                      : 'text-blue-800';

                  return (
                    <motion.button
                      key={card.label}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={card.onClick}
                      className={`p-3 rounded-xl border text-left transition hover:shadow-xs flex flex-col justify-between gap-1.5 ${cardStyles}`}
                    >
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {card.label}
                      </div>
                      <div className={`text-sm font-extrabold ${valColor}`}>{card.value}</div>
                      <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-200/60">
                        <span className="text-[11px] text-slate-600 truncate">{card.sub}</span>
                        <span className="text-[10px] font-extrabold text-blue-700 shrink-0 flex items-center">
                          {card.action} <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeSuite}-${subTab}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Credential Verification Modal on User Switch */}
      {switchTargetUser && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmSwitch}
            className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-3.5 text-xs shadow-2xl border border-slate-200"
          >
            <div className="flex items-center justify-between border-b pb-2">
              <div className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-blue-700" />
                <span>Verify User Credentials</span>
              </div>
              <button type="button" onClick={() => setSwitchTargetId(null)}>
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-extrabold text-slate-900">{switchTargetUser.name}</div>
              <div className="text-[11px] text-slate-500">
                {switchTargetUser.title} • Login ID: <b className="font-mono text-blue-800">{switchTargetUser.loginId}</b>
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Enter Password *</label>
              <input
                required
                autoFocus
                type="password"
                value={switchPwd}
                onChange={(e) => {
                  setSwitchPwd(e.target.value);
                  setSwitchError('');
                }}
                placeholder={`Password for ${switchTargetUser.loginId}`}
                className="w-full p-2.5 border border-slate-300 rounded-xl font-semibold"
              />
            </div>

            <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-between text-[11px]">
              <span className="text-blue-900">
                Saved Credential: <code className="font-mono font-bold">{switchTargetUser.password}</code>
              </span>
              <button
                type="button"
                onClick={() => setSwitchPwd(switchTargetUser.password)}
                className="px-2 py-0.5 bg-blue-700 text-white rounded font-bold"
              >
                Fill
              </button>
            </div>

            {switchError && (
              <div className="p-2 rounded-lg bg-rose-50 text-rose-700 font-bold border border-rose-200">
                {switchError}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSwitchTargetId(null)}
                className="px-3 py-1.5 border rounded-xl font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold"
              >
                Switch & Login
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-5 right-5 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl text-xs font-semibold flex items-center gap-2.5 z-50 border border-slate-700"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}