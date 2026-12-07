import { useState, useMemo } from 'react';
import {
  Send,
} from 'lucide-react';
import { HRM_ADMIN_TABS, HRM_EMPLOYEE_TABS, CRM_TABS, ACCOUNTS_TABS } from '../constants/tabs';
import { computeCelebrations } from '../utils/celebrations';
import { useSafePersistentState } from '../hooks/usePersistentState';
import { GROUP_COMPANIES, TEST_ACCOUNTS, LOAN_POLICIES, AI_SUGGESTIONS, INITIAL_DATA } from '../data/mockData';
import { PortalContext } from './PortalContext';

export function PortalProvider({ children }) {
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


  const value = {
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
    deptFilter,
    setDeptFilter,
    empSearchQuery,
    setEmpSearchQuery,
    aiPromptMode,
    setAiPromptMode,
    currentUser,
    isEmployeeMode,
    currentCompany,
    currentSuiteTabs,
    employees,
    setEmployees,
    loansList,
    setLoansList,
    clientSites,
    clientVisitLogs,
    setClientVisitLogs,
    activeVisitsMap,
    setActiveVisitsMap,
    attendanceLogs,
    setAttendanceLogs,
    timesheetEntries,
    setTimesheetEntries,
    weeklySubmissions,
    setWeeklySubmissions,
    hrRequests,
    setHrRequests,
    punchedInMap,
    setPunchedInMap,
    alertNotifications,
    setAlertNotifications,
    wishedIds,
    setWishedIds,
    wishComposer,
    setWishComposer,
    deals,
    setDeals,
    estimates,
    setEstimates,
    projects,
    setProjects,
    tickets,
    setTickets,
    amcRenewals,
    complianceList,
    setComplianceList,
    invoices,
    setInvoices,
    expenses,
    setExpenses,
    pipelineFilter,
    setPipelineFilter,
    selectedDealDrawer,
    setSelectedDealDrawer,
    previewInvoiceModal,
    setPreviewInvoiceModal,
    inspectEmployeeProfile,
    setInspectEmployeeProfile,
    profileSectionTab,
    setProfileSectionTab,
    customPayslipEmpId,
    setCustomPayslipEmpId,
    customTaxFlags,
    setCustomTaxFlags,
    customPayMonth,
    setCustomPayMonth,
    customPaidDays,
    setCustomPaidDays,
    safeClientSites,
    selectedSiteId,
    setSelectedSiteId,
    visitPurpose,
    setVisitPurpose,
    travelMode,
    setTravelMode,
    travelKm,
    setTravelKm,
    travelAmount,
    setTravelAmount,
    foodAmount,
    setFoodAmount,
    generalExpenseForm,
    setGeneralExpenseForm,
    loanForm,
    setLoanForm,
    newOnboard,
    setNewOnboard,
    todayWorkMode,
    setTodayWorkMode,
    payrollSteps,
    setPayrollSteps,
    payrollRun,
    setPayrollRun,
    activeModal,
    setActiveModal,
    toastMsg,
    setToastMsg,
    tsForm,
    setTsForm,
    leaveForm,
    setLeaveForm,
    newInvoiceForm,
    setNewInvoiceForm,
    newLeadForm,
    setNewLeadForm,
    selectedSite,
    activeUserVisit,
    isCurrentUserPunchedIn,
    isFoodOver500,
    triggerToast,
    sendAutomatedSmsAlert,
    filterByCompany,
    companyEmployees,
    celebrationsList,
    urgentCelebrations,
    filteredRosterEmployees,
    deptCounts,
    companyLoans,
    companyAttendance,
    companyTimesheets,
    companyWeeklyReports,
    companyRequests,
    companyDeals,
    companyEstimates,
    companyProjects,
    companyTickets,
    companyInvoices,
    companyExpenses,
    lateEmployeesList,
    pendingTaskEmployeesList,
    myEmployeeProfile,
    customPayslipEmp,
    presentTodayMetrics,
    weeklyStats,
    financialStats,
    modulePendingDashboard,
    openAiWishModal,
    handleSendAiWish,
    openPayslipCustomizer,
    handleSelectPayslipEmployee,
    handleSaveEmployeeStatutoryFlags,
    toggleInlineEmployeeFlag,
    setInlineEmployeeAllOrNone,
    handleAdvanceDeal,
    handleConvertEstimate,
    handleCompleteProjectMilestone,
    loanPreviewCalc,
    handleApplyLoan,
  };

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}
