import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Briefcase,
  IndianRupee,
  CheckCircle2,
  Printer,
  X,
  Menu,
  Building2,
  UserPlus,
  KeyRound,
  LogIn,
  ChevronRight,
  ListChecks,
  Wallet,
  Bell,
} from 'lucide-react';
import { fadeUp, cardSpring } from '../animations';
import { calculateDynamicPayslip } from '../utils/payslip';
import { GROUP_COMPANIES, TEST_ACCOUNTS } from '../data/mockData';
import EventsTab from '../modules/hrms/EventsTab';
import OnboardingTab from '../modules/hrms/OnboardingTab';
import AttendanceTab from '../modules/hrms/AttendanceTab';
import PayrollTab from '../modules/hrms/PayrollTab';
import ClientVisitsTab from '../modules/hrms/ClientVisitsTab';
import TimesheetTab from '../modules/hrms/TimesheetTab';
import ExpensesLeavesTab from '../modules/hrms/ExpensesLeavesTab';
import LoansTab from '../modules/hrms/LoansTab';
import PipelineTab from '../modules/crm/PipelineTab';
import EstimatesTab from '../modules/crm/EstimatesTab';
import ProjectsTab from '../modules/crm/ProjectsTab';
import TicketsTab from '../modules/crm/TicketsTab';
import InvoicesTab from '../modules/accounts/InvoicesTab';
import ComplianceTab from '../modules/accounts/ComplianceTab';
import AccountExpensesTab from '../modules/accounts/AccountExpensesTab';
import WishComposerModal from '../components/modals/WishComposerModal';
import DealDrawer from '../components/modals/DealDrawer';
import EmployeeInspectModal from '../components/modals/EmployeeInspectModal';
import NewOnboardModal from '../components/modals/NewOnboardModal';
import GeneralExpenseModal from '../components/modals/GeneralExpenseModal';
import ApplyLoanModal from '../components/modals/ApplyLoanModal';
import ApplyLeaveModal from '../components/modals/ApplyLeaveModal';
import NewInvoiceModal from '../components/modals/NewInvoiceModal';
import NewLeadModal from '../components/modals/NewLeadModal';
import InvoicePreviewModal from '../components/modals/InvoicePreviewModal';
import LoginModal from '../components/modals/LoginModal';
import EmployeeProfileView from '../components/EmployeeProfileView';
import Sidebar from '../components/Sidebar';
import { usePortal } from '../context/PortalContext';

export default function PortalLayout() {
  const {
    activeLoginId,
    setActiveLoginId,
    selectedCompanyId,
    setSelectedCompanyId,
    activeSuite,
    setActiveSuite,
    subTab,
    setSubTab,
    mobileMenuOpen,
    setMobileMenuOpen,
    loginModalOpen,
    setLoginModalOpen,
    notificationDrawerOpen,
    setNotificationDrawerOpen,
    currentUser,
    isEmployeeMode,
    currentCompany,
    currentSuiteTabs,
    alertNotifications,
    wishComposer,
    estimates,
    projects,
    tickets,
    invoices,
    expenses,
    selectedDealDrawer,
    previewInvoiceModal,
    inspectEmployeeProfile,
    setCustomPayslipEmpId,
    customTaxFlags,
    setCustomTaxFlags,
    customPayMonth,
    setCustomPayMonth,
    customPaidDays,
    setCustomPaidDays,
    newOnboard,
    activeModal,
    setActiveModal,
    toastMsg,
    triggerToast,
    companyEmployees,
    myEmployeeProfile,
    customPayslipEmp,
    modulePendingDashboard,
    openPayslipCustomizer,
    handleSelectPayslipEmployee,
    handleSaveEmployeeStatutoryFlags,
  } = usePortal();

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50/30 to-indigo-50/40">
      <aside className="hidden lg:flex w-64 bg-gradient-to-b from-[#0b1736] via-[#0f1f4b] to-[#0a132c] text-slate-200 flex-col shrink-0 z-30 shadow-2xl">
        <Sidebar />
      </aside>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-slate-900/60 z-40 lg:hidden" />
            <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 320, damping: 32 }} className="fixed top-0 left-0 bottom-0 w-72 bg-[#0b1736] text-slate-200 z-50 shadow-2xl lg:hidden">
              <Sidebar />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5 shrink-0 z-20">
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-1.5 bg-gradient-to-r from-slate-900 to-blue-950 text-white px-2.5 py-1.5 rounded-xl shadow-xs">
              <Building2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <select
                value={selectedCompanyId}
                onChange={(e) => setSelectedCompanyId(e.target.value)}
                className="text-xs font-bold bg-transparent text-white focus:outline-none cursor-pointer max-w-[140px] sm:max-w-[185px]"
              >
                <option value="ALL" className="text-slate-900">All 12 Companies (515)</option>
                {GROUP_COMPANIES.map((comp) => (
                  <option key={comp.id} value={comp.id} className="text-slate-900">
                    {comp.id.replace('COMP-', '#')}: {comp.shortName}
                  </option>
                ))}
              </select>
            </div>

            {/* Animated Top 3 Suite Tabs: HRM | CRM | Accounts */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              {[
                { id: 'hrms', label: 'HRM', icon: Users },
                { id: 'crm', label: 'CRM', icon: Briefcase },
                { id: 'accounts', label: 'Accounts', icon: IndianRupee },
              ].map((suite) => {
                const Icon = suite.icon;
                const isActive = activeSuite === suite.id;
                const isAllowed = currentUser.allowedSuites.includes(suite.id);
                return (
                  <button
                    key={suite.id}
                    onClick={() => {
                      if (!isAllowed) {
                        triggerToast(`Access restricted: ${currentUser.title} cannot open ${suite.label}.`);
                        return;
                      }
                      setActiveSuite(suite.id);
                      setSubTab(suite.id === 'hrms' ? (isEmployeeMode ? 'profile' : 'events') : suite.id === 'crm' ? 'pipeline' : 'invoices');
                    }}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition ${
                      isActive ? 'text-white' : isAllowed ? 'text-slate-700 hover:bg-white/70' : 'text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="topSuitePill"
                        className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-600 rounded-lg shadow-xs"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5" />
                    <span className="relative z-10">{suite.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Interactive Notification & SMS Center Bell */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setNotificationDrawerOpen(true)}
              className="relative p-2 rounded-xl border border-pink-200 bg-pink-50/80 text-pink-700 hover:bg-pink-100 transition"
              title="Notifications, Celebrations & SMS Log"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                {alertNotifications.length}
              </span>
            </motion.button>

            <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border ${isEmployeeMode ? 'bg-emerald-50 border-emerald-200' : 'bg-blue-50 border-blue-200'}`}>
              <KeyRound className={`w-3.5 h-3.5 shrink-0 ${isEmployeeMode ? 'text-emerald-700' : 'text-blue-700'}`} />
              <select
                value={activeLoginId}
                onChange={(e) => {
                  const found = TEST_ACCOUNTS.find((a) => a.loginId === e.target.value);
                  if (found) {
                    setActiveLoginId(found.loginId);
                    const defSuite = found.allowedSuites[0] || 'hrms';
                    setActiveSuite(defSuite);
                    setSubTab(defSuite === 'hrms' ? (found.isAdminOrHr ? 'events' : 'profile') : defSuite === 'crm' ? 'pipeline' : 'invoices');
                    triggerToast(`Switched to ${found.name} (${found.title})`);
                  }
                }}
                className={`text-xs font-bold bg-transparent focus:outline-none cursor-pointer max-w-[165px] sm:max-w-none ${isEmployeeMode ? 'text-emerald-900' : 'text-blue-900'}`}
              >
                {TEST_ACCOUNTS.map((acc) => (
                  <option key={acc.loginId} value={acc.loginId}>
                    {acc.name} ({acc.loginId} • {acc.category})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setLoginModalOpen(true)}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
            >
              <LogIn className="w-3.5 h-3.5 text-blue-600" /> PIN 1111
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* ==================== MODULE-WISE PENDING-VS-COMPLETED & SMS ALERT DASHBOARD ==================== */}
          <motion.div
            key={`dash-${activeSuite}-${activeLoginId}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className={`p-2 rounded-xl bg-gradient-to-r ${modulePendingDashboard.gradient} text-white shadow-xs`}>
                  <ListChecks className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="text-xs sm:text-sm font-extrabold text-slate-900">{modulePendingDashboard.title}</h2>
                  <p className="text-[11px] text-slate-500">Live pending items, automated SMS/email alerts & 1-click executive actions</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setNotificationDrawerOpen(true)}
                  className="px-3 py-1.5 bg-pink-50 text-pink-800 border border-pink-200 rounded-xl text-xs font-bold hover:bg-pink-100 flex items-center gap-1"
                >
                  <Bell className="w-3.5 h-3.5" /> Alerts & SMS Log ({alertNotifications.length})
                </button>
                {!isEmployeeMode && activeSuite === 'hrms' && (
                  <>
                    <button
                      onClick={() => openPayslipCustomizer(companyEmployees[0])}
                      className="px-3 py-1.5 bg-purple-50 text-purple-800 border border-purple-200 rounded-xl text-xs font-bold hover:bg-purple-100 flex items-center gap-1"
                    >
                      <Wallet className="w-3.5 h-3.5" /> + Create Payroll Slip
                    </button>
                    <button
                      onClick={() => setActiveModal('newOnboard')}
                      className="px-3 py-1.5 bg-gradient-to-r from-blue-700 to-indigo-600 text-white rounded-xl text-xs font-bold hover:opacity-95 flex items-center gap-1 shadow-xs"
                    >
                      <UserPlus className="w-3.5 h-3.5" /> + Create Employee Profile
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {modulePendingDashboard.cards.map((card) => {
                const styles =
                  card.tone === 'rose'
                    ? 'border-rose-200 bg-gradient-to-br from-rose-50 to-white'
                    : card.tone === 'amber'
                    ? 'border-amber-200 bg-gradient-to-br from-amber-50 to-white'
                    : card.tone === 'pink'
                    ? 'border-pink-200 bg-gradient-to-br from-pink-50 to-white'
                    : card.tone === 'emerald'
                    ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-white'
                    : 'border-blue-200 bg-gradient-to-br from-blue-50 to-white';
                const valColor =
                  card.tone === 'rose'
                    ? 'text-rose-700'
                    : card.tone === 'amber'
                    ? 'text-amber-800'
                    : card.tone === 'pink'
                    ? 'text-pink-700'
                    : card.tone === 'emerald'
                    ? 'text-emerald-700'
                    : 'text-blue-800';

                return (
                  <motion.div
                    key={card.id}
                    {...cardSpring}
                    className={`p-3.5 rounded-2xl border shadow-2xs flex flex-col justify-between gap-2 ${styles}`}
                  >
                    <div>
                      <div className="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">{card.label}</div>
                      <div className={`text-sm font-extrabold mt-0.5 ${valColor}`}>{card.value}</div>
                      <div className="text-[11px] text-slate-600 mt-0.5">{card.sub}</div>
                    </div>
                    <button
                      onClick={card.onAction}
                      className="w-full py-1.5 px-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-blue-800 font-extrabold text-[11px] flex items-center justify-between transition"
                    >
                      <span>{card.btnLabel}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Animated Module Sub-Tabs Strip */}
          <div className="bg-white/95 p-2 rounded-2xl border border-slate-200/90 shadow-xs">
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${currentSuiteTabs.length >= 7 ? 'lg:grid-cols-4 xl:grid-cols-8' : 'lg:grid-cols-4'} gap-2`}>
              {currentSuiteTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = subTab === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSubTab(tab.id)}
                    className={`p-2 rounded-xl border text-left transition-all flex items-center gap-2 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600 shadow-sm'
                        : 'bg-slate-50/80 border-transparent hover:bg-slate-100 hover:border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs ${isActive ? 'bg-white/20 text-white' : tab.accent}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-1">
                        <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-sky-200' : 'text-slate-400'}`}>{tab.step}</span>
                        <span className={`text-[11px] font-bold truncate ${isActive ? 'text-white' : 'text-slate-800'}`}>{tab.label}</span>
                      </div>
                      <div className={`text-[10px] truncate ${isActive ? 'text-sky-100' : 'text-slate-500'}`}>{tab.sub}</div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* ===================================================================== */}
            {/* SUITE 1: HRM MODULE                                                   */}
            {/* ===================================================================== */}
            {activeSuite === 'hrms' && (
              <motion.div key={`hrms-${subTab}-${activeLoginId}-${selectedCompanyId}`} {...fadeUp} className="space-y-6">
                {/* 06 / 04. EVENTS & CELEBRATIONS HUB (BIRTHDAYS, MARRIAGE & WORK ANNIVERSARIES + AI WISHES) */}
                {subTab === 'events' && <EventsTab />}

                {/* EMPLOYEE'S OWN 360° PROFILE & STATIONERY */}
                {subTab === 'profile' && isEmployeeMode && myEmployeeProfile && <EmployeeProfileView emp={myEmployeeProfile} />}

                {/* 01. ADMIN: 360° PROFILES & STATIONERY */}
                {subTab === 'onboarding' && !isEmployeeMode && <OnboardingTab />}

                {/* 02. ATTENDANCE, PRESENT TODAY & LATE EMPLOYEE SMS ALERTS */}
                {subTab === 'attendance' && <AttendanceTab />}

                {/* 03. PAYROLL WIZARD & FLEXIBLE STATUTORY DEDUCTIONS */}
                {subTab === 'payroll' && !isEmployeeMode && <PayrollTab />}

                {/* 04. CLIENT VISITS */}
                {subTab === 'clientVisits' && <ClientVisitsTab />}

                {/* 05. DAILY & WEEKLY TASK REPORTS + PENDING WORK SMS REMINDERS */}
                {subTab === 'timesheet' && <TimesheetTab />}

                {/* 07. EXPENSES & LEAVES */}
                {subTab === 'ess' && <ExpensesLeavesTab />}

                {/* 08. LOANS & EMPLOYEE PAYSLIP */}
                {subTab === 'loans' && <LoansTab />}
              </motion.div>
            )}

            {/* ===================================================================== */}
            {/* SUITE 2: FULL INTERACTIVE CRM MODULE                                  */}
            {/* ===================================================================== */}
            {activeSuite === 'crm' && (
              <motion.div key={`crm-${subTab}-${selectedCompanyId}`} {...fadeUp} className="space-y-6">
                {subTab === 'pipeline' && <PipelineTab />}

                {subTab === 'estimates' && <EstimatesTab />}

                {subTab === 'projects' && <ProjectsTab />}

                {subTab === 'tickets' && <TicketsTab />}
              </motion.div>
            )}

            {/* ===================================================================== */}
            {/* SUITE 3: FULL INTERACTIVE ACCOUNTS & GST MODULE                       */}
            {/* ===================================================================== */}
            {activeSuite === 'accounts' && (
              <motion.div key={`acc-${subTab}-${selectedCompanyId}`} {...fadeUp} className="space-y-6">
                {subTab === 'invoices' && <InvoicesTab />}

                {subTab === 'compliance' && <ComplianceTab />}

                {subTab === 'expenses' && <AccountExpensesTab />}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* ==================== NOTIFICATION, CELEBRATIONS & SMS AUDIT DRAWER ==================== */}
      <AnimatePresence>
        {notificationDrawerOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setNotificationDrawerOpen(false)} className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40" />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 32 }} className="fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl z-50 flex flex-col">
              <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-gradient-to-r from-[#0b1736] to-blue-900 text-white">
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">Automated Alerts & SMS Log</div>
                  <h2 className="text-base font-extrabold mt-0.5">Notifications, Celebrations & SMS</h2>
                </div>
                <button onClick={() => setNotificationDrawerOpen(false)} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"><X className="w-4 h-4" /></button>
              </div>
              <div className="p-4 overflow-y-auto flex-1 space-y-3 text-xs">
                {alertNotifications.map((ntf) => (
                  <div key={ntf.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[10px]">{ntf.channel}</span>
                      <span className="text-[10px] text-slate-400 font-bold">{ntf.time}</span>
                    </div>
                    <div className="font-bold text-slate-900">To: {ntf.target}</div>
                    <p className="text-slate-600">{ntf.text}</p>
                  </div>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ==================== AI WISH COMPOSER MODAL ==================== */}
      <AnimatePresence>
        {wishComposer && <WishComposerModal />}
      </AnimatePresence>

      {/* ==================== 360° CLIENT DRAWER ==================== */}
      <AnimatePresence>
        {selectedDealDrawer && <DealDrawer />}
      </AnimatePresence>

      {/* ==================== 360° EMPLOYEE PROFILE & STATIONERY MODAL ==================== */}
      <AnimatePresence>
        {inspectEmployeeProfile && <EmployeeInspectModal />}
      </AnimatePresence>

      {/* ==================== CREATE / CUSTOMIZE PAYROLL SLIP MODAL ==================== */}
      <AnimatePresence>
        {customPayslipEmp && (() => {
          const slip = calculateDynamicPayslip(customPayslipEmp, customTaxFlags, customPayMonth, customPaidDays);
          const isNoneSelected = !customTaxFlags.epf && !customTaxFlags.esi && !customTaxFlags.pt && !customTaxFlags.tds;
          const isAllSelected = customTaxFlags.epf && customTaxFlags.esi && customTaxFlags.pt && customTaxFlags.tds;

          return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl text-xs max-h-[92vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                      Create Payroll Slip • Flexible EPF, ESI, PT, TDS, Any or None
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 mt-1">Payroll Slip Generator — {slip.name} ({slip.empId})</h3>
                  </div>
                  <button onClick={() => setCustomPayslipEmpId(null)}><X className="w-4 h-4 text-slate-400" /></button>
                </div>

                {!isEmployeeMode && (
                  <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Select Employee ({companyEmployees.length})</label>
                        <select value={customPayslipEmp.id} onChange={(e) => handleSelectPayslipEmployee(e.target.value)} className="w-full p-2 border rounded-lg bg-white font-bold">
                          {companyEmployees.map((emp) => (
                            <option key={emp.id} value={emp.id}>{emp.name} ({emp.id} • {emp.dept})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Pay Month</label>
                        <input type="text" value={customPayMonth} onChange={(e) => setCustomPayMonth(e.target.value)} className="w-full p-2 border rounded-lg bg-white font-semibold" />
                      </div>
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Paid Days</label>
                        <input type="number" min="1" max="31" value={customPaidDays} onChange={(e) => setCustomPaidDays(e.target.value)} className="w-full p-2 border rounded-lg bg-white font-bold" />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-indigo-200/70">
                      <span className="font-extrabold text-indigo-950">Select Deductions (Any Combination, All, or None):</span>
                      <button type="button" onClick={() => handleSaveEmployeeStatutoryFlags(customPayslipEmp.id, customTaxFlags)} className="px-2.5 py-1 bg-indigo-700 text-white rounded-lg font-bold text-[11px]">
                        Save Preferences to Profile
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[
                        { key: 'epf', label: 'EPF (12%)' },
                        { key: 'esi', label: 'ESI (0.75%)' },
                        { key: 'pt', label: 'PT (₹200)' },
                        { key: 'tds', label: 'TDS Tax (5%)' },
                      ].map((item) => (
                        <label key={item.key} className={`px-3 py-1.5 rounded-lg border font-bold cursor-pointer flex items-center gap-1.5 ${customTaxFlags[item.key] ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-300'}`}>
                          <input type="checkbox" checked={customTaxFlags[item.key]} onChange={(e) => setCustomTaxFlags((prev) => ({ ...prev, [item.key]: e.target.checked }))} />
                          <span>{item.label}</span>
                        </label>
                      ))}
                      <button type="button" onClick={() => setCustomTaxFlags({ epf: true, esi: true, pt: true, tds: true })} className={`px-3 py-1.5 rounded-lg border font-bold ${isAllSelected ? 'bg-indigo-800 text-white' : 'bg-white text-indigo-800'}`}>
                        Select All
                      </button>
                      <button type="button" onClick={() => setCustomTaxFlags({ epf: false, esi: false, pt: false, tds: false })} className={`px-3 py-1.5 rounded-lg border font-bold ${isNoneSelected ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-800'}`}>
                        ✓ None (Exempt)
                      </button>
                    </div>
                  </div>
                )}

                <div id="printable-invoice" className="space-y-3 border p-4 rounded-xl">
                  <div className="flex justify-between items-start border-b pb-3">
                    <div>
                      <div className="text-base font-extrabold text-blue-900">{currentCompany.name}</div>
                      <div className="text-slate-500">{currentCompany.address || 'Sector 18, Kopar Khairane, Navi Mumbai'}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-extrabold text-sm">SALARY PAYSLIP</div>
                      <div className="text-blue-700 font-bold">{slip.payMonth} • Paid Days: {slip.paidDays}</div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-900 text-white rounded-xl flex justify-between font-extrabold text-sm">
                    <span>NET TAKE-HOME SALARY (After Selected Deductions: ₹{slip.deductions.totalDeductions.toLocaleString('en-IN')})</span>
                    <span>₹{slip.netPay.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t">
                  <button onClick={() => setCustomPayslipEmpId(null)} className="px-3 py-1.5 border rounded-xl">Close</button>
                  <button onClick={() => window.print()} className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold flex items-center gap-1">
                    <Printer className="w-3.5 h-3.5" /> Print Payslip PDF
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* ==================== OTHER MODALS (ONBOARD, EXPENSE, LOAN, LEAVE, INVOICE, DEAL, LOGIN) ==================== */}
      <AnimatePresence>
        {activeModal === 'newOnboard' && <NewOnboardModal />}

        {activeModal === 'generalExpense' && <GeneralExpenseModal />}

        {activeModal === 'applyLoan' && <ApplyLoanModal />}

        {activeModal === 'applyLeave' && <ApplyLeaveModal />}

        {activeModal === 'newInvoice' && <NewInvoiceModal />}

        {activeModal === 'newLead' && <NewLeadModal />}

        {previewInvoiceModal && <InvoicePreviewModal />}

        {loginModalOpen && <LoginModal />}
      </AnimatePresence>

      <AnimatePresence>
        {toastMsg && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} className="fixed bottom-5 right-5 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl text-xs font-medium flex items-center gap-2.5 z-50 border border-slate-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
