import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Briefcase,
  IndianRupee,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Plus,
  Receipt,
  Printer,
  X,
  CheckSquare,
  Menu,
  ClipboardList,
  Building2,
  Wand2,
  FilePlus,
  Ticket,
  FolderKanban,
  UserCog,
  UserPlus,
  KeyRound,
  LogIn,
  MapPin,
  Landmark,
  Calculator,
  ChevronRight,
  ListChecks,
  ArrowRight,
  CreditCard,
  BadgeCheck,
  Phone,
  Mail,
  Home,
  UserCheck,
  Wallet,
  PlayCircle,
  Search,
  Sparkles,
  Bot,
  History,
  TrendingUp,
  RotateCcw,
  Bell,
  Cake,
  Heart,
  Award,
  Send,
  MessageSquare,
  AlertTriangle,
} from 'lucide-react';
import { GROUP_COMPANIES, TEST_ACCOUNTS, LOAN_POLICIES, AI_SUGGESTIONS, INITIAL_DATA } from './data/mockData';

class PortalErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected rendering error' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg max-w-md w-full space-y-3 text-xs">
            <div className="text-base font-extrabold text-rose-700">Portal Recovery Mode</div>
            <p className="text-slate-600">Resetting cached browser test state ({this.state.errorMessage}).</p>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="w-full py-2.5 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800"
            >
              Reset Storage & Reload Portal
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const fadeUp = {
  initial: { opacity: 0, y: 14, scale: 0.99 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -10, scale: 0.99 },
  transition: { duration: 0.22, ease: 'easeOut' },
};

const cardSpring = {
  whileHover: { y: -3, transition: { duration: 0.16 } },
  whileTap: { scale: 0.98 },
};

const HRM_ADMIN_TABS = [
  { id: 'onboarding', step: '01', label: '360° Profiles & Cards', sub: '29 Staff • ID & Visiting Cards', icon: UserCog, accent: 'text-indigo-600 bg-indigo-50' },
  { id: 'attendance', step: '02', label: 'Attendance & Late SMS', sub: '94/100 Present • Late Alerts', icon: UserCheck, accent: 'text-emerald-600 bg-emerald-50' },
  { id: 'payroll', step: '03', label: 'Payroll & Slips (Tax/PF)', sub: 'Optional EPF/ESI/PT/TDS', icon: Wallet, accent: 'text-purple-600 bg-purple-50' },
  { id: 'clientVisits', step: '04', label: 'Client Visits (100m)', sub: 'Room 471 Sec 18 & Alerts', icon: MapPin, accent: 'text-rose-600 bg-rose-50' },
  { id: 'timesheet', step: '05', label: 'Daily & Weekly Reports', sub: 'Pending Task SMS Alerts', icon: ClipboardList, accent: 'text-blue-600 bg-blue-50' },
  { id: 'events', step: '06', label: 'Events & Celebrations', sub: 'Birthdays & Anniversaries', icon: Cake, accent: 'text-pink-600 bg-pink-50' },
  { id: 'ess', step: '07', label: 'Expenses & Leaves', sub: '₹500 Food Cap & Leaves', icon: Receipt, accent: 'text-amber-600 bg-amber-50' },
  { id: 'loans', step: '08', label: 'Employee Loans & EMI', sub: 'Sanction & Payroll EMI', icon: Landmark, accent: 'text-teal-600 bg-teal-50' },
];

const HRM_EMPLOYEE_TABS = [
  { id: 'profile', step: '01', label: 'My 360° Profile & Cards', sub: 'ID, Visiting Card, Leaves & Pay', icon: UserCog, accent: 'text-indigo-600 bg-indigo-50' },
  { id: 'attendance', step: '02', label: 'Daily & Monthly Attendance', sub: 'Shift Check-In & Present Today', icon: Clock, accent: 'text-blue-600 bg-blue-50' },
  { id: 'timesheet', step: '03', label: 'Daily & Weekly Task Report', sub: 'Log Tasks & Submit Weekly', icon: ClipboardList, accent: 'text-emerald-600 bg-emerald-50' },
  { id: 'events', step: '04', label: 'Events & Wishes', sub: 'Birthdays & Anniversaries', icon: Cake, accent: 'text-pink-600 bg-pink-50' },
  { id: 'clientVisits', step: '05', label: 'Client Visit Check-In/Out', sub: 'Room 471 Sec 18 & Claims', icon: MapPin, accent: 'text-rose-600 bg-rose-50' },
  { id: 'ess', step: '06', label: 'My Expenses & Leaves', sub: 'Client/Petrol/Food & All Leaves', icon: Receipt, accent: 'text-amber-600 bg-amber-50' },
  { id: 'loans', step: '07', label: 'My Loans & Salary Slip', sub: 'EMI Balance & Payslip PDF', icon: Landmark, accent: 'text-purple-600 bg-purple-50' },
];

const CRM_TABS = [
  { id: 'pipeline', step: '01', label: 'Visual Sales Pipeline', sub: 'Kanban Deals & AI Win Score', icon: Briefcase, accent: 'text-blue-600 bg-blue-50' },
  { id: 'estimates', step: '02', label: 'Quotations & Estimates', sub: 'Proposals & 1-Click Convert', icon: FilePlus, accent: 'text-sky-600 bg-sky-50' },
  { id: 'projects', step: '03', label: 'IT Projects & Milestones', sub: 'Delivery & Auto GST Billing', icon: FolderKanban, accent: 'text-emerald-600 bg-emerald-50' },
  { id: 'tickets', step: '04', label: 'Support Tickets & AMC', sub: 'SLA Helpdesk & Renewals', icon: Ticket, accent: 'text-amber-600 bg-amber-50' },
];

const ACCOUNTS_TABS = [
  { id: 'invoices', step: '01', label: 'GST Invoices & Billing', sub: '18% GST & Payment SMS Alerts', icon: IndianRupee, accent: 'text-blue-600 bg-blue-50' },
  { id: 'compliance', step: '02', label: 'Statutory Compliance', sub: 'EPF, ESIC, PT & TDS', icon: ShieldCheck, accent: 'text-emerald-600 bg-emerald-50' },
  { id: 'expenses', step: '03', label: 'Expenses & Loan Payouts', sub: 'HRMS Claims, Loans & Bills', icon: Receipt, accent: 'text-purple-600 bg-purple-50' },
];

function computeCelebrations(empList) {
  const list = Array.isArray(empList) ? empList : [];
  const events = [];
  const fmt = (iso) => {
    if (!iso || typeof iso !== 'string') return '';
    const p = iso.split('-');
    if (p.length !== 3) return iso;
    const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${p[2]} ${m[parseInt(p[1], 10) - 1] || p[1]}`;
  };
  const getTiming = (iso) => {
    const mmdd = iso.slice(5);
    if (mmdd === '12-07') return { label: 'Today (07 Dec)', priority: 1, isUrgent: true };
    if (mmdd === '12-08') return { label: 'Tomorrow (08 Dec)', priority: 2, isUrgent: true };
    return { label: `Upcoming (${fmt(iso)})`, priority: 3, isUrgent: false };
  };

  list.forEach((emp) => {
    const compName = GROUP_COMPANIES.find((c) => c.id === emp.companyId)?.shortName || 'TIBE Allianz';
    if (emp.dob) {
      const t = getTiming(emp.dob);
      events.push({ uid: `${emp.id}-dob`, empId: emp.id, name: emp.name, role: emp.role, dept: emp.dept, phone: emp.phone, companyName: compName, type: 'Birthday', dateStr: fmt(emp.dob), timing: t.label, priority: t.priority, isUrgent: t.isUrgent, yearsLabel: '' });
    }
    if (emp.marriageAnniversary) {
      const t = getTiming(emp.marriageAnniversary);
      const yr = 2026 - parseInt(emp.marriageAnniversary.slice(0, 4), 10);
      events.push({ uid: `${emp.id}-marr`, empId: emp.id, name: emp.name, role: emp.role, dept: emp.dept, phone: emp.phone, companyName: compName, type: 'Marriage Anniversary', dateStr: fmt(emp.marriageAnniversary), timing: t.label, priority: t.priority, isUrgent: t.isUrgent, yearsLabel: yr > 0 ? `${yr} Yr(s)` : '' });
    }
    if (emp.joiningDate) {
      const t = getTiming(emp.joiningDate);
      const yr = 2026 - parseInt(emp.joiningDate.slice(0, 4), 10);
      const suffix = yr === 1 ? '1st' : yr === 2 ? '2nd' : yr === 3 ? '3rd' : `${yr}th`;
      events.push({ uid: `${emp.id}-work`, empId: emp.id, name: emp.name, role: emp.role, dept: emp.dept, phone: emp.phone, companyName: compName, type: 'Work Anniversary', dateStr: fmt(emp.joiningDate), timing: t.label, priority: t.priority, isUrgent: t.isUrgent, yearsLabel: yr > 0 ? `${suffix} Work Anniv.` : '2026 Joiner' });
    }
  });
  return events.sort((a, b) => a.priority - b.priority);
}

function calculateDynamicPayslip(emp, flagsOverride = null, monthOverride = 'December 2026', paidDaysOverride = null) {
  const gross = Number(emp?.monthlySalary || 25000);
  const basic = Math.round(gross * 0.5);
  const hra = Math.round(gross * 0.25);
  const specialAllowance = gross - basic - hra;

  const flags = flagsOverride || emp?.statutoryFlags || { epf: false, esi: false, pt: false, tds: false };
  const epf = flags.epf ? Math.min(3000, Math.round(basic * 0.12)) : 0;
  const esi = flags.esi ? Math.round(gross * 0.0075) : 0;
  const pt = flags.pt ? 200 : 0;
  const tds = flags.tds ? Math.round(gross * 0.05) : 0;
  const loanEmi = Number(emp?.activeLoanEmi || 0);

  const totalDeductions = epf + esi + pt + tds + loanEmi;
  const netPay = Math.max(0, gross - totalDeductions);

  return {
    empId: emp?.id || 'EMP-101',
    name: emp?.name || 'Employee',
    role: emp?.role || 'Staff',
    dept: emp?.dept || 'Department',
    pan: emp?.pan || 'ABCPS1234K',
    uan: emp?.uan || 'N/A',
    bankAccount: emp?.bankAccount || 'HDFC •••• 4821',
    payMonth: monthOverride || 'December 2026',
    paidDays: paidDaysOverride !== null ? Number(paidDaysOverride) : emp?.monthlyAttendance?.presentDays || 26,
    flags,
    earnings: { basic, hra, specialAllowance, gross },
    deductions: { epf, esi, pt, tds, loanEmi, totalDeductions },
    netPay,
  };
}

function useSafePersistentState(key, fallback) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw || raw === 'undefined' || raw === 'null') return fallback;
      const parsed = JSON.parse(raw);
      if (Array.isArray(fallback)) {
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
      }
      if (typeof fallback === 'object' && fallback !== null) {
        return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed) ? parsed : fallback;
      }
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      if (state !== undefined && state !== null) {
        localStorage.setItem(key, JSON.stringify(state));
      }
    } catch {
      // ignore storage errors
    }
  }, [key, state]);

  return [state, setState];
}

function TibePortalContent() {
  const [activeLoginId, setActiveLoginId] = useState('ADM-01');
  const [selectedCompanyId, setSelectedCompanyId] = useState('COMP-01');
  const [activeSuite, setActiveSuite] = useState('hrms');
  const [subTab, setSubTab] = useState('events');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [notificationDrawerOpen, setNotificationDrawerOpen] = useState(false);

  const [deptFilter, setDeptFilter] = useState('ALL');
  const [empSearchQuery, setEmpSearchQuery] = useState('');
  const [aiPromptMode, setAiPromptMode] = useState('risk');

  const currentUser = useMemo(
    () => TEST_ACCOUNTS.find((a) => a.loginId === activeLoginId) || TEST_ACCOUNTS[0],
    [activeLoginId]
  );
  const isEmployeeMode = !currentUser.isAdminOrHr;

  const currentCompany =
    selectedCompanyId === 'ALL'
      ? { id: 'ALL', name: 'All 12 TIBE Group Companies', shortName: 'All 12 Companies', sector: 'Consolidated Group View', city: 'Pan-India', address: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai', headcount: 515 }
      : GROUP_COMPANIES.find((c) => c.id === selectedCompanyId) || GROUP_COMPANIES[0];

  const currentSuiteTabs = useMemo(() => {
    if (activeSuite === 'hrms') return isEmployeeMode ? HRM_EMPLOYEE_TABS : HRM_ADMIN_TABS;
    if (activeSuite === 'crm') return CRM_TABS;
    return ACCOUNTS_TABS;
  }, [activeSuite, isEmployeeMode]);

  // Persistent Shared States (v12)
  const [employees, setEmployees] = useSafePersistentState('tibe_v12_employees', INITIAL_DATA.employees || []);
  const [loansList, setLoansList] = useSafePersistentState('tibe_v12_loans', INITIAL_DATA.employeeLoans || []);
  const [clientSites] = useSafePersistentState('tibe_v12_sites', INITIAL_DATA.clientVisitSites || []);
  const [clientVisitLogs, setClientVisitLogs] = useSafePersistentState('tibe_v12_visits', INITIAL_DATA.clientVisitLogs || []);
  const [activeVisitsMap, setActiveVisitsMap] = useSafePersistentState('tibe_v12_active_visits', {});
  const [attendanceLogs, setAttendanceLogs] = useSafePersistentState('tibe_v12_attendance', INITIAL_DATA.attendanceLogs || []);
  const [timesheetEntries, setTimesheetEntries] = useSafePersistentState('tibe_v12_timesheets', INITIAL_DATA.timesheetEntries || []);
  const [weeklySubmissions, setWeeklySubmissions] = useSafePersistentState('tibe_v12_weekly', INITIAL_DATA.weeklyReportSubmissions || []);
  const [hrRequests, setHrRequests] = useSafePersistentState('tibe_v12_requests', INITIAL_DATA.hrRequests || []);
  const [punchedInMap, setPunchedInMap] = useSafePersistentState('tibe_v12_punched', {
    'EMP-101': true,
    'EMP-102': true,
    'EMP-103': true,
    'EMP-104': true,
    'EMP-105': true,
    'EMP-106': true,
    'EMP-116': true,
    'EMP-121': true,
    'ADM-01': true,
    'HR-01': true,
  });

  // Automated SMS, WhatsApp & Portal Notification Feed
  const [alertNotifications, setAlertNotifications] = useSafePersistentState('tibe_v12_notifications', [
    { id: 'NTF-1', channel: 'Celebration Alert', target: 'Urmil Ruia, Vikram Deshmukh, Rohan Kulkarni & Sneha Iyer', text: 'Tomorrow (08 Dec) is Birthday / Work Anniversary / Marriage Anniversary — Click to send AI Wish!', time: 'Auto-Scheduled' },
    { id: 'NTF-2', channel: 'SMS & CRM Alert', target: 'DataPro Retail Systems (INV-2026-106)', text: 'Overdue GST Invoice ₹1,77,000 pending payment reminder queued.', time: '10:30 AM' },
    { id: 'NTF-3', channel: 'HR Attendance SMS', target: 'Late Arrival / Pending Daily Task Watch', text: '3 employees flagged for morning late arrival (> 09:45 AM) & daily task follow-up.', time: '09:50 AM' },
  ]);

  const [wishedIds, setWishedIds] = useSafePersistentState('tibe_v12_wished', []);
  const [wishComposer, setWishComposer] = useState(null);

  // CRM & Accounts States
  const [deals, setDeals] = useSafePersistentState('tibe_v12_deals', INITIAL_DATA.deals || []);
  const [estimates, setEstimates] = useSafePersistentState('tibe_v12_estimates', INITIAL_DATA.estimates || []);
  const [projects, setProjects] = useSafePersistentState('tibe_v12_projects', INITIAL_DATA.projects || []);
  const [tickets, setTickets] = useSafePersistentState('tibe_v12_tickets', INITIAL_DATA.supportTickets || []);
  const [amcRenewals] = useState(INITIAL_DATA.amcRenewals || []);
  const [complianceList, setComplianceList] = useSafePersistentState('tibe_v12_compliance', INITIAL_DATA.complianceStatus || []);
  const [invoices, setInvoices] = useSafePersistentState('tibe_v12_invoices', INITIAL_DATA.invoices || []);
  const [expenses, setExpenses] = useSafePersistentState('tibe_v12_expenses', INITIAL_DATA.expenses || []);
  const [pipelineFilter, setPipelineFilter] = useState('ALL');
  const [selectedDealDrawer, setSelectedDealDrawer] = useState(null);
  const [previewInvoiceModal, setPreviewInvoiceModal] = useState(null);

  // 360° Employee Profile & Custom Payslip States
  const [inspectEmployeeProfile, setInspectEmployeeProfile] = useState(null);
  const [profileSectionTab, setProfileSectionTab] = useState('stationery');
  const [customPayslipEmpId, setCustomPayslipEmpId] = useState(null);
  const [customTaxFlags, setCustomTaxFlags] = useState({ epf: false, esi: false, pt: false, tds: false });
  const [customPayMonth, setCustomPayMonth] = useState('December 2026');
  const [customPaidDays, setCustomPaidDays] = useState(26);

  // Client Visit & Expense States
  const safeClientSites = Array.isArray(clientSites) && clientSites.length > 0 ? clientSites : INITIAL_DATA.clientVisitSites;
  const [selectedSiteId, setSelectedSiteId] = useState('SITE-04');
  const [visitPurpose, setVisitPurpose] = useState('Client Product Demo & Requirement Discussion');
  const [travelMode, setTravelMode] = useState('Bike');
  const [travelKm, setTravelKm] = useState('16');
  const [travelAmount, setTravelAmount] = useState('128');
  const [foodAmount, setFoodAmount] = useState('450');

  const [generalExpenseForm, setGeneralExpenseForm] = useState({
    category: 'Client Meetings',
    detail: 'Client discussion & refreshments at Kopar Khairane Sec 18',
    amount: 450,
  });

  const [loanForm, setLoanForm] = useState({
    loanType: 'Emergency Medical Loan',
    principalAmount: 30000,
    tenureMonths: 6,
    reason: 'Medical checkup & treatment expenses',
  });

  const [newOnboard, setNewOnboard] = useState({
    name: '',
    role: 'Software Development Engineer',
    dept: 'IT Department',
    team: 'Core HRMS & ERP Web Squad',
    employmentType: 'Full-Time',
    totalExperience: '2.0 Years',
    workingDays: 'Mon – Sat',
    weeklyOff: 'Sunday',
    halfDay: 'Saturday (09:30 AM – 01:30 PM)',
    monthlySalary: 45000,
    dob: '1999-12-08',
    marriageAnniversary: '',
    joiningDate: '2026-12-10',
    phone: '+91 98200 11223',
    address: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai 400709',
    statutoryFlags: { epf: false, esi: false, pt: false, tds: false },
  });

  const [todayWorkMode, setTodayWorkMode] = useState('Work From Office (WFO)');
  const [payrollSteps, setPayrollSteps] = useState(INITIAL_DATA.payrollWizardSteps || []);
  const [payrollRun, setPayrollRun] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [tsForm, setTsForm] = useState({
    date: '07 Dec 2026',
    workMode: 'Work From Office (WFO)',
    project: 'HRMS & Payroll Portal',
    hours: '8.5',
    tasks: '',
  });
  const [leaveForm, setLeaveForm] = useState({ type: 'Sick Leave', days: 1, reason: 'Medical rest' });
  const [newInvoiceForm, setNewInvoiceForm] = useState({
    client: 'Novatech Solutions Pvt Ltd',
    project: 'Enterprise ERP — Milestone 2',
    base: 200000,
  });
  const [newLeadForm, setNewLeadForm] = useState({
    company: '',
    contactPerson: 'Managing Director',
    title: '',
    pipeline: 'IT Services',
    value: 550000,
  });

  const selectedSite = useMemo(
    () => safeClientSites.find((s) => s.id === selectedSiteId) || safeClientSites[0],
    [safeClientSites, selectedSiteId]
  );

  const activeUserVisit = (activeVisitsMap && activeVisitsMap[currentUser.empId]) || null;
  const isCurrentUserPunchedIn = Boolean(punchedInMap && punchedInMap[currentUser.empId]);
  const isFoodOver500 = Number(foodAmount || 0) > 500;

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4000);
  };

  // Dispatch Automated SMS / Alert & Record in Notification Center
  const sendAutomatedSmsAlert = (channel, target, message) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAlertNotifications((prev) => [
      { id: `NTF-${Date.now()}`, channel, target, text: message, time: now },
      ...(Array.isArray(prev) ? prev : []),
    ]);
    triggerToast(`${channel} sent to ${target}!`);
  };

  const filterByCompany = (arr) => {
    const safe = Array.isArray(arr) ? arr : [];
    return selectedCompanyId === 'ALL' ? safe : safe.filter((item) => !item.companyId || item.companyId === selectedCompanyId);
  };

  const companyEmployees = useMemo(() => filterByCompany(employees), [employees, selectedCompanyId]);
  const celebrationsList = useMemo(() => computeCelebrations(companyEmployees), [companyEmployees]);
  const urgentCelebrations = useMemo(() => celebrationsList.filter((c) => c.isUrgent), [celebrationsList]);

  const filteredRosterEmployees = useMemo(() => {
    return companyEmployees.filter((emp) => {
      const matchesDept =
        deptFilter === 'ALL' ||
        (deptFilter === 'MGMT' && ['Management & Strategy', 'HR Department', 'Accounts Department'].includes(emp.dept)) ||
        emp.dept === deptFilter;
      const q = empSearchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        emp.name.toLowerCase().includes(q) ||
        emp.id.toLowerCase().includes(q) ||
        (emp.role || '').toLowerCase().includes(q) ||
        (emp.team || '').toLowerCase().includes(q);
      return matchesDept && matchesSearch;
    });
  }, [companyEmployees, deptFilter, empSearchQuery]);

  const deptCounts = useMemo(() => {
    const itCount = companyEmployees.filter((e) => e.dept === 'IT Department').length;
    const salesCount = companyEmployees.filter((e) => e.dept === 'Sales Department').length;
    const fieldCount = companyEmployees.filter((e) => e.dept === 'Field Operations').length;
    const mgmtCount = companyEmployees.filter((e) => ['Management & Strategy', 'HR Department', 'Accounts Department'].includes(e.dept)).length;
    return { total: companyEmployees.length, itCount, salesCount, fieldCount, mgmtCount };
  }, [companyEmployees]);

  const companyLoans = useMemo(() => {
    const base = filterByCompany(loansList);
    return isEmployeeMode ? base.filter((l) => l.empId === currentUser.empId) : base;
  }, [loansList, selectedCompanyId, isEmployeeMode, currentUser.empId]);

  const companyAttendance = useMemo(() => {
    const base = filterByCompany(attendanceLogs);
    return isEmployeeMode ? base.filter((a) => a.empId === currentUser.empId) : base;
  }, [attendanceLogs, selectedCompanyId, isEmployeeMode, currentUser.empId]);

  const companyTimesheets = useMemo(() => {
    const base = filterByCompany(timesheetEntries);
    return isEmployeeMode ? base.filter((t) => t.empId === currentUser.empId) : base;
  }, [timesheetEntries, selectedCompanyId, isEmployeeMode, currentUser.empId]);

  const companyWeeklyReports = useMemo(() => {
    const base = filterByCompany(weeklySubmissions);
    return isEmployeeMode ? base.filter((w) => w.empId === currentUser.empId) : base;
  }, [weeklySubmissions, selectedCompanyId, isEmployeeMode, currentUser.empId]);

  const companyRequests = useMemo(() => {
    const base = filterByCompany(hrRequests);
    return isEmployeeMode ? base.filter((r) => r.empId === currentUser.empId) : base;
  }, [hrRequests, selectedCompanyId, isEmployeeMode, currentUser.empId]);

  const companyDeals = useMemo(() => filterByCompany(deals), [deals, selectedCompanyId]);
  const companyEstimates = useMemo(() => filterByCompany(estimates), [estimates, selectedCompanyId]);
  const companyProjects = useMemo(() => filterByCompany(projects), [projects, selectedCompanyId]);
  const companyTickets = useMemo(() => filterByCompany(tickets), [tickets, selectedCompanyId]);
  const companyInvoices = useMemo(() => filterByCompany(invoices), [invoices, selectedCompanyId]);
  const companyExpenses = useMemo(() => filterByCompany(expenses), [expenses, selectedCompanyId]);

  // Late Employees & Pending Daily Task Employees (For Automated SMS/Alert Reminders)
  const lateEmployeesList = useMemo(
    () => companyEmployees.filter((e) => (e.monthlyAttendance?.lateMarks || 0) > 0 || e.id === 'EMP-103' || e.id === 'EMP-114'),
    [companyEmployees]
  );

  const pendingTaskEmployeesList = useMemo(() => {
    const loggedIds = new Set(companyTimesheets.filter((t) => (t.date || '').includes('07 Dec')).map((t) => t.empId));
    return companyEmployees.filter((e) => !loggedIds.has(e.id)).slice(0, 6);
  }, [companyEmployees, companyTimesheets]);

  const myEmployeeProfile = useMemo(
    () => (Array.isArray(employees) ? employees : []).find((e) => e.id === currentUser.empId) || employees[0],
    [employees, currentUser.empId]
  );

  const customPayslipEmp = useMemo(() => {
    if (!customPayslipEmpId) return null;
    return (Array.isArray(employees) ? employees : []).find((e) => e.id === customPayslipEmpId) || employees[0];
  }, [customPayslipEmpId, employees]);

  const presentTodayMetrics = useMemo(() => {
    const base = INITIAL_DATA.attendanceTodaySummary;
    const activeCheckedInCount = Object.values(punchedInMap || {}).filter(Boolean).length;
    const totalPresent = Math.min(base.totalStrength, base.totalPresentToday + Math.max(0, activeCheckedInCount - 10));
    return { ...base, totalPresent };
  }, [punchedInMap]);

  const weeklyStats = useMemo(() => {
    const totalHours = companyTimesheets.reduce((sum, t) => sum + Number(t.hours || 0), 0);
    const wfoDays = companyTimesheets.filter((t) => (t.workMode || '').includes('WFO')).length;
    const wfhDays = companyTimesheets.filter((t) => (t.workMode || '').includes('WFH')).length;
    return { totalHours: totalHours.toFixed(1), wfoDays, wfhDays };
  }, [companyTimesheets]);

  const financialStats = useMemo(() => {
    const paidRevenue = companyInvoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + Number(i.total || 0), 0);
    const pendingReceivables = companyInvoices.filter((i) => i.status !== 'Paid').reduce((s, i) => s + Number(i.total || 0), 0);
    const paidExpenses = companyExpenses.filter((e) => e.status === 'Paid').reduce((s, e) => s + Number(e.amount || 0), 0);
    const pendingPayouts = companyExpenses.filter((e) => e.status !== 'Paid').reduce((s, e) => s + Number(e.amount || 0), 0);
    const baseCollected = paidRevenue + 1265000;
    const baseExpense = paidExpenses + 640000;
    return {
      collectedIncome: baseCollected,
      pendingReceivables,
      totalExpense: baseExpense,
      pendingPayouts,
      netProfit: baseCollected - baseExpense,
    };
  }, [companyInvoices, companyExpenses]);

  // ==================== MODULE-WISE PENDING-VS-COMPLETED DASHBOARD CARDS ====================
  const modulePendingDashboard = useMemo(() => {
    if (activeSuite === 'crm') {
      const pendingQuotes = companyEstimates.filter((e) => e.status !== 'Converted to Deal').length;
      const openTickets = companyTickets.filter((t) => t.status !== 'Resolved').length;
      const unpaidClientInvoices = companyInvoices.filter((i) => i.status !== 'Paid');
      const unpaidSum = unpaidClientInvoices.reduce((s, i) => s + Number(i.total || 0), 0);
      return {
        title: `CRM Pending & Client Payment Follow-Up Dashboard — ${currentCompany.shortName}`,
        gradient: 'from-blue-600 via-indigo-600 to-violet-700',
        cards: [
          {
            id: 'crm-p1',
            label: '1. Pending Client Payments',
            value: `₹${unpaidSum.toLocaleString('en-IN')} (${unpaidClientInvoices.length} Inv)`,
            sub: unpaidClientInvoices[0] ? `Overdue: ${unpaidClientInvoices[0].client}` : 'All client invoices paid',
            tone: unpaidClientInvoices.length > 0 ? 'rose' : 'emerald',
            btnLabel: 'Send Payment SMS',
            onAction: () => {
              const targetClient = unpaidClientInvoices[0]?.client || 'DataPro Retail Systems';
              sendAutomatedSmsAlert(
                'Client Payment SMS & Email',
                targetClient,
                `Reminder: Invoice payment of ₹${unpaidSum.toLocaleString('en-IN')} is pending with ${currentCompany.name}.`
              );
            },
          },
          {
            id: 'crm-p2',
            label: '2. Pending Quotations',
            value: `${pendingQuotes} Awaiting Sign-Off`,
            sub: 'Convert proposals into active deals',
            tone: pendingQuotes > 0 ? 'amber' : 'emerald',
            btnLabel: 'View Quotes',
            onAction: () => setSubTab('estimates'),
          },
          {
            id: 'crm-p3',
            label: '3. Pending Support & AMC',
            value: `${openTickets} Open • ${amcRenewals.length} AMC`,
            sub: 'SLA tickets & renewal reminders',
            tone: openTickets > 0 ? 'amber' : 'emerald',
            btnLabel: 'Helpdesk & AMC',
            onAction: () => setSubTab('tickets'),
          },
          {
            id: 'crm-p4',
            label: '4. Active Deals Pipeline',
            value: `${companyDeals.length} Deals (₹24.4L)`,
            sub: 'AI Win Score avg: 81%',
            tone: 'blue',
            btnLabel: 'Open Kanban',
            onAction: () => setSubTab('pipeline'),
          },
        ],
      };
    }

    if (activeSuite === 'accounts') {
      const pendingInvoices = companyInvoices.filter((i) => i.status !== 'Paid');
      const pendingChallans = complianceList.filter((c) => c.status !== 'Compliant');
      const pendingPayouts = companyExpenses.filter((e) => e.status !== 'Paid');
      return {
        title: `Accounts & GST Pending Receivables / Payouts Dashboard — ${currentCompany.shortName}`,
        gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
        cards: [
          {
            id: 'acc-p1',
            label: '1. Pending Client Payments',
            value: `₹${financialStats.pendingReceivables.toLocaleString('en-IN')}`,
            sub: `${pendingInvoices.length} unpaid GST invoice(s)`,
            tone: pendingInvoices.length > 0 ? 'rose' : 'emerald',
            btnLabel: 'SMS Client Reminder',
            onAction: () => {
              const cl = pendingInvoices[0]?.client || 'DataPro Retail Systems';
              sendAutomatedSmsAlert('GST Payment SMS', cl, `GST Invoice payment reminder for ₹${financialStats.pendingReceivables.toLocaleString('en-IN')}.`);
            },
          },
          {
            id: 'acc-p2',
            label: '2. Pending Payout Queue',
            value: `₹${financialStats.pendingPayouts.toLocaleString('en-IN')}`,
            sub: `${pendingPayouts.length} HRMS & loan disbursals`,
            tone: pendingPayouts.length > 0 ? 'amber' : 'emerald',
            btnLabel: 'Disburse Now',
            onAction: () => setSubTab('expenses'),
          },
          {
            id: 'acc-p3',
            label: '3. Pending Tax / PF Filings',
            value: `${pendingChallans.length} Challan(s) Due`,
            sub: 'EPF, ESIC & TDS compliance',
            tone: pendingChallans.length > 0 ? 'amber' : 'emerald',
            btnLabel: 'File Challans',
            onAction: () => setSubTab('compliance'),
          },
          {
            id: 'acc-p4',
            label: '4. Net Profit (Completed)',
            value: `₹${financialStats.netProfit.toLocaleString('en-IN')}`,
            sub: `Collected: ₹${financialStats.collectedIncome.toLocaleString('en-IN')}`,
            tone: 'emerald',
            btnLabel: 'View Invoices',
            onAction: () => setSubTab('invoices'),
          },
        ],
      };
    }

    if (isEmployeeMode) {
      const hasLoggedToday = companyTimesheets.some((t) => (t.date || '').includes('07 Dec'));
      const myPendingReqs = companyRequests.filter((r) => r.status === 'Pending Approval').length;
      return {
        title: `${currentUser.name} (${currentUser.empId}) — My Pending Tasks, Celebrations & Stationery`,
        gradient: 'from-indigo-600 via-blue-600 to-sky-600',
        cards: [
          {
            id: 'emp-c1',
            label: '1. Today Daily Task Status',
            value: hasLoggedToday ? 'Completed ✓' : 'Pending Today',
            sub: hasLoggedToday ? '07 Dec task entry saved' : 'Submit your daily tasks before 6:30 PM',
            tone: hasLoggedToday ? 'emerald' : 'rose',
            btnLabel: 'Log Tasks',
            onAction: () => setSubTab('timesheet'),
          },
          {
            id: 'emp-c2',
            label: '2. Upcoming Celebrations',
            value: `${urgentCelebrations.length} Tomorrow (08 Dec)`,
            sub: urgentCelebrations[0] ? `${urgentCelebrations[0].name} (${urgentCelebrations[0].type})` : 'View team calendar',
            tone: 'pink',
            btnLabel: 'Send AI Wish',
            onAction: () => setSubTab('events'),
          },
          {
            id: 'emp-c3',
            label: '3. 360° Stationery & Profile',
            value: 'ID & Visiting Card Ready',
            sub: 'Work Week, 7 Leave Types & Payslip',
            tone: 'blue',
            btnLabel: 'Open Profile',
            onAction: () => setSubTab('profile'),
          },
          {
            id: 'emp-c4',
            label: '4. My Pending Requests',
            value: `${myPendingReqs} Pending`,
            sub: 'Leaves, expenses & salary advance',
            tone: myPendingReqs > 0 ? 'amber' : 'emerald',
            btnLabel: 'View Claims',
            onAction: () => setSubTab('ess'),
          },
        ],
      };
    }

    // HRM Admin / HR Manager Pending-vs-Completed Dashboard
    const allReqs = filterByCompany(hrRequests);
    const pendingApprovals = allReqs.filter((r) => r.status === 'Pending Approval');
    const pendingLoans = filterByCompany(loansList).filter((l) => l.status === 'Pending Approval');

    return {
      title: `${currentUser.name} (${currentUser.title}) — HRM Pending Work & Automated SMS Alert Center`,
      gradient: 'from-[#0b1736] via-blue-900 to-indigo-900',
      cards: [
        {
          id: 'hrm-p1',
          label: '1. Pending Approvals Queue',
          value: `${pendingApprovals.length} Claims/Leaves • ${pendingLoans.length} Loan`,
          sub: 'Includes Food > ₹500 & Salary Advance',
          tone: pendingApprovals.length > 0 ? 'rose' : 'emerald',
          btnLabel: 'Approve Now',
          onAction: () => setSubTab('ess'),
        },
        {
          id: 'hrm-p2',
          label: '2. Pending Daily Task Logs',
          value: `${pendingTaskEmployeesList.length} Staff Pending`,
          sub: 'Send automated SMS reminder to log tasks',
          tone: 'amber',
          btnLabel: 'SMS Task Alert',
          onAction: () =>
            sendAutomatedSmsAlert(
              'Employee Task SMS',
              `${pendingTaskEmployeesList.length} Pending Employees`,
              'Reminder from TIBE HR: Please submit your Daily Task Report & hours before 06:30 PM today.'
            ),
        },
        {
          id: 'hrm-p3',
          label: '3. Late Arrival SMS Alerts',
          value: `${lateEmployeesList.length} Late Flagged`,
          sub: `Total Present Today: ${presentTodayMetrics.totalPresent}/${presentTodayMetrics.totalStrength}`,
          tone: 'amber',
          btnLabel: 'SMS Late Alert',
          onAction: () =>
            sendAutomatedSmsAlert(
              'Late Arrival SMS',
              lateEmployeesList.map((e) => e.name).join(', '),
              'HR Attendance Notice: Late arrival recorded today. Please regularize or maintain 09:30 AM shift timing.'
            ),
        },
        {
          id: 'hrm-p4',
          label: '4. Upcoming Celebrations',
          value: `${urgentCelebrations.length} Tomorrow (08 Dec)`,
          sub: 'Birthdays, Marriage & Work Anniversaries',
          tone: 'pink',
          btnLabel: 'Wish Team',
          onAction: () => setSubTab('events'),
        },
      ],
    };
  }, [
    activeSuite,
    isEmployeeMode,
    currentCompany,
    companyEstimates,
    companyTickets,
    companyInvoices,
    amcRenewals,
    companyDeals,
    complianceList,
    companyExpenses,
    financialStats,
    companyTimesheets,
    companyRequests,
    currentUser,
    urgentCelebrations,
    hrRequests,
    loansList,
    pendingTaskEmployeesList,
    lateEmployeesList,
    presentTodayMetrics,
    selectedCompanyId,
  ]);

  // Open AI Wish Composer Modal
  const openAiWishModal = (ev) => {
    const gen = AI_SUGGESTIONS.wishTemplates[ev.type] || AI_SUGGESTIONS.wishTemplates.Birthday;
    setWishComposer({ event: ev, message: gen(ev.name, ev.companyName, ev.yearsLabel) });
  };

  const handleSendAiWish = (e) => {
    e.preventDefault();
    if (!wishComposer) return;
    setWishedIds((prev) => [...prev, wishComposer.event.uid]);
    sendAutomatedSmsAlert(
      `${wishComposer.event.type} Wish (SMS + Email)`,
      wishComposer.event.name,
      wishComposer.message
    );
    setWishComposer(null);
  };

  // Payslip & Statutory Handlers
  const openPayslipCustomizer = (emp) => {
    const target = emp || companyEmployees[0] || employees[0];
    if (!target) return;
    setCustomPayslipEmpId(target.id);
    setCustomPayMonth('December 2026');
    setCustomPaidDays(target?.monthlyAttendance?.presentDays || 26);
    setCustomTaxFlags({
      epf: Boolean(target?.statutoryFlags?.epf),
      esi: Boolean(target?.statutoryFlags?.esi),
      pt: Boolean(target?.statutoryFlags?.pt),
      tds: Boolean(target?.statutoryFlags?.tds),
    });
  };

  const handleSelectPayslipEmployee = (empId) => {
    const target = (Array.isArray(employees) ? employees : []).find((e) => e.id === empId);
    if (!target) return;
    setCustomPayslipEmpId(target.id);
    setCustomPaidDays(target?.monthlyAttendance?.presentDays || 26);
    setCustomTaxFlags({
      epf: Boolean(target?.statutoryFlags?.epf),
      esi: Boolean(target?.statutoryFlags?.esi),
      pt: Boolean(target?.statutoryFlags?.pt),
      tds: Boolean(target?.statutoryFlags?.tds),
    });
  };

  const handleSaveEmployeeStatutoryFlags = (empId, newFlags) => {
    setEmployees((prev) =>
      (Array.isArray(prev) ? prev : []).map((e) => (e.id === empId ? { ...e, statutoryFlags: newFlags } : e))
    );
    triggerToast('Saved statutory deduction preferences to employee profile!');
  };

  const toggleInlineEmployeeFlag = (empId, flagKey) => {
    setEmployees((prev) =>
      (Array.isArray(prev) ? prev : []).map((e) => {
        if (e.id !== empId) return e;
        const curr = e.statutoryFlags || { epf: false, esi: false, pt: false, tds: false };
        return { ...e, statutoryFlags: { ...curr, [flagKey]: !curr[flagKey] } };
      })
    );
  };

  const setInlineEmployeeAllOrNone = (empId, enableAll) => {
    setEmployees((prev) =>
      (Array.isArray(prev) ? prev : []).map((e) =>
        e.id === empId
          ? { ...e, statutoryFlags: { epf: enableAll, esi: enableAll, pt: enableAll, tds: enableAll } }
          : e
      )
    );
    triggerToast(enableAll ? 'Enabled EPF, ESI, PT & TDS for employee.' : 'Set employee to Exempt (None).');
  };

  // CRM Handlers
  const handleAdvanceDeal = (dealId) => {
    const stages = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won'];
    setDeals((prev) =>
      (Array.isArray(prev) ? prev : []).map((d) => {
        if (d.id !== dealId) return d;
        const idx = stages.indexOf(d.stage);
        if (idx >= stages.length - 1) return d;
        const nextStage = stages[idx + 1];
        if (nextStage === 'Won') {
          setProjects((pPrev) => [
            {
              id: Date.now(),
              companyId: d.companyId || 'COMP-01',
              name: d.title,
              client: d.company,
              progress: 15,
              loggedHours: 12,
              estimatedHours: 240,
              milestone: 'Milestone 1: Kickoff & Architecture Sign-Off',
              team: 'Vikram D., Sumit G., Divya D.',
              deadline: '15 Jan 2027',
            },
            ...(Array.isArray(pPrev) ? pPrev : []),
          ]);
          triggerToast(`Deal WON (${d.company})! Auto-created active IT Project.`);
        } else {
          triggerToast(`Moved ${d.company} to ${nextStage}`);
        }
        return {
          ...d,
          stage: nextStage,
          timeline: [`07 Dec: Moved to "${nextStage}" stage`, ...(d.timeline || [])],
        };
      })
    );
  };

  const handleConvertEstimate = (estId) => {
    const est = (Array.isArray(estimates) ? estimates : []).find((e) => e.id === estId);
    if (!est || est.status === 'Converted to Deal') return;
    setEstimates((prev) => prev.map((e) => (e.id === estId ? { ...e, status: 'Converted to Deal' } : e)));
    setDeals((prev) => [
      {
        id: Date.now(),
        companyId: est.companyId || 'COMP-01',
        company: est.client,
        contactPerson: 'Authorized Signatory',
        gstin: '27AABCV8810K1Z3',
        title: est.title,
        pipeline: 'IT Services',
        stage: 'Proposal',
        value: est.amount,
        owner: currentUser.name,
        winProb: '86%',
        timeline: [`07 Dec: Quotation ${est.id} converted to active CRM Proposal`],
      },
      ...(Array.isArray(prev) ? prev : []),
    ]);
    triggerToast(`Quotation ${est.id} converted into active CRM Deal!`);
  };

  const handleCompleteProjectMilestone = (projId) => {
    const target = (Array.isArray(projects) ? projects : []).find((p) => p.id === projId);
    if (!target) return;
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projId
          ? { ...p, progress: Math.min(100, (p.progress || 50) + 25), loggedHours: Math.min(p.estimatedHours || 240, (p.loggedHours || 100) + 40) }
          : p
      )
    );
    const invNo = `INV-2026-${107 + (Array.isArray(invoices) ? invoices.length : 0)}`;
    setInvoices((prev) => [
      {
        id: invNo,
        companyId: target.companyId || 'COMP-01',
        client: target.client,
        project: `${target.name} — Milestone Billing`,
        base: 175000,
        gst: 31500,
        total: 206500,
        status: 'Sent',
      },
      ...(Array.isArray(prev) ? prev : []),
    ]);
    triggerToast(`Milestone signed off! Auto-generated 18% GST Invoice ${invNo} in Accounts.`);
  };

  const loanPreviewCalc = useMemo(() => {
    const policy = LOAN_POLICIES.find((p) => p.type === loanForm.loanType) || LOAN_POLICIES[0];
    const P = Math.max(1000, Number(loanForm.principalAmount) || 10000);
    const months = Math.max(1, Number(loanForm.tenureMonths) || 6);
    const rate = policy.annualInterestPct;
    const totalInterest = Math.round(P * (rate / 100) * (months / 12));
    const totalRepayable = P + totalInterest;
    const monthlyEmi = Math.round(totalRepayable / months);
    return { policy, P, months, rate, totalInterest, totalRepayable, monthlyEmi };
  }, [loanForm]);

  const handleApplyLoan = (e) => {
    e.preventDefault();
    const newLoan = {
      id: `LN-2026-0${(Array.isArray(loansList) ? loansList.length : 0) + 1}`,
      companyId: selectedCompanyId === 'ALL' ? 'COMP-01' : selectedCompanyId,
      empId: currentUser.empId,
      employee: currentUser.name,
      dept: currentUser.department,
      loanType: loanPreviewCalc.policy.type,
      principalAmount: loanPreviewCalc.P,
      interestRatePct: loanPreviewCalc.rate,
      tenureMonths: loanPreviewCalc.months,
      monthlyEmi: loanPreviewCalc.monthlyEmi,
      paidInstallments: 0,
      remainingBalance: loanPreviewCalc.totalRepayable,
      reason: loanForm.reason.trim() || 'Employee financial assistance',
      appliedDate: '07 Dec 2026',
      autoPayrollDeduct: true,
      status: isEmployeeMode ? 'Pending Approval' : 'Active',
    };
    setLoansList((prev) => [newLoan, ...(Array.isArray(prev) ? prev : [])]);
    setActiveModal(null);
    triggerToast(isEmployeeMode ? `Loan application (${newLoan.id}) submitted!` : `Loan ${newLoan.id} sanctioned!`);
  };

  const DepartmentFilterBar = () => (
    <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/40 p-3 rounded-xl border border-slate-200 mb-4">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {[
          { id: 'ALL', label: `All Staff (${deptCounts.total})` },
          { id: 'IT Department', label: `IT Software (${deptCounts.itCount})` },
          { id: 'Sales Department', label: `Sales Team (${deptCounts.salesCount})` },
          { id: 'Field Operations', label: `Client Visits / Field (${deptCounts.fieldCount})` },
          { id: 'MGMT', label: `Mgmt, HR & Accounts (${deptCounts.mgmtCount})` },
        ].map((pill) => (
          <motion.button
            key={pill.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => setDeptFilter(pill.id)}
            className={`px-3 py-1.5 rounded-lg font-bold transition ${
              deptFilter === pill.id
                ? 'bg-gradient-to-r from-blue-700 to-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-blue-50'
            }`}
          >
            {pill.label}
          </motion.button>
        ))}
      </div>

      <div className="relative w-full sm:w-64">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
        <input
          type="text"
          value={empSearchQuery}
          onChange={(e) => setEmpSearchQuery(e.target.value)}
          placeholder="Search name, ID, role or team..."
          className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
        />
      </div>
    </div>
  );

  // ==================== COMPLETE 360° EMPLOYEE PROFILE & STATIONERY RENDERER ====================
  const renderFullEmployeeProfile = (emp) => {
    if (!emp) return null;
    const empPayslip = calculateDynamicPayslip(emp);
    const empExpenses = (Array.isArray(hrRequests) ? hrRequests : []).filter((r) => r.empId === emp.id && !r.type.includes('Leave'));
    const empLoans = (Array.isArray(loansList) ? loansList : []).filter((l) => l.empId === emp.id);
    const empDailyAtt = (Array.isArray(attendanceLogs) ? attendanceLogs : []).filter((a) => a.empId === emp.id);
    const flags = emp.statutoryFlags || { epf: false, esi: false, pt: false, tds: false };
    const activeFlagsList = [
      flags.epf && 'EPF (12%)',
      flags.esi && 'ESI (0.75%)',
      flags.pt && 'PT (₹200)',
      flags.tds && 'TDS (5%)',
    ].filter(Boolean);

    return (
      <div className="space-y-5 text-xs">
        <div className="bg-gradient-to-r from-[#0b1736] via-blue-900 to-indigo-900 text-white p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-sky-400/20 border border-sky-300/40 flex items-center justify-center font-extrabold text-lg text-sky-200">
              {emp.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-extrabold">{emp.name}</h2>
                <span className="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded">{emp.id}</span>
                <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                  {emp.employmentType || 'Full-Time'}
                </span>
              </div>
              <p className="text-sky-200 mt-0.5">
                {emp.jobTitle || emp.role} • {emp.dept} • Team: <b>{emp.team || 'Core Operations'}</b>
              </p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => openPayslipCustomizer(emp)}
            className="px-3.5 py-2 bg-white text-blue-950 rounded-xl font-extrabold hover:bg-sky-50 flex items-center gap-1.5 shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" /> Create / Print Payslip
          </motion.button>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          {[
            { id: 'stationery', label: '1. Stationery (ID & Visiting Card)' },
            { id: 'personal', label: '2. Personal, Contact & Address' },
            { id: 'work', label: '3. Work, Team & Work Week' },
            { id: 'attendance', label: '4. Daily & Monthly Attendance' },
            { id: 'leaves', label: '5. Leave Balances (All 7 Types)' },
            { id: 'payroll', label: '6. Payroll, Tax Paid, Loans & Expenses' },
          ].map((sec) => (
            <button
              key={sec.id}
              onClick={() => setProfileSectionTab(sec.id)}
              className={`px-3 py-1.5 rounded-lg font-bold transition ${
                profileSectionTab === sec.id ? 'bg-blue-700 text-white shadow-xs' : 'text-slate-700 hover:bg-white'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>

        {profileSectionTab === 'stationery' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-blue-600" /> Official Employee ID Card
                </h3>
                <button onClick={() => window.print()} className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg font-bold">
                  Print ID Card
                </button>
              </div>
              <div className="max-w-xs mx-auto rounded-2xl overflow-hidden border border-slate-300 shadow-md bg-white">
                <div className="bg-gradient-to-r from-[#0b1736] to-blue-800 p-4 text-white text-center">
                  <div className="text-xs font-extrabold tracking-widest uppercase">{currentCompany.name}</div>
                  <div className="text-[10px] text-sky-300">Sector 18, Kopar Khairane, Navi Mumbai</div>
                </div>
                <div className="p-4 text-center space-y-2">
                  <div className="w-16 h-16 mx-auto rounded-full bg-blue-100 text-blue-900 font-extrabold text-lg flex items-center justify-center border-2 border-blue-600">
                    {emp.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">{emp.name}</div>
                    <div className="text-blue-700 font-bold">{emp.jobTitle || emp.role}</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl text-left space-y-1 text-[11px] border">
                    <div><b>Employee ID:</b> {emp.id}</div>
                    <div><b>Department:</b> {emp.dept}</div>
                    <div><b>Blood Group:</b> {emp.bloodGroup || 'O+'}</div>
                    <div><b>Emergency:</b> {emp.emergencyContact || emp.phone}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                  <BadgeCheck className="w-4 h-4 text-emerald-600" /> Corporate Visiting Card
                </h3>
                <button onClick={() => window.print()} className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg font-bold">
                  Print Visiting Card
                </button>
              </div>
              <div className="max-w-md mx-auto rounded-2xl overflow-hidden border border-slate-800 shadow-lg bg-gradient-to-br from-[#0b1736] via-slate-900 to-blue-950 text-white p-5 space-y-4">
                <div className="flex items-start justify-between border-b border-white/15 pb-3">
                  <div>
                    <div className="text-sm font-extrabold tracking-wide text-sky-300">{currentCompany.name}</div>
                    <div className="text-[10px] text-slate-300">{currentCompany.sector}</div>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-400/40 flex items-center justify-center font-extrabold text-xs text-sky-300">
                    TB
                  </div>
                </div>
                <div>
                  <div className="text-base font-extrabold text-white">{emp.name}</div>
                  <div className="text-xs font-semibold text-amber-300">{emp.jobTitle || emp.role} • {emp.dept}</div>
                </div>
                <div className="space-y-1 text-[11px] text-slate-200 pt-1">
                  <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-sky-400" /> {emp.phone || '+91 98201 44120'}</div>
                  <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-sky-400" /> {emp.email || `${emp.id.toLowerCase()}@tibeallianz.com`}</div>
                  <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-sky-400" /> {currentCompany.address || 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai'}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {profileSectionTab === 'personal' && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900">Personal Information, Contact Details & Residential Address</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border">
                <div className="text-[10px] font-bold uppercase text-slate-400">Date of Birth (Birthday)</div>
                <input
                  type="date"
                  value={emp.dob || ''}
                  onChange={(e) => {
                    setEmployees((prev) => prev.map((x) => (x.id === emp.id ? { ...x, dob: e.target.value } : x)));
                    triggerToast('Updated Date of Birth & synced Events Hub!');
                  }}
                  className="mt-1 w-full p-1.5 border rounded-lg bg-white font-bold"
                />
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border">
                <div className="text-[10px] font-bold uppercase text-slate-400">Marriage Anniversary</div>
                <input
                  type="date"
                  value={emp.marriageAnniversary || ''}
                  onChange={(e) => {
                    setEmployees((prev) => prev.map((x) => (x.id === emp.id ? { ...x, marriageAnniversary: e.target.value } : x)));
                    triggerToast('Updated Marriage Anniversary & synced Events Hub!');
                  }}
                  className="mt-1 w-full p-1.5 border rounded-lg bg-white font-bold"
                />
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border">
                <div className="text-[10px] font-bold uppercase text-slate-400">Blood Group & Emergency</div>
                <div className="font-bold text-slate-900 mt-1">{emp.bloodGroup || 'O+'} • {emp.emergencyContact || '+91 98201 44125'}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border">
                <div className="text-[10px] font-bold uppercase text-slate-400">Mobile Contact</div>
                <div className="font-bold text-slate-900 mt-1">{emp.phone || '+91 98201 44120'}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border">
                <div className="text-[10px] font-bold uppercase text-slate-400">Official Email</div>
                <div className="font-bold text-blue-700 mt-1">{emp.email || 'staff@tibeallianz.com'}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border">
                <div className="text-[10px] font-bold uppercase text-slate-400">Digital KYC</div>
                <div className="font-bold text-emerald-700 mt-1">{emp.kyc || 'Verified'}</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border">
              <div className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1"><Home className="w-3.5 h-3.5" /> Residential Address</div>
              <div className="font-semibold text-slate-800 mt-1">{emp.address || 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai 400709'}</div>
            </div>
          </div>
        )}

        {profileSectionTab === 'work' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <h3 className="font-bold text-sm text-slate-900">Work Info, Designation & Experience</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] text-slate-400 font-bold">EMPLOYEE ID</div><div className="font-extrabold text-slate-900 mt-0.5">{emp.id}</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] text-slate-400 font-bold">DATE OF JOINING</div><div className="font-extrabold text-blue-700 mt-0.5">{emp.joiningDate}</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] text-slate-400 font-bold">EMPLOYMENT TYPE</div><div className="font-bold text-slate-900 mt-0.5">{emp.employmentType || 'Full-Time'}</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] text-slate-400 font-bold">WORK EXPERIENCE</div><div className="font-bold text-emerald-700 mt-0.5">{emp.totalExperience || '2.0 Years'}</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] text-slate-400 font-bold">DESIGNATION</div><div className="font-bold text-slate-900 mt-0.5">{emp.role}</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] text-slate-400 font-bold">JOB TITLE & DEPT</div><div className="font-bold text-slate-900 mt-0.5">{emp.jobTitle || emp.role} ({emp.dept})</div></div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <h3 className="font-bold text-sm text-slate-900">Assigned Team & Work Week Schedule</h3>
              <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200">
                <div className="text-[10px] font-bold uppercase text-indigo-700">Assigned Team / Squad</div>
                <div className="text-sm font-extrabold text-slate-900 mt-0.5">{emp.team || 'Core Operations Squad'}</div>
                <div className="text-slate-600 mt-0.5">Reporting Manager: <b>{emp.manager}</b></div>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] text-slate-400 font-bold">WORKING DAYS</div><div className="font-bold text-slate-900 mt-0.5">{emp.workingDays || 'Mon – Sat'}</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] text-slate-400 font-bold">WEEKLY OFF</div><div className="font-bold text-rose-700 mt-0.5">{emp.weeklyOff || 'Sunday'}</div></div>
                <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] text-slate-400 font-bold">HALF DAY</div><div className="font-bold text-amber-700 mt-0.5">{emp.halfDay || 'Saturday'}</div></div>
              </div>
            </div>
          </div>
        )}

        {profileSectionTab === 'attendance' && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900">Monthly Attendance Log Summary (December 2026)</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] font-bold text-slate-400">WORKING DAYS</div><div className="text-lg font-extrabold text-slate-900">{emp.monthlyAttendance?.workingDays || 26}</div></div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div className="text-[10px] font-bold text-emerald-700">PRESENT DAYS</div><div className="text-lg font-extrabold text-emerald-800">{emp.monthlyAttendance?.presentDays || 25}</div></div>
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200"><div className="text-[10px] font-bold text-blue-700">WFO DAYS</div><div className="text-lg font-extrabold text-blue-800">{emp.monthlyAttendance?.wfoDays || 18}</div></div>
              <div className="p-3 rounded-xl bg-purple-50 border border-purple-200"><div className="text-[10px] font-bold text-purple-700">WFH DAYS</div><div className="text-lg font-extrabold text-purple-800">{emp.monthlyAttendance?.wfhDays || 7}</div></div>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200"><div className="text-[10px] font-bold text-amber-700">LATE MARKS</div><div className="text-lg font-extrabold text-amber-800">{emp.monthlyAttendance?.lateMarks || 0}</div></div>
            </div>

            <div className="pt-2">
              <div className="font-bold text-slate-700 mb-2">Daily Attendance Punch Log</div>
              {empDailyAtt.length > 0 ? (
                <table className="w-full text-left border border-slate-200">
                  <thead className="bg-slate-100">
                    <tr><th className="p-2">Date</th><th className="p-2">Mode</th><th className="p-2">Clock In → Out</th><th className="p-2">Status</th></tr>
                  </thead>
                  <tbody>
                    {empDailyAtt.map((a) => (
                      <tr key={a.id} className="border-t">
                        <td className="p-2 font-bold">{a.date}</td>
                        <td className="p-2">{a.workMode}</td>
                        <td className="p-2">{a.clockIn} → {a.clockOut}</td>
                        <td className="p-2 text-emerald-700 font-bold">{a.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-slate-500">Checked in on schedule ({emp.workMode}) for December 2026.</p>
              )}
            </div>
          </div>
        )}

        {profileSectionTab === 'leaves' && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold text-sm text-slate-900">Complete Leave Ledger (Sick, Casual, Earned, Comp-Off, Event, Paid & LOP)</h3>
              <button onClick={() => setActiveModal('applyLeave')} className="px-3 py-1.5 bg-blue-700 text-white rounded-xl font-bold">
                + Apply Leave
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center">
              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200"><div className="text-[10px] font-bold text-blue-700">SICK LEAVE</div><div className="text-xl font-extrabold text-blue-900 mt-1">{emp.leaveBalances?.sick ?? 5}d</div></div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200"><div className="text-[10px] font-bold text-emerald-700">CASUAL LEAVE</div><div className="text-xl font-extrabold text-emerald-900 mt-1">{emp.leaveBalances?.casual ?? 6}d</div></div>
              <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200"><div className="text-[10px] font-bold text-indigo-700">EARNED LEAVE</div><div className="text-xl font-extrabold text-indigo-900 mt-1">{emp.leaveBalances?.earned ?? 12}d</div></div>
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200"><div className="text-[10px] font-bold text-amber-700">COMP-OFF</div><div className="text-xl font-extrabold text-amber-900 mt-1">{emp.leaveBalances?.compOff ?? 1}d</div></div>
              <div className="p-3.5 rounded-xl bg-pink-50 border border-pink-200"><div className="text-[10px] font-bold text-pink-700">EVENT LEAVE</div><div className="text-xl font-extrabold text-pink-900 mt-1">{emp.leaveBalances?.eventLeave ?? 2}d</div></div>
              <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200"><div className="text-[10px] font-bold text-teal-700">PAID LEAVES</div><div className="text-xl font-extrabold text-teal-900 mt-1">{emp.leaveBalances?.paidTotal ?? 26}d</div></div>
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200"><div className="text-[10px] font-bold text-rose-700">LOSS OF PAY</div><div className="text-xl font-extrabold text-rose-800 mt-1">{emp.leaveBalances?.lop ?? 0}d</div></div>
            </div>
          </div>
        )}

        {profileSectionTab === 'payroll' && (
          <div className="space-y-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Payroll Summary, Total Earned, Tax Paid & Loans</h3>
                  <p className="text-slate-500">
                    Applied Deductions: <b>{activeFlagsList.length > 0 ? activeFlagsList.join(', ') : 'None (Tax & PF Exempt)'}</b>
                  </p>
                </div>
                <button
                  onClick={() => openPayslipCustomizer(emp)}
                  className="px-3.5 py-2 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800"
                >
                  Edit EPF / ESI / PT / TDS & Create Payslip
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="text-[10px] font-bold text-emerald-700 uppercase">Total Earned (YTD)</div>
                  <div className="text-lg font-extrabold text-emerald-900 mt-0.5">₹{(emp.ytdEarned || emp.monthlySalary).toLocaleString('en-IN')}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
                  <div className="text-[10px] font-bold text-rose-700 uppercase">Total Tax & PF Paid</div>
                  <div className="text-lg font-extrabold text-rose-800 mt-0.5">₹{(emp.ytdTaxPaid || 0).toLocaleString('en-IN')}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200">
                  <div className="text-[10px] font-bold text-indigo-700 uppercase">Active Loan Balance</div>
                  <div className="text-lg font-extrabold text-indigo-900 mt-0.5">
                    ₹{empLoans.reduce((s, l) => s + Number(l.remainingBalance || 0), 0).toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200">
                  <div className="text-[10px] font-bold text-blue-700 uppercase">Current Net Salary</div>
                  <div className="text-lg font-extrabold text-blue-900 mt-0.5">₹{empPayslip.netPay.toLocaleString('en-IN')}/mo</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-sm text-slate-900">Expense Claims (Client Meetings, Petrol, Food & Other)</h3>
                <button onClick={() => setActiveModal('generalExpense')} className="px-3 py-1.5 bg-amber-600 text-white rounded-xl font-bold">
                  + Submit Expense Claim
                </button>
              </div>
              {empExpenses.length > 0 ? (
                <table className="w-full text-left border border-slate-200">
                  <thead className="bg-slate-100">
                    <tr><th className="p-2">Category</th><th className="p-2">Claim Details</th><th className="p-2">Amount</th><th className="p-2">Status</th></tr>
                  </thead>
                  <tbody>
                    {empExpenses.map((ex) => (
                      <tr key={ex.id} className="border-t">
                        <td className="p-2 font-bold text-blue-800">{ex.expenseCategory || ex.type}</td>
                        <td className="p-2">{ex.detail}</td>
                        <td className="p-2 font-extrabold">{ex.amount}</td>
                        <td className="p-2"><span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">{ex.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-slate-500">No expense claims submitted yet for {emp.name}.</p>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Sidebar Content
  const SidebarContent = () => (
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

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50/30 to-indigo-50/40">
      <aside className="hidden lg:flex w-64 bg-gradient-to-b from-[#0b1736] via-[#0f1f4b] to-[#0a132c] text-slate-200 flex-col shrink-0 z-30 shadow-2xl">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-slate-900/60 z-40 lg:hidden" />
            <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 320, damping: 32 }} className="fixed top-0 left-0 bottom-0 w-72 bg-[#0b1736] text-slate-200 z-50 shadow-2xl lg:hidden">
              <SidebarContent />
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
                {subTab === 'events' && (
                  <div className="space-y-6">
                    {/* Urgent Celebration Notifications Spotlight */}
                    <div className="bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50 border border-pink-200 p-5 rounded-2xl shadow-xs space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-pink-600 to-rose-600 text-white px-3 py-0.5 rounded-full">
                            Automatic Celebration Alerts • Tomorrow (08 Dec 2026)
                          </span>
                          <h2 className="text-base font-extrabold text-slate-900 mt-1.5">
                            Birthdays, Marriage Anniversaries & Work Anniversaries — Send 1-Click AI Wishes
                          </h2>
                        </div>
                        {isEmployeeMode && (
                          <button
                            onClick={() => {
                              setProfileSectionTab('personal');
                              setSubTab('profile');
                            }}
                            className="px-3.5 py-2 bg-white border border-pink-300 text-pink-800 rounded-xl text-xs font-bold hover:bg-pink-100"
                          >
                            Edit My DOB & Marriage Anniversary →
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
                        {urgentCelebrations.map((ev) => {
                          const wished = wishedIds.includes(ev.uid);
                          return (
                            <motion.div
                              key={ev.uid}
                              {...cardSpring}
                              className="bg-white p-4 rounded-2xl border border-pink-200 shadow-xs flex flex-col justify-between gap-3"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <span
                                    className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 ${
                                      ev.type === 'Birthday'
                                        ? 'bg-amber-100 text-amber-800'
                                        : ev.type === 'Marriage Anniversary'
                                        ? 'bg-pink-100 text-pink-800'
                                        : 'bg-blue-100 text-blue-800'
                                    }`}
                                  >
                                    {ev.type === 'Birthday' && <Cake className="w-3 h-3" />}
                                    {ev.type === 'Marriage Anniversary' && <Heart className="w-3 h-3" />}
                                    {ev.type === 'Work Anniversary' && <Award className="w-3 h-3" />}
                                    {ev.type}
                                  </span>
                                  <div className="text-sm font-extrabold text-slate-900 mt-1.5">{ev.name}</div>
                                  <div className="text-slate-500">{ev.role} • {ev.dept}</div>
                                </div>
                                <span className="text-[10px] font-extrabold bg-pink-600 text-white px-2 py-1 rounded-lg shrink-0">
                                  {ev.timing}
                                </span>
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                                <span className="font-semibold text-slate-600">{ev.yearsLabel || ev.dateStr}</span>
                                <button
                                  onClick={() => openAiWishModal(ev)}
                                  className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 transition ${
                                    wished
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-gradient-to-r from-blue-700 to-indigo-600 text-white hover:opacity-95'
                                  }`}
                                >
                                  <Wand2 className="w-3 h-3" />
                                  <span>{wished ? 'Wished ✓' : 'AI Wish & SMS'}</span>
                                </button>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Full Company Events Calendar Table */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                      <h3 className="text-sm font-bold text-slate-900 mb-3">
                        Complete Celebration Calendar ({celebrationsList.length} Milestones Synced)
                      </h3>
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 border-b">
                            <th className="p-2.5">Employee</th>
                            <th className="p-2.5">Department</th>
                            <th className="p-2.5">Celebration Type</th>
                            <th className="p-2.5">Date & Milestone</th>
                            <th className="p-2.5">Notification Window</th>
                            <th className="p-2.5">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {celebrationsList.slice(0, 18).map((ev) => {
                            const wished = wishedIds.includes(ev.uid);
                            return (
                              <tr key={ev.uid} className={ev.isUrgent ? 'bg-pink-50/40' : 'hover:bg-slate-50'}>
                                <td className="p-2.5 font-bold text-slate-900">{ev.name}</td>
                                <td className="p-2.5 text-slate-600">{ev.dept}</td>
                                <td className="p-2.5 font-semibold">{ev.type}</td>
                                <td className="p-2.5">{ev.dateStr} {ev.yearsLabel && `(${ev.yearsLabel})`}</td>
                                <td className="p-2.5">
                                  <span className={`px-2 py-0.5 rounded font-bold ${ev.isUrgent ? 'bg-pink-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                                    {ev.timing}
                                  </span>
                                </td>
                                <td className="p-2.5">
                                  <button
                                    onClick={() => openAiWishModal(ev)}
                                    className={`px-2.5 py-1 rounded-lg font-bold ${
                                      wished ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                                    }`}
                                  >
                                    {wished ? 'Wished ✓' : 'Send Wish'}
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* EMPLOYEE'S OWN 360° PROFILE & STATIONERY */}
                {subTab === 'profile' && isEmployeeMode && myEmployeeProfile && renderFullEmployeeProfile(myEmployeeProfile)}

                {/* 01. ADMIN: 360° PROFILES & STATIONERY */}
                {subTab === 'onboarding' && !isEmployeeMode && (
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          360° Employee Profiles & Stationery Directory ({filteredRosterEmployees.length} of {deptCounts.total} Shown)
                        </h3>
                        <p className="text-xs text-slate-500">
                          Filter by IT Software, Sales Team, or Client Visits—click <b>360° Profile & Cards</b> or <b>Create Payslip</b>
                        </p>
                      </div>
                      <button onClick={() => setActiveModal('newOnboard')} className="px-3.5 py-2 bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5">
                        <UserPlus className="w-3.5 h-3.5" /> + Create Employee Profile
                      </button>
                    </div>

                    <DepartmentFilterBar />

                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 border-b">
                          <th className="p-2.5">Employee & ID</th>
                          <th className="p-2.5">Department & Team</th>
                          <th className="p-2.5">Designation & Type</th>
                          <th className="p-2.5">Statutory Deductions</th>
                          <th className="p-2.5">Monthly CTC</th>
                          <th className="p-2.5">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredRosterEmployees.map((e) => {
                          const f = e.statutoryFlags || { epf: false, esi: false, pt: false, tds: false };
                          const activeLabels = [f.epf && 'EPF', f.esi && 'ESI', f.pt && 'PT', f.tds && 'TDS'].filter(Boolean);
                          const deptBadge =
                            e.dept === 'IT Department'
                              ? 'bg-blue-50 text-blue-700'
                              : e.dept === 'Sales Department'
                              ? 'bg-amber-50 text-amber-800'
                              : e.dept === 'Field Operations'
                              ? 'bg-rose-50 text-rose-700'
                              : 'bg-purple-50 text-purple-700';

                          return (
                            <tr key={e.id} className="hover:bg-slate-50">
                              <td className="p-2.5">
                                <div className="font-bold text-slate-900">{e.name} <span className="font-mono text-slate-500">({e.id})</span></div>
                                <div className="text-[11px] text-slate-500">{e.phone}</div>
                              </td>
                              <td className="p-2.5">
                                <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${deptBadge}`}>{e.dept}</span>
                                <div className="text-[11px] text-slate-500 mt-0.5">{e.team}</div>
                              </td>
                              <td className="p-2.5">
                                <b>{e.jobTitle || e.role}</b>
                                <div className="text-[11px] text-slate-500">{e.employmentType || 'Full-Time'} • DOJ: {e.joiningDate}</div>
                              </td>
                              <td className="p-2.5">
                                {activeLabels.length > 0 ? (
                                  <div className="flex flex-wrap gap-1">
                                    {activeLabels.map((lbl) => (
                                      <span key={lbl} className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[10px]">
                                        {lbl}
                                      </span>
                                    ))}
                                  </div>
                                ) : (
                                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                    None (Exempt)
                                  </span>
                                )}
                              </td>
                              <td className="p-2.5 font-extrabold">₹{(e.monthlySalary || 25000).toLocaleString('en-IN')}</td>
                              <td className="p-2.5 flex flex-wrap gap-1.5">
                                <button
                                  onClick={() => {
                                    setProfileSectionTab('stationery');
                                    setInspectEmployeeProfile(e);
                                  }}
                                  className="px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg font-bold hover:bg-indigo-100"
                                >
                                  360° Profile & Cards
                                </button>
                                <button
                                  onClick={() => openPayslipCustomizer(e)}
                                  className="px-2.5 py-1 bg-purple-700 text-white rounded-lg font-bold hover:bg-purple-800"
                                >
                                  Create Payslip
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* 02. ATTENDANCE, PRESENT TODAY & LATE EMPLOYEE SMS ALERTS */}
                {subTab === 'attendance' && (
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-xs space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                            Live Attendance Summary — 07 Dec 2026
                          </span>
                          <h2 className="text-base font-extrabold text-slate-900 mt-1">
                            Total Present Today: {presentTodayMetrics.totalPresent} / {presentTodayMetrics.totalStrength} Employees (94%)
                          </h2>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <select value={todayWorkMode} onChange={(e) => setTodayWorkMode(e.target.value)} className="text-xs font-semibold bg-slate-50 border rounded-xl px-3 py-2">
                            <option value="Work From Office (WFO)">Work From Office (WFO)</option>
                            <option value="Work From Home (WFH)">Work From Home (WFH)</option>
                          </select>
                          <button
                            onClick={() => {
                              const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                              if (!isCurrentUserPunchedIn) {
                                setPunchedInMap((prev) => ({ ...(prev || {}), [currentUser.empId]: true }));
                                setAttendanceLogs((prev) => [
                                  { id: `ATT-${Date.now()}`, companyId: 'COMP-01', date: '07 Dec 2026 (Today)', empId: currentUser.empId, employee: currentUser.name, dept: currentUser.department, workMode: todayWorkMode, clockIn: now, clockOut: 'Active Shift', hours: '0h 05m', status: 'Checked In' },
                                  ...(Array.isArray(prev) ? prev : []),
                                ]);
                                triggerToast(`${currentUser.name} Checked In (${todayWorkMode}) at ${now}`);
                              } else {
                                setPunchedInMap((prev) => ({ ...(prev || {}), [currentUser.empId]: false }));
                                triggerToast(`${currentUser.name} Checked Out at ${now}`);
                              }
                            }}
                            className={`px-4 py-2 rounded-xl text-xs font-bold text-white ${isCurrentUserPunchedIn ? 'bg-rose-600' : 'bg-emerald-600'}`}
                          >
                            {isCurrentUserPunchedIn ? 'Punch Out' : 'Punch In'}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div className="text-slate-500">Total Present Today</div><div className="text-xl font-extrabold text-emerald-700">{presentTodayMetrics.totalPresent}</div></div>
                        <div className="p-3 rounded-xl bg-blue-50 border border-blue-200"><div className="text-slate-500">Work From Office (WFO)</div><div className="text-xl font-extrabold text-blue-700">{presentTodayMetrics.presentWfo}</div></div>
                        <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div className="text-slate-500">Work From Home (WFH)</div><div className="text-xl font-extrabold text-indigo-700">{presentTodayMetrics.presentWfh}</div></div>
                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200"><div className="text-slate-500">On Client Visit</div><div className="text-xl font-extrabold text-amber-700">{presentTodayMetrics.onClientVisit}</div></div>
                        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200"><div className="text-slate-500">On Leave / Absent</div><div className="text-xl font-extrabold text-rose-700">{presentTodayMetrics.onLeave} / {presentTodayMetrics.absent}</div></div>
                      </div>
                    </div>

                    {/* Automated Late Arrival SMS Alert Panel (Admin / HR) */}
                    {!isEmployeeMode && (
                      <div className="bg-amber-50/70 border border-amber-200 p-4 rounded-2xl space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="font-extrabold text-amber-950 text-sm">Late Arrival & Shift Compliance SMS Reminders</div>
                            <div className="text-amber-800">Send automated SMS/WhatsApp alerts to employees arriving after 09:45 AM</div>
                          </div>
                          <button
                            onClick={() =>
                              sendAutomatedSmsAlert(
                                'Bulk Late Arrival SMS',
                                `${lateEmployeesList.length} Flagged Staff`,
                                'TIBE HR Alert: Please adhere to the 09:30 AM shift start or submit an attendance regularization request.'
                              )
                            }
                            className="px-3.5 py-2 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 flex items-center gap-1.5"
                          >
                            <MessageSquare className="w-3.5 h-3.5" /> Send SMS Alert to All Late Staff
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {lateEmployeesList.map((emp) => (
                            <div key={emp.id} className="bg-white p-3 rounded-xl border border-amber-200 flex items-center justify-between gap-2">
                              <div>
                                <div className="font-bold text-slate-900">{emp.name} ({emp.id})</div>
                                <div className="text-[11px] text-slate-500">{emp.dept} • {emp.phone}</div>
                              </div>
                              <button
                                onClick={() =>
                                  sendAutomatedSmsAlert(
                                    'Late Arrival SMS',
                                    `${emp.name} (${emp.phone})`,
                                    `Hi ${emp.name}, you were marked late today. Please update your shift log on TIBE HRMS.`
                                  )
                                }
                                className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg font-bold hover:bg-amber-200 shrink-0"
                              >
                                Send SMS
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                      <h3 className="text-sm font-bold text-slate-900 mb-3">Daily Attendance Logs</h3>
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 border-b">
                            <th className="p-2.5">Date</th>
                            <th className="p-2.5">Employee</th>
                            <th className="p-2.5">Department</th>
                            <th className="p-2.5">Work Mode</th>
                            <th className="p-2.5">Check-In → Out</th>
                            <th className="p-2.5">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {companyAttendance.map((log) => (
                            <tr key={log.id} className="hover:bg-slate-50">
                              <td className="p-2.5 font-bold">{log.date}</td>
                              <td className="p-2.5 font-bold text-blue-700">{log.employee} ({log.empId})</td>
                              <td className="p-2.5">{log.dept}</td>
                              <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold">{log.workMode}</span></td>
                              <td className="p-2.5">{log.clockIn} → {log.clockOut}</td>
                              <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">{log.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 03. PAYROLL WIZARD & FLEXIBLE STATUTORY DEDUCTIONS */}
                {subTab === 'payroll' && !isEmployeeMode && (
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded-full">
                            Step 6 Flexible Statutory Control • EPF, ESI, PT, TDS, Any or None
                          </span>
                          <h2 className="text-base font-extrabold text-slate-900 mt-1">
                            6-Step Payroll Run & Per-Employee Tax / PF Configurator ({deptCounts.total} Employees)
                          </h2>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => openPayslipCustomizer(filteredRosterEmployees[0] || companyEmployees[0])}
                            className="px-3.5 py-2 bg-purple-700 text-white rounded-xl text-xs font-bold hover:bg-purple-800 flex items-center gap-1.5"
                          >
                            <FilePlus className="w-3.5 h-3.5" /> + Create Payroll Slip
                          </button>
                          <button
                            onClick={() => {
                              setPayrollRun(true);
                              triggerToast('December 2026 Payroll executed across all 29 profiles!');
                            }}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                          >
                            <PlayCircle className="w-3.5 h-3.5" /> {payrollRun ? 'Payroll Processed ✓' : 'Execute Monthly Payroll'}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                        {payrollSteps.map((st) => (
                          <button
                            key={st.step}
                            onClick={() => setPayrollSteps((prev) => prev.map((s) => (s.step === st.step ? { ...s, completed: !s.completed } : s)))}
                            className={`p-3 rounded-xl border text-left flex items-start gap-2 ${
                              st.step === 6 ? 'bg-purple-50/70 border-purple-300 ring-1 ring-purple-300/40' : 'bg-emerald-50/40 border-emerald-200'
                            }`}
                          >
                            <CheckSquare className={`w-4 h-4 shrink-0 ${st.step === 6 ? 'text-purple-700' : 'text-emerald-600'}`} />
                            <div>
                              <div className="font-bold text-slate-900">Step {st.step}: {st.title}</div>
                              <div className="text-slate-600">{st.subtitle}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                      <DepartmentFilterBar />
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 border-b">
                            <th className="p-2.5">Employee & Dept</th>
                            <th className="p-2.5">Gross Salary</th>
                            <th className="p-2.5 text-center">EPF (12%)</th>
                            <th className="p-2.5 text-center">ESI (0.75%)</th>
                            <th className="p-2.5 text-center">PT (₹200)</th>
                            <th className="p-2.5 text-center">TDS (5%)</th>
                            <th className="p-2.5 text-center">Quick Presets</th>
                            <th className="p-2.5">Net Payable</th>
                            <th className="p-2.5">Payroll Slip</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredRosterEmployees.map((emp) => {
                            const f = emp.statutoryFlags || { epf: false, esi: false, pt: false, tds: false };
                            const slip = calculateDynamicPayslip(emp);
                            const isExempt = !f.epf && !f.esi && !f.pt && !f.tds;
                            return (
                              <tr key={emp.id} className="hover:bg-slate-50">
                                <td className="p-2.5">
                                  <div className="font-bold text-slate-900">{emp.name} ({emp.id})</div>
                                  <div className="text-[11px] text-slate-500">{emp.dept} • {emp.role}</div>
                                </td>
                                <td className="p-2.5 font-bold">₹{slip.earnings.gross.toLocaleString('en-IN')}</td>
                                {['epf', 'esi', 'pt', 'tds'].map((key) => (
                                  <td key={key} className="p-2.5 text-center">
                                    <input
                                      type="checkbox"
                                      checked={Boolean(f[key])}
                                      onChange={() => toggleInlineEmployeeFlag(emp.id, key)}
                                      className="w-4 h-4 accent-blue-700 cursor-pointer"
                                    />
                                  </td>
                                ))}
                                <td className="p-2.5 text-center">
                                  <div className="inline-flex gap-1">
                                    <button
                                      type="button"
                                      onClick={() => setInlineEmployeeAllOrNone(emp.id, true)}
                                      className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-bold text-[10px] hover:bg-blue-100"
                                    >
                                      All
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setInlineEmployeeAllOrNone(emp.id, false)}
                                      className={`px-2 py-0.5 rounded font-bold text-[10px] border ${
                                        isExempt
                                          ? 'bg-emerald-600 text-white border-emerald-600'
                                          : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-emerald-50'
                                      }`}
                                    >
                                      None
                                    </button>
                                  </div>
                                </td>
                                <td className="p-2.5 font-extrabold text-emerald-700">₹{slip.netPay.toLocaleString('en-IN')}</td>
                                <td className="p-2.5">
                                  <button
                                    onClick={() => openPayslipCustomizer(emp)}
                                    className="px-3 py-1 bg-purple-700 text-white rounded-lg font-bold hover:bg-purple-800"
                                  >
                                    Create / Print Slip
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 04. CLIENT VISITS */}
                {subTab === 'clientVisits' && (
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4 text-xs">
                      <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                        ✓ Verified Inside 100m Zone • Room No. 471, Sector 18, Kopar Khairane
                      </span>
                      <h2 className="text-base font-extrabold text-slate-900">
                        {activeUserVisit ? `Active Visit: ${activeUserVisit.clientCompany}` : `Client Visit Check-In — ${currentUser.name}`}
                      </h2>
                      {!activeUserVisit ? (
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <select value={selectedSiteId} onChange={(e) => setSelectedSiteId(e.target.value)} className="p-2.5 border rounded-xl bg-slate-50 font-semibold">
                              {safeClientSites.map((s) => (
                                <option key={s.id} value={s.id}>{s.clientCompany} — {s.locationName}</option>
                              ))}
                            </select>
                            <input type="text" value={visitPurpose} onChange={(e) => setVisitPurpose(e.target.value)} className="p-2.5 border rounded-xl" />
                          </div>
                          <button
                            onClick={() => {
                              const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                              const v = { id: `CV-${Date.now()}`, companyId: 'COMP-01', empId: currentUser.empId, employee: currentUser.name, dept: currentUser.department, clientCompany: selectedSite.clientCompany, locationName: selectedSite.locationName, checkInTime: now, checkOutTime: 'Active On-Site', expenseSummary: 'Pending Check-Out', status: 'Checked In (On-Site)' };
                              setActiveVisitsMap((p) => ({ ...(p || {}), [currentUser.empId]: v }));
                              setClientVisitLogs((p) => [v, ...(Array.isArray(p) ? p : [])]);
                              sendAutomatedSmsAlert('Field Check-In Alert', 'HR Manager & Director', `${currentUser.name} checked in at ${selectedSite.clientCompany} (18m inside 100m zone).`);
                            }}
                            className="w-full py-3 rounded-xl font-extrabold text-white bg-blue-700 hover:bg-blue-800"
                          >
                            Check In at Client Location & Notify HR / Director
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="grid grid-cols-3 gap-3">
                            <select value={travelMode} onChange={(e) => setTravelMode(e.target.value)} className="p-2 border rounded-xl"><option value="Bike">Bike / Petrol</option><option value="Cab">Cab / Auto</option><option value="Train">Train</option></select>
                            <input type="number" placeholder="km" value={travelKm} onChange={(e) => { setTravelKm(e.target.value); setTravelAmount(String(Math.round((Number(e.target.value) || 0) * 8))); }} className="p-2 border rounded-xl" />
                            <input type="number" placeholder="Travel ₹" value={travelAmount} onChange={(e) => setTravelAmount(e.target.value)} className="p-2 border rounded-xl font-bold" />
                          </div>
                          <input type="number" value={foodAmount} onChange={(e) => setFoodAmount(e.target.value)} className="w-full p-2 border rounded-xl font-bold" placeholder="Food ₹ (Limit 500)" />
                          {isFoodOver500 && <div className="text-rose-700 font-bold">Food exceeds ₹500 limit — Sent for HR approval!</div>}
                          <button
                            onClick={() => {
                              const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                              const fAmt = Number(foodAmount) || 0;
                              const tAmt = Number(travelAmount) || 0;
                              const over = fAmt > 500;
                              setClientVisitLogs((p) => (Array.isArray(p) ? p : []).map((x) => (x.id === activeUserVisit.id ? { ...x, checkOutTime: now, expenseSummary: `${travelMode} (${travelKm}km = ₹${tAmt}) + Food ₹${fAmt}`, status: 'Completed' } : x)));
                              setHrRequests((p) => [{ id: Date.now(), companyId: 'COMP-01', expenseCategory: 'Client Meetings & Food', type: over ? 'Client Visit Expense (Food > ₹500 Approval)' : 'Client Visit Expense', empId: currentUser.empId, employee: currentUser.name, detail: `${activeUserVisit.clientCompany} • ${travelMode} ${travelKm}km + Food ₹${fAmt}`, amount: `₹${tAmt + fAmt}`, foodOverLimit: over, status: 'Pending Approval' }, ...(Array.isArray(p) ? p : [])]);
                              setActiveVisitsMap((p) => { const c = { ...(p || {}) }; delete c[currentUser.empId]; return c; });
                              triggerToast('Checked Out & Expense Claim submitted!');
                            }}
                            className="w-full py-3 rounded-xl font-extrabold text-white bg-emerald-600"
                          >
                            Check Out & Submit Expense
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                      <h3 className="text-sm font-bold text-slate-900 mb-3">Field Client Visit Logs ({clientVisitLogs.length})</h3>
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 border-b">
                            <th className="p-2.5">Field Employee</th>
                            <th className="p-2.5">Client Location</th>
                            <th className="p-2.5">Check-In → Out</th>
                            <th className="p-2.5">Expense Summary</th>
                            <th className="p-2.5">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {clientVisitLogs.map((v) => (
                            <tr key={v.id}>
                              <td className="p-2.5 font-bold">{v.employee} ({v.empId})</td>
                              <td className="p-2.5"><b>{v.clientCompany}</b><div className="text-slate-500">{v.locationName}</div></td>
                              <td className="p-2.5">{v.checkInTime} → {v.checkOutTime}</td>
                              <td className="p-2.5">{v.expenseSummary}</td>
                              <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">{v.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 05. DAILY & WEEKLY TASK REPORTS + PENDING WORK SMS REMINDERS */}
                {subTab === 'timesheet' && (
                  <div className="space-y-6">
                    {!isEmployeeMode && pendingTaskEmployeesList.length > 0 && (
                      <div className="bg-blue-50/80 border border-blue-200 p-4 rounded-2xl space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="font-extrabold text-blue-950 text-sm">Employees With Pending Daily Task Log (07 Dec)</div>
                            <div className="text-blue-800">Send automated SMS/WhatsApp reminders to employees who have not submitted today's task report</div>
                          </div>
                          <button
                            onClick={() =>
                              sendAutomatedSmsAlert(
                                'Daily Task SMS Reminder',
                                `${pendingTaskEmployeesList.length} Pending Employees`,
                                'TIBE HRMS Alert: Your daily task report for 07 Dec is still pending. Please log your tasks now.'
                              )
                            }
                            className="px-3.5 py-2 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800 flex items-center gap-1.5"
                          >
                            <MessageSquare className="w-3.5 h-3.5" /> Remind All Pending Staff via SMS
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {pendingTaskEmployeesList.map((emp) => (
                            <div key={emp.id} className="bg-white p-3 rounded-xl border border-blue-200 flex items-center justify-between gap-2">
                              <div>
                                <div className="font-bold text-slate-900">{emp.name} ({emp.id})</div>
                                <div className="text-[11px] text-slate-500">{emp.dept}</div>
                              </div>
                              <button
                                onClick={() =>
                                  sendAutomatedSmsAlert(
                                    'Task Reminder SMS',
                                    `${emp.name} (${emp.phone})`,
                                    `Hi ${emp.name}, reminder to update your Daily Task Report for 07 Dec on TIBE HRMS.`
                                  )
                                }
                                className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-lg font-bold hover:bg-blue-200 shrink-0"
                              >
                                Send SMS
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4 text-xs">
                      <div className="flex justify-between items-center">
                        <h2 className="text-sm font-bold text-slate-900">Daily & Weekly Task Report — {currentUser.name}</h2>
                        <button type="button" onClick={() => setTsForm((p) => ({ ...p, tasks: AI_SUGGESTIONS.timesheetDrafts[p.project] || 'Completed daily tasks.' }))} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-xl font-bold flex items-center gap-1">
                          <Wand2 className="w-3.5 h-3.5" /> AI Draft
                        </button>
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!tsForm.tasks.trim()) return;
                          setTimesheetEntries((p) => [{ id: `TS-${Date.now()}`, companyId: 'COMP-01', date: tsForm.date, empId: currentUser.empId, employee: currentUser.name, dept: currentUser.department, workMode: tsForm.workMode, project: tsForm.project, hours: Number(tsForm.hours) || 8, tasks: tsForm.tasks, status: 'Submitted' }, ...(Array.isArray(p) ? p : [])]);
                          setTsForm((p) => ({ ...p, tasks: '' }));
                          triggerToast('Saved Daily Task Log!');
                        }}
                        className="space-y-3"
                      >
                        <textarea rows={2} required placeholder="Tasks completed today..." value={tsForm.tasks} onChange={(e) => setTsForm({ ...tsForm, tasks: e.target.value })} className="w-full p-2.5 border rounded-xl" />
                        <button type="submit" className="px-4 py-2 bg-blue-700 text-white rounded-xl font-bold">Save Daily Task</button>
                      </form>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                      <h3 className="text-sm font-bold text-slate-900 mb-3">Team Daily Task Logs ({companyTimesheets.length})</h3>
                      <table className="w-full text-left text-xs">
                        <thead><tr className="bg-slate-100"><th className="p-2.5">Date</th><th className="p-2.5">Employee</th><th className="p-2.5">Dept</th><th className="p-2.5">Hours</th><th className="p-2.5">Tasks</th></tr></thead>
                        <tbody className="divide-y divide-slate-100">
                          {companyTimesheets.map((t) => (
                            <tr key={t.id}><td className="p-2.5 font-bold">{t.date}</td><td className="p-2.5 font-bold">{t.employee}</td><td className="p-2.5">{t.dept}</td><td className="p-2.5 text-emerald-700 font-bold">{t.hours}h</td><td className="p-2.5">{t.tasks}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 07. EXPENSES & LEAVES */}
                {subTab === 'ess' && (
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">Expense Claims (Client Meetings, Petrol, Food, Other) & Leaves</h3>
                      <div className="flex gap-2">
                        <button onClick={() => setActiveModal('generalExpense')} className="px-3 py-1.5 bg-amber-600 text-white rounded-xl text-xs font-bold">
                          + Submit Expense Claim
                        </button>
                        <button onClick={() => setActiveModal('applyLeave')} className="px-3 py-1.5 bg-blue-700 text-white rounded-xl text-xs font-bold">
                          + Apply Leave
                        </button>
                      </div>
                    </div>
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 border-b">
                          <th className="p-2.5">Category & Type</th>
                          <th className="p-2.5">Employee</th>
                          <th className="p-2.5">Details</th>
                          <th className="p-2.5">Amount</th>
                          <th className="p-2.5">Status</th>
                          {!isEmployeeMode && <th className="p-2.5">Action</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {companyRequests.map((r) => (
                          <tr key={r.id}>
                            <td className="p-2.5 font-bold">{r.expenseCategory || r.type}</td>
                            <td className="p-2.5 font-semibold">{r.employee} ({r.empId})</td>
                            <td className="p-2.5">{r.detail}</td>
                            <td className="p-2.5 font-extrabold">{r.amount}</td>
                            <td className="p-2.5"><span className={`px-2 py-0.5 rounded-full font-bold ${r.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{r.status}</span></td>
                            {!isEmployeeMode && (
                              <td className="p-2.5">
                                {r.status === 'Pending Approval' ? (
                                  <button onClick={() => { setHrRequests((p) => p.map((x) => (x.id === r.id ? { ...x, status: 'Approved' } : x))); triggerToast('Approved!'); }} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                                    Approve
                                  </button>
                                ) : (
                                  '✓ Approved'
                                )}
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* 08. LOANS & EMPLOYEE PAYSLIP */}
                {subTab === 'loans' && (
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">Employee Loans & Salary Advances</h3>
                      <div className="flex gap-2">
                        {isEmployeeMode && myEmployeeProfile && (
                          <button onClick={() => openPayslipCustomizer(myEmployeeProfile)} className="px-3.5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold">
                            View My Salary Slip
                          </button>
                        )}
                        <button onClick={() => setActiveModal('applyLoan')} className="px-3.5 py-2 bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5">
                          <Calculator className="w-3.5 h-3.5" /> {isEmployeeMode ? 'Apply Loan / Advance' : '+ Sanction Loan'}
                        </button>
                      </div>
                    </div>
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 border-b">
                          <th className="p-2.5">Loan ID & Employee</th>
                          <th className="p-2.5">Category</th>
                          <th className="p-2.5">Principal</th>
                          <th className="p-2.5">Monthly EMI</th>
                          <th className="p-2.5">Remaining</th>
                          <th className="p-2.5">Status</th>
                          {!isEmployeeMode && <th className="p-2.5">Action</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {companyLoans.map((ln) => (
                          <tr key={ln.id}>
                            <td className="p-2.5 font-bold">{ln.id} • {ln.employee}</td>
                            <td className="p-2.5">{ln.loanType}</td>
                            <td className="p-2.5 font-bold">₹{ln.principalAmount.toLocaleString('en-IN')}</td>
                            <td className="p-2.5 font-extrabold text-indigo-700">₹{ln.monthlyEmi.toLocaleString('en-IN')}/mo</td>
                            <td className="p-2.5 font-extrabold">₹{ln.remainingBalance.toLocaleString('en-IN')}</td>
                            <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">{ln.status}</span></td>
                            {!isEmployeeMode && (
                              <td className="p-2.5">
                                {ln.status === 'Pending Approval' ? (
                                  <button onClick={() => { setLoansList((p) => p.map((x) => (x.id === ln.id ? { ...x, status: 'Active' } : x))); triggerToast('Loan Approved!'); }} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                                    Approve
                                  </button>
                                ) : (
                                  '✓ Active'
                                )}
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            )}

            {/* ===================================================================== */}
            {/* SUITE 2: FULL INTERACTIVE CRM MODULE                                  */}
            {/* ===================================================================== */}
            {activeSuite === 'crm' && (
              <motion.div key={`crm-${subTab}-${selectedCompanyId}`} {...fadeUp} className="space-y-6">
                {subTab === 'pipeline' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-base font-extrabold text-slate-900">Visual Sales Pipeline — {currentCompany.shortName}</h2>
                        <p className="text-xs text-slate-500">Click any client name to open their 360° Timeline Drawer, or advance deals to Won</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select value={pipelineFilter} onChange={(e) => setPipelineFilter(e.target.value)} className="text-xs font-semibold bg-white border border-slate-300 rounded-xl px-3 py-2">
                          <option value="ALL">All Pipelines</option>
                          <option value="IT Services">IT Services</option>
                          <option value="Software Products">Software Products</option>
                        </select>
                        <button onClick={() => setActiveModal('newLead')} className="px-3.5 py-2 bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5">
                          <Plus className="w-3.5 h-3.5" /> Add Deal
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {['New', 'Qualified', 'Proposal', 'Negotiation'].map((stage) => {
                        const stageDeals = companyDeals.filter((d) => d.stage === stage && (pipelineFilter === 'ALL' || d.pipeline === pipelineFilter));
                        const stageSum = stageDeals.reduce((acc, d) => acc + Number(d.value || 0), 0);
                        return (
                          <div key={stage} className="bg-slate-200/70 p-3 rounded-2xl border border-slate-200 flex flex-col gap-3">
                            <div className="flex items-center justify-between px-1">
                              <span className="text-xs font-extrabold text-slate-800">{stage} ({stageDeals.length})</span>
                              <span className="text-[11px] font-bold text-blue-700">₹{(stageSum / 100000).toFixed(1)}L</span>
                            </div>

                            <div className="space-y-2.5">
                              {stageDeals.map((d) => (
                                <motion.div key={d.id} {...cardSpring} className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs hover:border-blue-400 space-y-2 text-xs">
                                  <div className="flex items-start justify-between gap-2">
                                    <button onClick={() => setSelectedDealDrawer(d)} className="text-left font-bold text-blue-800 hover:underline flex items-center gap-1">
                                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                                      <span>{d.company}</span>
                                    </button>
                                    <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded shrink-0">
                                      AI {d.winProb || '80%'}
                                    </span>
                                  </div>
                                  <div className="text-slate-600">{d.title}</div>
                                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                                    <span className="font-extrabold text-slate-900">₹{Number(d.value || 0).toLocaleString('en-IN')}</span>
                                    <button onClick={() => handleAdvanceDeal(d.id)} className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-700 hover:text-white font-bold flex items-center gap-1">
                                      <span>{d.stage === 'Negotiation' ? 'Mark Won ✓' : 'Next'}</span>
                                      {d.stage !== 'Negotiation' && <ArrowRight className="w-3 h-3" />}
                                    </button>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {subTab === 'estimates' && (
                  <div className="bg-white p-5 rounded-2xl border overflow-x-auto">
                    <h3 className="text-sm font-bold mb-3">Client Quotations & Proposals</h3>
                    <table className="w-full text-left text-xs">
                      <thead><tr className="bg-slate-100"><th className="p-2.5">Quote #</th><th className="p-2.5">Client</th><th className="p-2.5">Base + 18% GST</th><th className="p-2.5">Status</th><th className="p-2.5">Action</th></tr></thead>
                      <tbody>
                        {companyEstimates.map((est) => (
                          <tr key={est.id} className="border-t">
                            <td className="p-2.5 font-bold text-blue-700">{est.id}</td>
                            <td className="p-2.5 font-bold">{est.client}</td>
                            <td className="p-2.5">₹{Number(est.amount).toLocaleString('en-IN')} (+₹{Number(est.gst).toLocaleString('en-IN')})</td>
                            <td className="p-2.5">{est.status}</td>
                            <td className="p-2.5">
                              {est.status !== 'Converted to Deal' ? (
                                <button onClick={() => handleConvertEstimate(est.id)} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                                  Convert to Deal →
                                </button>
                              ) : '✓ Converted'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {subTab === 'projects' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {companyProjects.map((p) => (
                      <div key={p.id} className="bg-white p-5 rounded-2xl border space-y-3 text-xs">
                        <div className="flex justify-between font-bold text-sm"><span>{p.name} ({p.client})</span><span className="text-blue-700">{p.progress || 70}%</span></div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden"><div className="bg-blue-600 h-full" style={{ width: `${p.progress || 70}%` }} /></div>
                        <div className="flex justify-between items-center pt-1">
                          <span className="text-slate-500">Team: {p.team}</span>
                          <button onClick={() => handleCompleteProjectMilestone(p.id)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg font-bold">
                            Sign Off Milestone & GST Invoice
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {subTab === 'tickets' && (
                  <div className="bg-white p-5 rounded-2xl border text-xs space-y-3">
                    <h3 className="text-sm font-bold">Support Tickets & AMC Renewals</h3>
                    {companyTickets.map((t) => (
                      <div key={t.id} className="p-3 rounded-xl bg-slate-50 border flex justify-between items-center">
                        <span><b>{t.id}:</b> {t.client} — {t.subject}</span>
                        <button onClick={() => { setTickets((p) => p.map((x) => (x.id === t.id ? { ...x, status: 'Resolved' } : x))); triggerToast('Resolved!'); }} className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                          {t.status === 'Resolved' ? '✓ Resolved' : 'Resolve'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* ===================================================================== */}
            {/* SUITE 3: FULL INTERACTIVE ACCOUNTS & GST MODULE                       */}
            {/* ===================================================================== */}
            {activeSuite === 'accounts' && (
              <motion.div key={`acc-${subTab}-${selectedCompanyId}`} {...fadeUp} className="space-y-6">
                {subTab === 'invoices' && (
                  <div className="bg-white p-5 rounded-2xl border overflow-x-auto">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-sm font-bold">18% GST Tax Invoices & Client Payment SMS Reminders</h3>
                      <button onClick={() => setActiveModal('newInvoice')} className="px-3 py-1.5 bg-blue-700 text-white rounded-xl text-xs font-bold">
                        + Create 18% GST Invoice
                      </button>
                    </div>
                    <table className="w-full text-left text-xs">
                      <thead><tr className="bg-slate-100"><th className="p-2.5">Invoice</th><th className="p-2.5">Client</th><th className="p-2.5">Total</th><th className="p-2.5">Status</th><th className="p-2.5">Actions</th></tr></thead>
                      <tbody>
                        {companyInvoices.map((i) => (
                          <tr key={i.id} className="border-t">
                            <td className="p-2.5 font-bold text-blue-700">{i.id}</td>
                            <td className="p-2.5 font-bold">{i.client}</td>
                            <td className="p-2.5 font-extrabold">₹{Number(i.total).toLocaleString('en-IN')}</td>
                            <td className="p-2.5">
                              <span className={`px-2 py-0.5 rounded-full font-bold ${i.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'}`}>
                                {i.status}
                              </span>
                            </td>
                            <td className="p-2.5 flex flex-wrap gap-1.5">
                              <button onClick={() => setPreviewInvoiceModal(i)} className="px-2.5 py-1 border rounded-lg font-bold">View GST PDF</button>
                              {i.status !== 'Paid' && (
                                <>
                                  <button
                                    onClick={() =>
                                      sendAutomatedSmsAlert(
                                        'Client Payment SMS',
                                        i.client,
                                        `Dear ${i.client}, reminder for GST Invoice ${i.id} of ₹${Number(i.total).toLocaleString('en-IN')}.`
                                      )
                                    }
                                    className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg font-bold"
                                  >
                                    Send Payment SMS
                                  </button>
                                  <button
                                    onClick={() => {
                                      setInvoices((p) => p.map((x) => (x.id === i.id ? { ...x, status: 'Paid' } : x)));
                                      triggerToast('Marked Paid!');
                                    }}
                                    className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-bold"
                                  >
                                    Mark Paid
                                  </button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {subTab === 'compliance' && (
                  <div className="bg-white p-5 rounded-2xl border text-xs space-y-2">
                    <h3 className="text-sm font-bold mb-2">Statutory Compliance Filings</h3>
                    {complianceList.map((c) => (
                      <div key={c.code} className="p-3 rounded-xl bg-slate-50 border flex justify-between items-center">
                        <span><b>{c.code}:</b> {c.name} (Due: {c.dueDate})</span>
                        <button onClick={() => { setComplianceList((p) => p.map((x) => (x.code === c.code ? { ...x, status: 'Compliant' } : x))); triggerToast(`${c.code} filed!`); }} className="px-2.5 py-1 bg-blue-700 text-white rounded-lg font-bold">
                          {c.status === 'Compliant' ? '✓ Compliant' : 'File Challan'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {subTab === 'expenses' && (
                  <div className="bg-white p-5 rounded-2xl border text-xs space-y-2">
                    <h3 className="text-sm font-bold mb-2">Expenses & Loan Payout Queue</h3>
                    {companyExpenses.map((ex) => (
                      <div key={ex.id} className="p-3 rounded-xl bg-slate-50 border flex justify-between items-center">
                        <span><b>{ex.category}:</b> {ex.desc} — <b>₹{Number(ex.amount).toLocaleString('en-IN')}</b></span>
                        {ex.status !== 'Paid' ? (
                          <button onClick={() => { setExpenses((p) => p.map((x) => (x.id === ex.id ? { ...x, status: 'Paid' } : x))); triggerToast('Disbursed!'); }} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                            Disburse
                          </button>
                        ) : (
                          <span className="text-emerald-700 font-bold">✓ Paid</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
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
        {wishComposer && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <form onSubmit={handleSendAiWish} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-2xl text-xs">
              <div className="flex justify-between items-center border-b pb-2">
                <h3 className="font-bold text-sm text-pink-700">AI {wishComposer.event.type} Wish — {wishComposer.event.name}</h3>
                <button type="button" onClick={() => setWishComposer(null)}><X className="w-4 h-4" /></button>
              </div>
              <textarea rows={4} value={wishComposer.message} onChange={(e) => setWishComposer({ ...wishComposer, message: e.target.value })} className="w-full p-2.5 border rounded-xl leading-relaxed" />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setWishComposer(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-pink-600 text-white rounded-xl font-bold flex items-center gap-1">
                  <Send className="w-3.5 h-3.5" /> Send Wish & SMS
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== 360° CLIENT DRAWER ==================== */}
      <AnimatePresence>
        {selectedDealDrawer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedDealDrawer(null)} className="fixed inset-0 bg-slate-900/50 z-40" />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl z-50 flex flex-col p-5 space-y-4 text-xs">
              <div className="flex justify-between items-center border-b pb-3">
                <h2 className="text-base font-extrabold">{selectedDealDrawer.company}</h2>
                <button onClick={() => setSelectedDealDrawer(null)}><X className="w-4 h-4" /></button>
              </div>
              <div><b>Deal:</b> {selectedDealDrawer.title} • <b>Value:</b> ₹{Number(selectedDealDrawer.value).toLocaleString('en-IN')}</div>
              <button
                onClick={() => sendAutomatedSmsAlert('Client CRM Follow-Up SMS', selectedDealDrawer.company, `Follow-up from ${currentCompany.name} regarding ${selectedDealDrawer.title}.`)}
                className="py-2 bg-blue-700 text-white rounded-xl font-bold"
              >
                Send Automated Follow-Up SMS
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ==================== 360° EMPLOYEE PROFILE & STATIONERY MODAL ==================== */}
      <AnimatePresence>
        {inspectEmployeeProfile && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <div className="bg-slate-50 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-xs font-extrabold uppercase text-blue-700">360° Employee Profile & Stationery Inspector</span>
                <button onClick={() => setInspectEmployeeProfile(null)} className="p-1.5 rounded-lg bg-white border hover:bg-slate-100"><X className="w-4 h-4" /></button>
              </div>
              {renderFullEmployeeProfile(inspectEmployeeProfile)}
            </div>
          </motion.div>
        )}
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
        {activeModal === 'newOnboard' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const newEmp = {
                  companyId: 'COMP-01',
                  id: `EMP-${101 + employees.length}`,
                  loginPin: '1111',
                  name: newOnboard.name.trim() || 'New Joiner',
                  role: newOnboard.role,
                  jobTitle: newOnboard.role,
                  dept: newOnboard.dept,
                  team: newOnboard.team,
                  employmentType: newOnboard.employmentType,
                  monthlySalary: Number(newOnboard.monthlySalary) || 25000,
                  statutoryFlags: newOnboard.statutoryFlags,
                  dob: newOnboard.dob,
                  marriageAnniversary: newOnboard.marriageAnniversary,
                  joiningDate: newOnboard.joiningDate,
                  phone: newOnboard.phone,
                  address: newOnboard.address,
                };
                setEmployees((prev) => [newEmp, ...(Array.isArray(prev) ? prev : [])]);
                setActiveModal(null);
                triggerToast(`Created profile for ${newEmp.name} (${newEmp.id})!`);
              }}
              className="bg-white rounded-2xl max-w-lg w-full p-5 space-y-3 shadow-2xl text-xs"
            >
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Create Employee Profile</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <div className="grid grid-cols-2 gap-2">
                <input required type="text" placeholder="Full Name" value={newOnboard.name} onChange={(e) => setNewOnboard({ ...newOnboard, name: e.target.value })} className="p-2 border rounded-xl" />
                <input required type="text" placeholder="Designation" value={newOnboard.role} onChange={(e) => setNewOnboard({ ...newOnboard, role: e.target.value })} className="p-2 border rounded-xl" />
              </div>
              <div className="flex flex-wrap gap-2 p-2.5 bg-slate-50 rounded-xl border">
                {['epf', 'esi', 'pt', 'tds'].map((k) => (
                  <label key={k} className="font-bold uppercase flex items-center gap-1">
                    <input type="checkbox" checked={newOnboard.statutoryFlags[k]} onChange={(e) => setNewOnboard((p) => ({ ...p, statutoryFlags: { ...p.statutoryFlags, [k]: e.target.checked } }))} />
                    {k}
                  </label>
                ))}
                <button type="button" onClick={() => setNewOnboard((p) => ({ ...p, statutoryFlags: { epf: false, esi: false, pt: false, tds: false } }))} className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold">
                  None (Exempt)
                </button>
              </div>
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Save</button></div>
            </form>
          </motion.div>
        )}

        {activeModal === 'generalExpense' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const amt = Number(generalExpenseForm.amount) || 250;
                setHrRequests((prev) => [{ id: Date.now(), companyId: 'COMP-01', expenseCategory: generalExpenseForm.category, type: `${generalExpenseForm.category} Claim`, empId: currentUser.empId, employee: currentUser.name, detail: generalExpenseForm.detail, amount: `₹${amt}`, foodOverLimit: generalExpenseForm.category === 'Food' && amt > 500, status: 'Pending Approval' }, ...prev]);
                setActiveModal(null);
                triggerToast('Expense submitted!');
              }}
              className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs"
            >
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Submit Expense Claim</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <select value={generalExpenseForm.category} onChange={(e) => setGeneralExpenseForm({ ...generalExpenseForm, category: e.target.value })} className="w-full p-2 border rounded-xl">
                <option value="Client Meetings">Client Meetings</option>
                <option value="Petrol">Petrol / Fuel</option>
                <option value="Food">Food (₹500 Limit)</option>
                <option value="Other">Other</option>
              </select>
              <input required type="text" value={generalExpenseForm.detail} onChange={(e) => setGeneralExpenseForm({ ...generalExpenseForm, detail: e.target.value })} className="w-full p-2 border rounded-xl" />
              <input required type="number" value={generalExpenseForm.amount} onChange={(e) => setGeneralExpenseForm({ ...generalExpenseForm, amount: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-amber-600 text-white rounded-xl font-bold">Submit</button></div>
            </form>
          </motion.div>
        )}

        {activeModal === 'applyLoan' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <form onSubmit={handleApplyLoan} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs">
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Apply / Sanction Loan</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <select value={loanForm.loanType} onChange={(e) => setLoanForm({ ...loanForm, loanType: e.target.value })} className="w-full p-2 border rounded-xl">
                {LOAN_POLICIES.map((pol) => <option key={pol.type} value={pol.type}>{pol.type}</option>)}
              </select>
              <input type="number" value={loanForm.principalAmount} onChange={(e) => setLoanForm({ ...loanForm, principalAmount: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
              <div className="p-2.5 bg-indigo-50 rounded-xl font-bold text-indigo-900">Monthly EMI: ₹{loanPreviewCalc.monthlyEmi.toLocaleString('en-IN')}/mo</div>
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Submit</button></div>
            </form>
          </motion.div>
        )}

        {activeModal === 'applyLeave' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setHrRequests((prev) => [{ id: Date.now(), companyId: 'COMP-01', expenseCategory: 'Leave', type: leaveForm.type, empId: currentUser.empId, employee: currentUser.name, detail: leaveForm.reason, amount: '1 Day', foodOverLimit: false, status: 'Pending Approval' }, ...prev]);
                setActiveModal(null);
                triggerToast('Leave submitted!');
              }}
              className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs"
            >
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Apply Leave</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <select value={leaveForm.type} onChange={(e) => setLeaveForm({ ...leaveForm, type: e.target.value })} className="w-full p-2 border rounded-xl">
                <option value="Sick Leave">Sick Leave</option>
                <option value="Casual Leave">Casual Leave</option>
                <option value="Earned Leave">Earned Leave</option>
                <option value="Comp-Off Leave">Comp-Off Leave</option>
                <option value="Event Leave">Event Leave</option>
                <option value="Loss of Pay">Loss of Pay (LOP)</option>
              </select>
              <input type="text" value={leaveForm.reason} onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })} className="w-full p-2 border rounded-xl" />
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Submit</button></div>
            </form>
          </motion.div>
        )}

        {activeModal === 'newInvoice' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const base = Number(newInvoiceForm.base) || 100000;
                const gst = Math.round(base * 0.18);
                setInvoices((p) => [{ id: `INV-2026-${107 + p.length}`, companyId: 'COMP-01', client: newInvoiceForm.client, project: newInvoiceForm.project, base, gst, total: base + gst, status: 'Sent' }, ...p]);
                setActiveModal(null);
                triggerToast('Created 18% GST Invoice!');
              }}
              className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs"
            >
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Create 18% GST Invoice</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <input required type="text" value={newInvoiceForm.client} onChange={(e) => setNewInvoiceForm({ ...newInvoiceForm, client: e.target.value })} className="w-full p-2 border rounded-xl" />
              <input required type="text" value={newInvoiceForm.project} onChange={(e) => setNewInvoiceForm({ ...newInvoiceForm, project: e.target.value })} className="w-full p-2 border rounded-xl" />
              <input required type="number" value={newInvoiceForm.base} onChange={(e) => setNewInvoiceForm({ ...newInvoiceForm, base: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Generate</button></div>
            </form>
          </motion.div>
        )}

        {activeModal === 'newLead' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDeals((p) => [{ id: Date.now(), companyId: 'COMP-01', company: newLeadForm.company || 'Nagpur Client', title: newLeadForm.title || 'ERP Suite', pipeline: 'IT Services', stage: 'New', owner: currentUser.name, winProb: '82%', value: Number(newLeadForm.value) || 500000 }, ...p]);
                setActiveModal(null);
                triggerToast('Deal added!');
              }}
              className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs"
            >
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Add CRM Deal</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <input required type="text" placeholder="Client Company" value={newLeadForm.company} onChange={(e) => setNewLeadForm({ ...newLeadForm, company: e.target.value })} className="w-full p-2 border rounded-xl" />
              <input required type="text" placeholder="Project Title" value={newLeadForm.title} onChange={(e) => setNewLeadForm({ ...newLeadForm, title: e.target.value })} className="w-full p-2 border rounded-xl" />
              <input type="number" value={newLeadForm.value} onChange={(e) => setNewLeadForm({ ...newLeadForm, value: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Save</button></div>
            </form>
          </motion.div>
        )}

        {previewInvoiceModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-3 text-xs">
              <div id="printable-invoice" className="space-y-3">
                <div className="font-extrabold text-base text-blue-900">{currentCompany.name} — GST TAX INVOICE ({previewInvoiceModal.id})</div>
                <div><b>Billed To:</b> {previewInvoiceModal.client}</div>
                <div className="p-3 bg-blue-900 text-white rounded-xl font-extrabold flex justify-between">
                  <span>GRAND TOTAL (INCL. 18% GST)</span><span>₹{Number(previewInvoiceModal.total).toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div className="flex justify-end gap-2"><button onClick={() => setPreviewInvoiceModal(null)} className="px-3 py-1.5 border rounded-xl">Close</button><button onClick={() => window.print()} className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Print GST PDF</button></div>
            </div>
          </motion.div>
        )}

        {loginModalOpen && (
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
        )}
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

export default function App() {
  return (
    <PortalErrorBoundary>
      <TibePortalContent />
    </PortalErrorBoundary>
  );
}