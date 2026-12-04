import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  UserPlus,
  Search,
  ShieldCheck,
  Clock,
  CheckCircle2,
  MapPin,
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
  Navigation,
  Cake,
  CheckSquare,
  Square,
  CreditCard,
  Eye,
  Menu,
  FileCheck2,
  Laptop,
  ChevronRight,
  SlidersHorizontal,
  ClipboardList,
  Home,
  Building2,
} from 'lucide-react';
import { ROLE_CONFIG, INITIAL_DATA } from './data/mockData';

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.2, ease: 'easeOut' },
};

// Admin / HR Navigation Modules
const ADMIN_HRMS_MODULES = [
  {
    id: 'onboarding',
    step: '01',
    shortLabel: 'Onboarding & Directory',
    sub: 'New Joiners, KYC & Staff',
    icon: UserPlus,
    accent: 'text-sky-600 bg-sky-50',
  },
  {
    id: 'attendance',
    step: '02',
    shortLabel: 'Attendance & Geo-Fence',
    sub: 'Daily Logs & 100m Zones',
    icon: Navigation,
    accent: 'text-blue-600 bg-blue-50',
  },
  {
    id: 'timesheet',
    step: '03',
    shortLabel: 'Timesheets & Weekly Reports',
    sub: 'Hours, WFO/WFH & Tasks',
    icon: ClipboardList,
    accent: 'text-emerald-600 bg-emerald-50',
  },
  {
    id: 'ess',
    step: '04',
    shortLabel: 'Leaves & Expense Claims',
    sub: 'Approvals & Client Visits',
    icon: CalendarPlus,
    accent: 'text-amber-600 bg-amber-50',
  },
  {
    id: 'payroll',
    step: '05',
    shortLabel: 'Payroll, ID Studio & Exits',
    sub: '6-Step Run, Payslips & Assets',
    icon: Wallet,
    accent: 'text-purple-600 bg-purple-50',
  },
];

// Restricted Employee Self-Service (ESS) Navigation Modules
const EMPLOYEE_ESS_MODULES = [
  {
    id: 'attendance',
    step: '01',
    shortLabel: 'My Attendance & Clock-In',
    sub: 'WFO / WFH Daily Log',
    icon: Clock,
    accent: 'text-blue-600 bg-blue-50',
  },
  {
    id: 'timesheet',
    step: '02',
    shortLabel: 'Daily Timesheet & Weekly Report',
    sub: 'Log Hours & Daily Tasks',
    icon: ClipboardList,
    accent: 'text-emerald-600 bg-emerald-50',
  },
  {
    id: 'ess',
    step: '03',
    shortLabel: 'My Leaves, Visits & Claims',
    sub: 'Apply CL/PL & Expenses',
    icon: CalendarPlus,
    accent: 'text-amber-600 bg-amber-50',
  },
  {
    id: 'payroll',
    step: '04',
    shortLabel: 'My Payslips, Letters & ID',
    sub: 'Salary PDF & Digital ID',
    icon: CreditCard,
    accent: 'text-purple-600 bg-purple-50',
  },
];

export default function App() {
  // Navigation & RBAC Role State
  const [role, setRole] = useState('admin');
  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard' | 'hrms'
  const [hrmsTab, setHrmsTab] = useState('onboarding');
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

  // Current Role Info
  const currentUser = ROLE_CONFIG[role] || ROLE_CONFIG.admin;
  const isEmployeeMode = !currentUser.isAdminOrHr;
  const activeNavModules = isEmployeeMode ? EMPLOYEE_ESS_MODULES : ADMIN_HRMS_MODULES;

  // Core Operational States
  const [punchedIn, setPunchedIn] = useState(true);
  const [todayWorkMode, setTodayWorkMode] = useState('Work From Office (WFO)');
  const [onClientVisit, setOnClientVisit] = useState(false);
  const [clBalance, setClBalance] = useState(8);
  const [plBalance, setPlBalance] = useState(12);
  const [payrollRun, setPayrollRun] = useState(false);
  const [activeInsightIdx, setActiveInsightIdx] = useState(0);

  // HRMS Data Collections
  const [syncLogs, setSyncLogs] = useState(INITIAL_DATA.syncLogs || []);
  const [attendanceSnap, setAttendanceSnap] = useState(INITIAL_DATA.attendanceSnapshot);
  const [attendanceLogs, setAttendanceLogs] = useState(INITIAL_DATA.attendanceLogs || []);
  const [timesheetEntries, setTimesheetEntries] = useState(INITIAL_DATA.timesheetEntries || []);
  const [onboardingList, setOnboardingList] = useState(INITIAL_DATA.onboardingCandidates || []);
  const [geoPolicies, setGeoPolicies] = useState(INITIAL_DATA.geoFencePolicies || []);
  const [regRequests, setRegRequests] = useState(INITIAL_DATA.regularizationRequests || []);
  const [clientVisits, setClientVisits] = useState(INITIAL_DATA.clientVisits || []);
  const [hrRequests, setHrRequests] = useState(INITIAL_DATA.hrRequests || []);
  const [payrollSteps, setPayrollSteps] = useState(INITIAL_DATA.payrollWizardSteps || []);
  const [payslips] = useState(INITIAL_DATA.payslips || []);
  const [employees, setEmployees] = useState(INITIAL_DATA.employees || []);
  const [hrLetters] = useState(INITIAL_DATA.hrLetters || []);
  const [exitChecklists, setExitChecklists] = useState(INITIAL_DATA.exitChecklists || []);
  const [complianceList, setComplianceList] = useState(INITIAL_DATA.complianceStatus || []);
  const [selectedIdEmp, setSelectedIdEmp] = useState((INITIAL_DATA.employees || [])[0]);

  // Daily Timesheet Quick-Entry Form
  const [tsForm, setTsForm] = useState({
    date: '04 Dec 2026',
    workMode: 'Work From Office (WFO)',
    project: 'HRMS & Payroll Portal',
    hours: '8.5',
    tasks: '',
  });

  // Field Client Visit Form
  const [visitClient, setVisitClient] = useState('Novatech Solutions');
  const [visitProject, setVisitProject] = useState('Enterprise ERP & Web Portal');
  const [visitPurpose, setVisitPurpose] = useState('Client UI Walkthrough & Requirement Sign-Off');
  const [visitSummary, setVisitSummary] = useState('Reviewed dashboard & timesheet workflows; client signed off.');
  const [visitExpense, setVisitExpense] = useState(650);

  // Modals & Drawers
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [previewPayslip, setPreviewPayslip] = useState(null);
  const [previewLetter, setPreviewLetter] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // Modal Form States
  const [newOnboard, setNewOnboard] = useState({
    name: '',
    role: '',
    dept: 'Engineering',
    manager: 'Vikram Deshmukh',
    joiningDate: '12 Dec 2026',
    workMode: 'Office Wi-Fi (Hybrid)',
    assets: 'Dell Latitude 5440, Corporate Email & GitHub',
  });
  const [newGeo, setNewGeo] = useState({
    locationName: 'TIBE Allianz — Mumbai Client Hub',
    city: 'BKC, Mumbai',
    radiusMeters: 150,
    wfhWeeklyLimit: 2,
    selfieRequired: true,
  });
  const [leaveForm, setLeaveForm] = useState({ type: 'CL', days: 1, reason: 'Personal family work' });
  const [claimForm, setClaimForm] = useState({ category: 'TADA-01', desc: 'Client Visit Cab - Andheri', amt: 850 });

  const insightsList = INITIAL_DATA.aiInsights || [];
  const currentInsight = insightsList[activeInsightIdx % Math.max(1, insightsList.length)];

  // Ctrl+K Search Shortcut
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

  // Switch Role Properly (Enforces Employee-Only View when 'employee' is selected)
  const handleRoleSwitch = (newRole) => {
    setRole(newRole);
    setSelectedEmployee(null);
    setActiveModal(null);
    const targetConfig = ROLE_CONFIG[newRole] || ROLE_CONFIG.admin;
    if (!targetConfig.isAdminOrHr) {
      setActiveView('dashboard');
      setHrmsTab('attendance');
      setSelectedIdEmp(employees.find((e) => e.id === targetConfig.empId) || employees[0]);
      triggerToast(`Switched to Employee Self-Service View (${targetConfig.name})`);
    } else {
      setActiveView('dashboard');
      setHrmsTab('onboarding');
      triggerToast(`Switched to ${targetConfig.title} Workspace`);
    }
  };

  const openModule = (tabId) => {
    setActiveView('hrms');
    setHrmsTab(tabId);
    setMobileMenuOpen(false);
  };

  // Filtered Data for Employee Mode vs Admin/HR Mode
  const visibleAttendanceLogs = useMemo(() => {
    if (!isEmployeeMode) return attendanceLogs;
    return attendanceLogs.filter((a) => a.empId === currentUser.empId);
  }, [attendanceLogs, isEmployeeMode, currentUser.empId]);

  const visibleTimesheets = useMemo(() => {
    if (!isEmployeeMode) return timesheetEntries;
    return timesheetEntries.filter((t) => t.empId === currentUser.empId);
  }, [timesheetEntries, isEmployeeMode, currentUser.empId]);

  const visibleRequests = useMemo(() => {
    if (!isEmployeeMode) return hrRequests;
    return hrRequests.filter((r) => r.empId === currentUser.empId || r.employee === currentUser.name);
  }, [hrRequests, isEmployeeMode, currentUser]);

  const visiblePayslips = useMemo(() => {
    if (!isEmployeeMode) return payslips;
    return payslips.filter((p) => p.empId === currentUser.empId);
  }, [payslips, isEmployeeMode, currentUser.empId]);

  // Weekly Report Summary Calculation
  const weeklySummary = useMemo(() => {
    const targetLogs = isEmployeeMode
      ? timesheetEntries.filter((t) => t.empId === currentUser.empId)
      : timesheetEntries;
    const totalHours = targetLogs.reduce((sum, item) => sum + Number(item.hours || 0), 0);
    const wfoCount = targetLogs.filter((t) => t.workMode.includes('WFO')).length;
    const wfhCount = targetLogs.filter((t) => t.workMode.includes('WFH')).length;
    return {
      totalHours: totalHours.toFixed(1),
      entriesCount: targetLogs.length,
      wfoCount,
      wfhCount,
    };
  }, [timesheetEntries, isEmployeeMode, currentUser.empId]);

  // Instant Search
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const modMatches = activeNavModules
      .filter((m) => m.shortLabel.toLowerCase().includes(q) || m.sub.toLowerCase().includes(q))
      .map((m) => ({
        label: `${m.step}: ${m.shortLabel}`,
        sub: m.sub,
        action: () => {
          openModule(m.id);
          setSearchQuery('');
        },
      }));

    if (isEmployeeMode) return modMatches;

    const empMatches = employees
      .filter((e) => e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q) || e.id.toLowerCase().includes(q))
      .map((e) => ({
        label: `${e.name} (${e.id})`,
        sub: `${e.role} • ${e.dept}`,
        action: () => {
          setSelectedEmployee(e);
          setSearchQuery('');
        },
      }));
    return [...empMatches, ...modMatches].slice(0, 6);
  }, [searchQuery, activeNavModules, isEmployeeMode, employees]);

  // Clock-In / Clock-Out Toggle Handler
  const handleToggleClock = () => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (!punchedIn) {
      setPunchedIn(true);
      setAttendanceLogs((prev) => [
        {
          id: `ATT-${Date.now()}`,
          date: '04 Dec 2026 (Just Now)',
          empId: currentUser.empId,
          employee: currentUser.name,
          workMode: todayWorkMode,
          clockIn: nowStr,
          clockOut: 'Active Shift',
          hours: '0h 05m',
          status: todayWorkMode.includes('WFH') ? 'WFH Active' : 'Present',
        },
        ...prev,
      ]);
      triggerToast(`Clocked In (${todayWorkMode}) at ${nowStr}`);
    } else {
      setPunchedIn(false);
      setAttendanceLogs((prev) =>
        prev.map((log, idx) =>
          idx === 0 && log.empId === currentUser.empId
            ? { ...log, clockOut: nowStr, hours: '8h 45m', status: 'Completed' }
            : log
        )
      );
      triggerToast(`Clocked Out at ${nowStr} • Attendance saved!`);
    }
  };

  // Daily Timesheet Submission Handler
  const handleAddTimesheet = (e) => {
    e.preventDefault();
    if (!tsForm.tasks.trim()) {
      triggerToast('Please enter the daily tasks you worked on.');
      return;
    }
    const hrs = Number(tsForm.hours) || 8;
    const newEntry = {
      id: `TS-${Date.now()}`,
      date: tsForm.date,
      empId: currentUser.empId,
      employee: currentUser.name,
      workMode: tsForm.workMode,
      project: tsForm.project,
      hours: hrs,
      tasks: tsForm.tasks.trim(),
      status: 'Submitted',
    };
    setTimesheetEntries((prev) => [newEntry, ...prev]);
    setTsForm((prev) => ({ ...prev, tasks: '' }));
    pushLog(
      'Timesheet → Weekly Report',
      'bg-blue-100 text-blue-800',
      `${currentUser.name} logged ${hrs} hrs (${tsForm.workMode}) on ${tsForm.project}.`
    );
    triggerToast(`Logged ${hrs} hrs to Daily Timesheet & Weekly Report!`);
  };

  // Onboarding Handlers
  const handleCreateOnboarding = (e) => {
    e.preventDefault();
    const newCandidate = {
      id: `ONB-0${onboardingList.length + 1}`,
      name: newOnboard.name.trim() || 'Riya Kulkarni',
      role: newOnboard.role.trim() || 'React Frontend Developer',
      dept: newOnboard.dept,
      manager: newOnboard.manager,
      joiningDate: newOnboard.joiningDate,
      workMode: newOnboard.workMode,
      assets: newOnboard.assets,
      steps: { kyc: true, nda: false, laptop: false, induction: false },
    };
    setOnboardingList((prev) => [newCandidate, ...prev]);
    setNewOnboard({
      name: '',
      role: '',
      dept: 'Engineering',
      manager: 'Vikram Deshmukh',
      joiningDate: '12 Dec 2026',
      workMode: 'Office Wi-Fi (Hybrid)',
      assets: 'Dell Latitude 5440, Corporate Email & GitHub',
    });
    setActiveModal(null);
    pushLog('HR Onboarding', 'bg-sky-100 text-sky-800', `Started onboarding checklist for ${newCandidate.name} (${newCandidate.role}).`);
    triggerToast(`Added ${newCandidate.name} to Onboarding tracker!`);
  };

  const toggleOnboardStep = (onbId, stepKey) => {
    setOnboardingList((prev) =>
      prev.map((item) => {
        if (item.id !== onbId) return item;
        const updatedSteps = { ...item.steps, [stepKey]: !item.steps[stepKey] };
        const allDone = Object.values(updatedSteps).every(Boolean);
        if (allDone && !employees.some((e) => e.name === item.name)) {
          const newEmp = {
            name: item.name,
            id: `EMP-${108 + employees.length}`,
            role: item.role,
            dept: item.dept,
            manager: item.manager,
            workMode: item.workMode,
            monthlySalary: 55000,
            bloodGroup: 'B+',
            emergencyContact: '+91 98200 11223',
            kyc: 'Verified (PAN, Aadhaar, NDA)',
            assets: item.assets,
          };
          setEmployees((ePrev) => [newEmp, ...ePrev]);
          pushLog('Onboarding Complete', 'bg-emerald-100 text-emerald-800', `${item.name} completed all 4 onboarding steps & joined Directory (${newEmp.id}).`);
          triggerToast(`${item.name} is now active in Employee Directory & ID Studio!`);
        }
        return { ...item, steps: updatedSteps };
      })
    );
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
    };
    setGeoPolicies((prev) => [policy, ...prev]);
    setActiveModal(null);
    triggerToast('Geo-Fence attendance zone saved!');
  };

  const handleApproveRegularization = (regId) => {
    setRegRequests((prev) => prev.map((r) => (r.id === regId ? { ...r, status: 'Approved' } : r)));
    setAttendanceSnap((prev) => ({
      ...prev,
      lateArrival: Math.max(0, prev.lateArrival - 1),
      presentWfo: prev.presentWfo + 1,
    }));
    triggerToast('Attendance regularization approved!');
  };

  const handleClientVisitAction = () => {
    if (!onClientVisit) {
      setOnClientVisit(true);
      triggerToast(`Checked in at ${visitClient}!`);
    } else {
      setOnClientVisit(false);
      const amt = Number(visitExpense) || 0;
      setClientVisits((prev) => [
        {
          id: Date.now(),
          date: '04 Dec 2026 (Just Now)',
          empId: currentUser.empId,
          employee: currentUser.name,
          client: visitClient,
          project: visitProject,
          summary: visitSummary || visitPurpose,
          synced: amt > 0 ? `Work Report + ₹${amt} Claim` : 'Daily Work Report Updated',
        },
        ...prev,
      ]);
      if (amt > 0) {
        setHrRequests((prev) => [
          {
            id: Date.now() + 1,
            type: 'Travel Claim (TADA-01)',
            empId: currentUser.empId,
            employee: currentUser.name,
            detail: `Client Visit Travel — ${visitClient}`,
            amount: `₹${amt.toLocaleString('en-IN')}`,
            status: 'Pending Approval',
          },
          ...prev,
        ]);
      }
      triggerToast('Client visit logged & synced!');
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
        empId: currentUser.empId,
        employee: currentUser.name,
        detail: `${days} Day(s) — ${leaveForm.reason}`,
        amount: `${days} Day(s)`,
        status: isEmployeeMode ? 'Pending Approval' : 'Approved',
      },
      ...prev,
    ]);
    setActiveModal(null);
    triggerToast(isEmployeeMode ? 'Leave request sent to HR Manager!' : 'Leave approved & balance updated!');
  };

  const handleSubmitClaim = (e) => {
    e.preventDefault();
    const amt = Number(claimForm.amt) || 500;
    setHrRequests((prev) => [
      {
        id: Date.now(),
        type: `Expense Claim (${claimForm.category})`,
        empId: currentUser.empId,
        employee: currentUser.name,
        detail: `${claimForm.desc} (Receipt Attached)`,
        amount: `₹${amt.toLocaleString('en-IN')}`,
        status: 'Pending Approval',
      },
      ...prev,
    ]);
    setActiveModal(null);
    triggerToast('Expense claim submitted for approval!');
  };

  const togglePayrollStep = (stepNum) => {
    setPayrollSteps((prev) => prev.map((s) => (s.step === stepNum ? { ...s, completed: !s.completed } : s)));
  };

  const handleRunPayroll = () => {
    const done = payrollSteps.filter((s) => s.completed).length;
    if (done < 6) {
      triggerToast('Please verify all 6 Payroll checklist steps first.');
      return;
    }
    setPayrollRun(true);
    triggerToast('December 2026 Payroll processed! PDF Payslips issued.');
  };

  const toggleExitTask = (exitId, taskIdx) => {
    setExitChecklists((prev) =>
      prev.map((ex) => {
        if (ex.id !== exitId) return ex;
        const updatedTasks = ex.tasks.map((t, idx) => (idx === taskIdx ? { ...t, done: !t.done } : t));
        return { ...ex, tasks: updatedTasks };
      })
    );
    triggerToast('Exit task updated!');
  };

  const presentTotal = attendanceSnap.presentWfo + attendanceSnap.presentWfh + attendanceSnap.onClientVisit;
  const completedPayrollSteps = payrollSteps.filter((s) => s.completed).length;

  // Sidebar Content (Shared between Desktop & Mobile Drawer)
  const SidebarContent = () => (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 flex items-center justify-center font-extrabold text-white text-base shadow-lg">
              TA
            </div>
            <div>
              <div className="font-bold text-white tracking-tight leading-tight">TIBE Allianz</div>
              <div className="text-[11px] text-sky-300 font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> {isEmployeeMode ? 'Employee Self-Service' : 'PeopleOS HRMS Admin'}
              </div>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1 text-sm overflow-y-auto">
          <div className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {isEmployeeMode ? 'My Workspace' : 'Overview'}
          </div>
          <button
            onClick={() => {
              setActiveView('dashboard');
              setMobileMenuOpen(false);
            }}
            className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
              activeView === 'dashboard' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            {activeView === 'dashboard' && (
              <div className={`absolute inset-0 bg-gradient-to-r ${themes[brandTheme].pill} rounded-xl shadow-md`} />
            )}
            <span className="relative z-10 flex items-center gap-3">
              <LayoutDashboard className="w-4 h-4 text-sky-300" />
              <span>{isEmployeeMode ? 'My ESS Home' : 'HR Executive Cockpit'}</span>
            </span>
          </button>

          <div className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {isEmployeeMode ? 'Self-Service Modules' : 'HRMS Modules'}
          </div>

          {activeNavModules.map((mod) => {
            const Icon = mod.icon;
            const isSelected = activeView === 'hrms' && hrmsTab === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => openModule(mod.id)}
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
        </nav>
      </div>

      {/* Logged-In Persona Footer */}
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
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex w-64 ${themes[brandTheme].sidebar} text-slate-200 flex-col shrink-0 z-30 shadow-xl transition-colors duration-300`}>
        <SidebarContent />
      </aside>

      {/* Mobile Slide-Out Drawer */}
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

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Control Header */}
        <header className="h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0 z-20">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              aria-label="Open Menu"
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
                placeholder={isEmployeeMode ? 'Jump to timesheet, leave, payslip (Ctrl+K)...' : 'Search employee, ID, or HR module (Ctrl+K)...'}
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
          <div className="flex items-center gap-2">
            {/* Theme Switcher Dots */}
            <div className="hidden xl:flex items-center gap-1.5 bg-slate-100 px-2.5 py-1.5 rounded-xl border border-slate-200" title="Switch Theme">
              <button onClick={() => setBrandTheme('navy')} className={`w-3.5 h-3.5 rounded-full bg-[#0b1736] ${brandTheme === 'navy' ? 'ring-2 ring-offset-1 ring-blue-600' : ''}`} />
              <button onClick={() => setBrandTheme('indigo')} className={`w-3.5 h-3.5 rounded-full bg-indigo-700 ${brandTheme === 'indigo' ? 'ring-2 ring-offset-1 ring-indigo-600' : ''}`} />
              <button onClick={() => setBrandTheme('emerald')} className={`w-3.5 h-3.5 rounded-full bg-emerald-700 ${brandTheme === 'emerald' ? 'ring-2 ring-offset-1 ring-emerald-600' : ''}`} />
            </div>

            {/* RBAC Role Switcher */}
            <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border ${isEmployeeMode ? 'bg-emerald-50 border-emerald-200' : 'bg-blue-50 border-blue-200'}`}>
              <ShieldCheck className={`w-4 h-4 shrink-0 ${isEmployeeMode ? 'text-emerald-700' : 'text-blue-700'}`} />
              <select
                value={role}
                onChange={(e) => handleRoleSwitch(e.target.value)}
                className={`text-xs font-bold bg-transparent focus:outline-none cursor-pointer ${isEmployeeMode ? 'text-emerald-900' : 'text-blue-900'}`}
              >
                <option value="admin">Super Admin / CEO</option>
                <option value="hr">HR Manager</option>
                <option value="pm">Tech Lead / Manager</option>
                <option value="finance">Payroll & Compliance</option>
                <option value="employee">Employee (Sneha Iyer)</option>
              </select>
            </div>

            {/* Work Mode Selector + Clock-In/Out */}
            <select
              value={todayWorkMode}
              onChange={(e) => setTodayWorkMode(e.target.value)}
              className="hidden md:block text-xs font-semibold bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-700"
              title="Select Today's Work Mode"
            >
              <option value="Work From Office (WFO)">Mode: WFO</option>
              <option value="Work From Home (WFH)">Mode: WFH</option>
              <option value="Client Site Visit">Mode: Client Site</option>
            </select>

            <button
              onClick={handleToggleClock}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow-xs transition shrink-0 ${
                punchedIn ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-700 hover:bg-slate-800'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{punchedIn ? 'Clocked In' : 'Clock In'}</span>
            </button>
          </div>
        </header>

        {/* Scrollable Workspace Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <AnimatePresence mode="wait">
            {/* ===================================================================== */}
            {/* VIEW 1: DASHBOARD (SPLITS CLEANLY BETWEEN EMPLOYEE ESS & HR ADMIN)    */}
            {/* ===================================================================== */}
            {activeView === 'dashboard' && (
              <motion.div key={`dash-${role}`} {...fadeUp} className="space-y-6">
                {/* Role Banner */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-xl font-extrabold text-slate-900">
                        Welcome, {currentUser.name}
                      </h1>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${isEmployeeMode ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}`}>
                        {isEmployeeMode ? 'Employee Self-Service Portal' : 'HR & Management Console'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Friday, 04 Dec 2026 • {currentUser.empId} • {currentUser.department} • Shift: {attendanceSnap.officeHours}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => openModule('timesheet')}
                      className="px-3.5 py-2 text-xs font-semibold bg-blue-700 text-white rounded-xl hover:bg-blue-800 flex items-center gap-1.5 shadow-xs"
                    >
                      <ClipboardList className="w-3.5 h-3.5" /> Log Daily Timesheet
                    </button>
                    <button
                      onClick={() => setActiveModal('applyLeave')}
                      className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-xl hover:bg-slate-50 flex items-center gap-1.5 shadow-2xs"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 text-emerald-600" /> Apply Leave
                    </button>
                  </div>
                </div>

                {/* ==================== EMPLOYEE-ONLY DASHBOARD ==================== */}
                {isEmployeeMode ? (
                  <div className="space-y-6">
                    {/* 4 Personal Employee KPI Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="text-xs font-semibold text-slate-500 uppercase">Today's Attendance</div>
                        <div className="mt-2 text-xl font-extrabold text-emerald-700">{punchedIn ? 'Checked In (09:32 AM)' : 'Checked Out'}</div>
                        <p className="mt-1 text-xs text-slate-500">{todayWorkMode}</p>
                      </div>
                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="text-xs font-semibold text-slate-500 uppercase">This Week's Hours</div>
                        <div className="mt-2 text-2xl font-extrabold text-blue-700">{weeklySummary.totalHours} hrs</div>
                        <p className="mt-1 text-xs text-slate-500">{weeklySummary.wfoCount} WFO day(s) • {weeklySummary.wfhCount} WFH day(s)</p>
                      </div>
                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="text-xs font-semibold text-slate-500 uppercase">Available Leave Balance</div>
                        <div className="mt-2 text-2xl font-extrabold text-slate-900">{clBalance + plBalance} Days</div>
                        <p className="mt-1 text-xs text-slate-500">Casual: {clBalance}d • Privilege: {plBalance}d</p>
                      </div>
                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="text-xs font-semibold text-slate-500 uppercase">Latest Net Payslip</div>
                        <div className="mt-2 text-2xl font-extrabold text-purple-700">₹69,400</div>
                        <button
                          onClick={() => visiblePayslips[0] && setPreviewPayslip(visiblePayslips[0])}
                          className="mt-1 text-xs font-semibold text-blue-700 hover:underline"
                        >
                          Download Dec 2026 PDF →
                        </button>
                      </div>
                    </div>

                    {/* Quick Employee Self-Service Cards */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                      <h2 className="text-sm font-bold text-slate-900">Employee Self-Service Quick Actions</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {EMPLOYEE_ESS_MODULES.map((mod) => {
                          const Icon = mod.icon;
                          return (
                            <button
                              key={mod.id}
                              onClick={() => openModule(mod.id)}
                              className="p-4 rounded-xl border border-slate-200 hover:border-blue-400 bg-slate-50/70 hover:bg-white transition text-left space-y-2"
                            >
                              <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${mod.accent}`}>
                                <Icon className="w-4 h-4" />
                              </span>
                              <div>
                                <div className="text-xs font-bold text-slate-900">{mod.shortLabel}</div>
                                <div className="text-[11px] text-slate-500">{mod.sub}</div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Employee's Recent Timesheet Entries */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <h2 className="text-sm font-bold text-slate-900">My Recent Daily Timesheets & Weekly Progress</h2>
                        <button onClick={() => openModule('timesheet')} className="text-xs font-semibold text-blue-700 hover:underline">
                          Add Today's Tasks →
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b">
                              <th className="p-2.5">Date</th>
                              <th className="p-2.5">Work Mode</th>
                              <th className="p-2.5">Project</th>
                              <th className="p-2.5">Hours</th>
                              <th className="p-2.5">Tasks Completed</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {visibleTimesheets.map((ts) => (
                              <tr key={ts.id}>
                                <td className="p-2.5 font-bold">{ts.date}</td>
                                <td className="p-2.5">
                                  <span className={`px-2 py-0.5 rounded-full font-semibold ${ts.workMode.includes('WFH') ? 'bg-purple-100 text-purple-800' : 'bg-blue-50 text-blue-700'}`}>
                                    {ts.workMode}
                                  </span>
                                </td>
                                <td className="p-2.5 font-semibold">{ts.project}</td>
                                <td className="p-2.5 font-extrabold text-emerald-700">{ts.hours} hrs</td>
                                <td className="p-2.5 text-slate-600">{ts.tasks}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ==================== ADMIN / HR EXECUTIVE DASHBOARD ==================== */
                  <div className="space-y-6">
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
                        <button
                          onClick={() => setActiveInsightIdx((i) => i + 1)}
                          className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-semibold text-slate-200 ml-auto"
                        >
                          Next Insight
                        </button>
                      </div>
                    )}

                    {/* 4 HR Admin KPI Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-500 uppercase">Active Workforce</span>
                          <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600"><UserCheck className="w-4 h-4" /></span>
                        </div>
                        <div className="mt-3 flex items-baseline gap-2">
                          <span className="text-2xl font-extrabold text-slate-900">{presentTotal} / {attendanceSnap.totalEmployees}</span>
                          <span className="text-xs font-semibold text-emerald-600">94% Present</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">{attendanceSnap.presentWfo} WFO • {attendanceSnap.presentWfh} WFH • {attendanceSnap.onClientVisit} Client Visit</p>
                      </div>

                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-500 uppercase">New Joiner Onboarding</span>
                          <span className="p-2 rounded-xl bg-sky-50 text-sky-600"><UserPlus className="w-4 h-4" /></span>
                        </div>
                        <div className="mt-3 flex items-baseline gap-2">
                          <span className="text-2xl font-extrabold text-slate-900">{onboardingList.length} Active</span>
                          <span className="text-xs font-semibold text-sky-600">KYC & Laptop Kits</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">Auto-syncs to Staff Directory on completion</p>
                      </div>

                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-500 uppercase">Weekly Timesheets</span>
                          <span className="p-2 rounded-xl bg-blue-50 text-blue-600"><ClipboardList className="w-4 h-4" /></span>
                        </div>
                        <div className="mt-3 flex items-baseline gap-2">
                          <span className="text-2xl font-extrabold text-slate-900">{weeklySummary.totalHours} hrs</span>
                          <span className="text-xs font-semibold text-blue-600">{weeklySummary.entriesCount} Logs</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">WFO & WFH daily task logs compiled</p>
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
                        <p className="mt-1 text-xs text-slate-500">{payrollRun ? 'Processed & Payslips Ready' : 'Ready for batch execution'}</p>
                      </div>
                    </div>

                    {/* Guided 5-Module HR Launcher */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                      <div className="flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-900">Complete HRMS Workflow Modules</h2>
                        <button
                          onClick={() => setActiveModal('newOnboard')}
                          className="px-3 py-1.5 bg-blue-700 text-white rounded-xl text-xs font-semibold hover:bg-blue-800 flex items-center gap-1"
                        >
                          <UserPlus className="w-3.5 h-3.5" /> + Onboard New Joiner
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                        {ADMIN_HRMS_MODULES.map((mod) => {
                          const Icon = mod.icon;
                          return (
                            <button
                              key={mod.id}
                              onClick={() => openModule(mod.id)}
                              className="p-3.5 rounded-xl border border-slate-200 hover:border-blue-400 bg-slate-50/70 hover:bg-white transition text-left flex flex-col justify-between gap-2 group"
                            >
                              <div className="flex items-center justify-between">
                                <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${mod.accent}`}>
                                  <Icon className="w-4 h-4" />
                                </span>
                                <span className="text-[10px] font-mono font-bold text-slate-400 group-hover:text-blue-600">
                                  {mod.step}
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

                    {/* Compliance + Activity Feed + Celebrations */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                        <h2 className="text-sm font-bold text-slate-900">Indian Statutory Compliance</h2>
                        <div className="space-y-2.5 text-xs">
                          {complianceList.map((c) => (
                            <div key={c.code} className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-2">
                              <div>
                                <div className="font-bold text-slate-900">{c.name}</div>
                                <div className="text-slate-500">Due: {c.dueDate} • {c.amount}</div>
                              </div>
                              <button
                                onClick={() => {
                                  setComplianceList((prev) => prev.map((x) => (x.code === c.code ? { ...x, status: 'Compliant' } : x)));
                                  triggerToast(`${c.code} marked Compliant!`);
                                }}
                                className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                                  c.status === 'Compliant' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {c.status}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col">
                        <div className="flex items-center justify-between mb-3">
                          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                            <RefreshCw className="w-4 h-4 text-blue-600" /> Live HRMS Activity Feed
                          </h2>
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

                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                          <Cake className="w-4 h-4 text-pink-500" /> Upcoming Milestones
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
                                onClick={() => triggerToast(`Sent wishes to ${cel.name}!`)}
                                className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg font-semibold hover:bg-blue-100"
                              >
                                Wish
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* ===================================================================== */}
            {/* VIEW 2: HRMS WORKSPACE (PILL WORKFLOW BAR + ALL MODULES)              */}
            {/* ===================================================================== */}
            {activeView === 'hrms' && (
              <motion.div key={`hrms-${role}`} {...fadeUp} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-extrabold text-slate-900">
                      {isEmployeeMode ? 'Employee Self-Service (ESS) Workspace' : 'TIBE Allianz HRMS Management'}
                    </h1>
                    <p className="text-xs text-slate-500">
                      {isEmployeeMode
                        ? `Logged in as ${currentUser.name} (${currentUser.empId}) • Personal attendance, daily timesheet, leaves & payslips`
                        : 'Onboarding, attendance geo-fencing, employee timesheets, leave approvals & 6-step payroll'}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {!isEmployeeMode && (
                      <button
                        onClick={() => setActiveModal('newOnboard')}
                        className="px-3 py-2 text-xs font-semibold bg-blue-700 text-white rounded-xl hover:bg-blue-800 flex items-center gap-1.5 shadow-xs"
                      >
                        <UserPlus className="w-3.5 h-3.5" /> + Onboard Employee
                      </button>
                    )}
                    <button
                      onClick={() => setActiveModal('applyLeave')}
                      className="px-3 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 flex items-center gap-1.5"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 text-emerald-600" /> Apply Leave
                    </button>
                    <button
                      onClick={() => setActiveModal('submitClaim')}
                      className="px-3 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 flex items-center gap-1.5"
                    >
                      <Receipt className="w-3.5 h-3.5 text-amber-600" /> Submit Claim
                    </button>
                  </div>
                </div>

                {/* Styled Pill Workflow Bar */}
                <div className="bg-white p-2 rounded-2xl border border-slate-200/90 shadow-xs">
                  <div className={`grid grid-cols-1 sm:grid-cols-2 ${isEmployeeMode ? 'lg:grid-cols-4' : 'lg:grid-cols-5'} gap-2`}>
                    {activeNavModules.map((tab) => {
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

                {/* ==================== TAB 01: EMPLOYEE ONBOARDING & DIRECTORY (ADMIN/HR ONLY) ==================== */}
                {hrmsTab === 'onboarding' && !isEmployeeMode && (
                  <div className="space-y-6">
                    {/* Pre-Boarding & New Joiner Checklists */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h2 className="text-sm font-bold text-slate-900">New Joiner Onboarding Tracker</h2>
                          <p className="text-xs text-slate-500">
                            Toggle onboarding steps below—completing all 4 steps automatically activates the employee in the Directory & ID Studio
                          </p>
                        </div>
                        <button
                          onClick={() => setActiveModal('newOnboard')}
                          className="px-3.5 py-2 bg-blue-700 text-white rounded-xl text-xs font-semibold hover:bg-blue-800 flex items-center gap-1.5"
                        >
                          <UserPlus className="w-3.5 h-3.5" /> + Add New Joiner
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {onboardingList.map((cand) => {
                          const stepEntries = [
                            { key: 'kyc', label: '1. PAN & Aadhaar KYC' },
                            { key: 'nda', label: '2. Offer & NDA E-Sign' },
                            { key: 'laptop', label: '3. Laptop & Email Setup' },
                            { key: 'induction', label: '4. HR Policy Induction' },
                          ];
                          const completed = Object.values(cand.steps).filter(Boolean).length;
                          const pct = Math.round((completed / 4) * 100);
                          return (
                            <div key={cand.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3 text-xs">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <span className="text-[10px] font-bold bg-sky-100 text-sky-800 px-2 py-0.5 rounded">
                                    {cand.id} • Joining: {cand.joiningDate}
                                  </span>
                                  <h3 className="text-sm font-bold text-slate-900 mt-1">{cand.name}</h3>
                                  <p className="text-slate-500">{cand.role} • {cand.dept} (Mgr: {cand.manager})</p>
                                </div>
                                <span className={`px-2.5 py-1 rounded-full font-extrabold ${pct === 100 ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}`}>
                                  {pct}% Ready
                                </span>
                              </div>

                              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full transition-all" style={{ width: `${pct}%` }} />
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                {stepEntries.map((st) => {
                                  const checked = cand.steps[st.key];
                                  return (
                                    <button
                                      key={st.key}
                                      onClick={() => toggleOnboardStep(cand.id, st.key)}
                                      className={`p-2 rounded-xl border text-left flex items-center gap-2 transition ${
                                        checked ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold' : 'bg-white border-slate-200 text-slate-600'
                                      }`}
                                    >
                                      {checked ? <CheckSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> : <Square className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                                      <span className="truncate">{st.label}</span>
                                    </button>
                                  );
                                })}
                              </div>
                              <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200/70">
                                <b>Allocated Kit:</b> {cand.assets}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Active Employee Directory */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Active Employee Directory & Assets</h3>
                          <p className="text-xs text-slate-500">Click any employee name to view their 360° profile drawer</p>
                        </div>
                        <button onClick={() => openModule('attendance')} className="text-xs font-semibold text-blue-700 hover:underline flex items-center gap-1">
                          Next: Attendance <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b">
                              <th className="p-2.5">Employee</th>
                              <th className="p-2.5">Role & Dept</th>
                              <th className="p-2.5">Work Mode</th>
                              <th className="p-2.5">Digital KYC</th>
                              <th className="p-2.5">Assigned Hardware & Access</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {employees.map((e) => (
                              <tr key={e.id} className="hover:bg-blue-50/40">
                                <td className="p-2.5">
                                  <button onClick={() => setSelectedEmployee(e)} className="font-bold text-blue-800 hover:underline text-left">
                                    {e.name}
                                  </button>
                                  <div className="text-slate-400">{e.id} • Mgr: {e.manager}</div>
                                </td>
                                <td className="p-2.5"><b>{e.role}</b><div className="text-slate-500">{e.dept}</div></td>
                                <td className="p-2.5">
                                  <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold">{e.workMode}</span>
                                </td>
                                <td className="p-2.5"><span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-semibold">{e.kyc}</span></td>
                                <td className="p-2.5 text-slate-600">{e.assets}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* ==================== TAB 02: ATTENDANCE REGISTER & GEO-FENCE ==================== */}
                {hrmsTab === 'attendance' && (
                  <div className="space-y-6">
                    {/* Interactive Daily Clock-In / Work Mode Bar */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h2 className="text-sm font-bold text-slate-900">
                          {isEmployeeMode ? 'My Daily Attendance & Shift Punch' : 'Daily Attendance Register (WFO, WFH & Client Site)'}
                        </h2>
                        <p className="text-xs text-slate-500">
                          Select your work mode (Office or Work From Home) and record daily clock-in / clock-out timestamps
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <select
                          value={todayWorkMode}
                          onChange={(e) => setTodayWorkMode(e.target.value)}
                          className="text-xs font-semibold bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-800"
                        >
                          <option value="Work From Office (WFO)">Work From Office (WFO)</option>
                          <option value="Work From Home (WFH)">Work From Home (WFH)</option>
                          <option value="Client Site Visit">Client Site Visit</option>
                        </select>
                        <button
                          onClick={handleToggleClock}
                          className={`px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-xs ${
                            punchedIn ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'
                          }`}
                        >
                          <Clock className="w-4 h-4" />
                          <span>{punchedIn ? 'Punch Out Now' : 'Punch In Now'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Daily Attendance Logs Table */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold text-slate-900">
                          {isEmployeeMode ? 'My Attendance History' : 'Team Daily Attendance Logs'}
                        </h3>
                        <button onClick={() => openModule('timesheet')} className="text-xs font-semibold text-blue-700 hover:underline flex items-center gap-1">
                          Next: Daily Timesheet <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b">
                              <th className="p-2.5">Date</th>
                              {!isEmployeeMode && <th className="p-2.5">Employee</th>}
                              <th className="p-2.5">Work Mode</th>
                              <th className="p-2.5">Clock In</th>
                              <th className="p-2.5">Clock Out</th>
                              <th className="p-2.5">Total Hours</th>
                              <th className="p-2.5">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {visibleAttendanceLogs.map((log) => (
                              <tr key={log.id} className="hover:bg-slate-50/70">
                                <td className="p-2.5 font-bold text-slate-900">{log.date}</td>
                                {!isEmployeeMode && <td className="p-2.5 font-semibold">{log.employee} ({log.empId})</td>}
                                <td className="p-2.5">
                                  <span className={`px-2 py-0.5 rounded-full font-semibold ${log.workMode.includes('WFH') ? 'bg-purple-100 text-purple-800' : 'bg-blue-50 text-blue-700'}`}>
                                    {log.workMode}
                                  </span>
                                </td>
                                <td className="p-2.5">{log.clockIn}</td>
                                <td className="p-2.5">{log.clockOut}</td>
                                <td className="p-2.5 font-bold text-slate-800">{log.hours}</td>
                                <td className="p-2.5">
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">{log.status}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Admin-Only Geo-Fence Policies & Regularization Approvals */}
                    {!isEmployeeMode && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-slate-900">Geo-Fence Attendance Zones</h3>
                            <button
                              onClick={() => setActiveModal('newGeo')}
                              className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-semibold hover:bg-blue-100"
                            >
                              + Add Zone
                            </button>
                          </div>
                          <div className="space-y-2.5 text-xs">
                            {geoPolicies.map((gp) => (
                              <div key={gp.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between">
                                <div>
                                  <div className="font-bold text-slate-900">{gp.locationName}</div>
                                  <div className="text-slate-500">{gp.city} • WFH Limit: {gp.wfhWeeklyLimit}d/wk</div>
                                </div>
                                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold">
                                  {gp.radiusMeters}m
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                          <h3 className="text-sm font-bold text-slate-900">Pending Regularization Approvals</h3>
                          <div className="space-y-2.5 text-xs">
                            {regRequests.map((r) => (
                              <div key={r.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-2">
                                <div>
                                  <div className="font-bold text-slate-900">{r.employee} ({r.date})</div>
                                  <div className="text-slate-500">{r.issue}</div>
                                </div>
                                {r.status === 'Pending' ? (
                                  <button
                                    onClick={() => handleApproveRegularization(r.id)}
                                    className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-semibold"
                                  >
                                    Approve
                                  </button>
                                ) : (
                                  <span className="text-emerald-700 font-bold">✓ Approved</span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ==================== TAB 03: DAILY TIMESHEET & WEEKLY WORK REPORT ==================== */}
                {hrmsTab === 'timesheet' && (
                  <div className="space-y-6">
                    {/* Top Grid: Log Daily Timesheet Form + Auto-Compiled Weekly Report Card */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Simple Daily Timesheet Form */}
                      <form onSubmit={handleAddTimesheet} className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4 text-xs">
                        <div className="flex items-center justify-between">
                          <div>
                            <h2 className="text-sm font-bold text-slate-900">Log Daily Timesheet & Tasks</h2>
                            <p className="text-slate-500">Record hours worked, WFO/WFH mode, and daily tasks—automatically compiles into your Weekly Report</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                          <div>
                            <label className="font-semibold text-slate-700 block mb-1">Work Date</label>
                            <input
                              type="text"
                              value={tsForm.date}
                              onChange={(e) => setTsForm({ ...tsForm, date: e.target.value })}
                              className="w-full p-2 border border-slate-300 rounded-xl bg-slate-50"
                            />
                          </div>
                          <div>
                            <label className="font-semibold text-slate-700 block mb-1">Work Mode</label>
                            <select
                              value={tsForm.workMode}
                              onChange={(e) => setTsForm({ ...tsForm, workMode: e.target.value })}
                              className="w-full p-2 border border-slate-300 rounded-xl bg-slate-50"
                            >
                              <option value="Work From Office (WFO)">Work From Office (WFO)</option>
                              <option value="Work From Home (WFH)">Work From Home (WFH)</option>
                              <option value="Client Site Visit">Client Site Visit</option>
                            </select>
                          </div>
                          <div>
                            <label className="font-semibold text-slate-700 block mb-1">Project / Module</label>
                            <select
                              value={tsForm.project}
                              onChange={(e) => setTsForm({ ...tsForm, project: e.target.value })}
                              className="w-full p-2 border border-slate-300 rounded-xl bg-slate-50"
                            >
                              <option value="HRMS & Payroll Portal">HRMS & Payroll Portal</option>
                              <option value="Novatech ERP Portal">Novatech ERP Portal</option>
                              <option value="Mobile Field App v2.0">Mobile Field App v2.0</option>
                            </select>
                          </div>
                          <div>
                            <label className="font-semibold text-slate-700 block mb-1">Hours Worked</label>
                            <input
                              type="number"
                              step="0.5"
                              min="1"
                              max="16"
                              value={tsForm.hours}
                              onChange={(e) => setTsForm({ ...tsForm, hours: e.target.value })}
                              className="w-full p-2 border border-slate-300 rounded-xl"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="font-semibold text-slate-700 block mb-1">Daily Tasks Completed</label>
                          <textarea
                            rows={2}
                            required
                            placeholder="Describe what you worked on today (e.g., Completed onboarding form UI, fixed attendance filters, tested payroll API)..."
                            value={tsForm.tasks}
                            onChange={(e) => setTsForm({ ...tsForm, tasks: e.target.value })}
                            className="w-full p-2.5 border border-slate-300 rounded-xl"
                          />
                        </div>

                        <div className="flex justify-end">
                          <button
                            type="submit"
                            className="px-4 py-2 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800 flex items-center gap-1.5 shadow-xs"
                          >
                            <CheckCircle2 className="w-4 h-4" /> Save Daily Timesheet
                          </button>
                        </div>
                      </form>

                      {/* Auto-Compiled Weekly Work Report Summary Card */}
                      <div id="printable-invoice" className="bg-gradient-to-br from-[#0b1736] to-blue-900 text-white p-5 rounded-2xl shadow-md flex flex-col justify-between space-y-4 text-xs">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-400/20 text-sky-300 px-2.5 py-0.5 rounded-full">
                            Auto-Compiled Weekly Report
                          </span>
                          <h3 className="text-base font-extrabold mt-2">Week of 01 Dec – 06 Dec 2026</h3>
                          <p className="text-sky-200 text-[11px]">
                            {isEmployeeMode ? `${currentUser.name} (${currentUser.empId})` : 'All Engineering & Operations Logs'}
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className="p-2.5 rounded-xl bg-white/10">
                            <div className="text-lg font-extrabold text-white">{weeklySummary.totalHours}h</div>
                            <div className="text-[10px] text-sky-200">Total Hours</div>
                          </div>
                          <div className="p-2.5 rounded-xl bg-white/10">
                            <div className="text-lg font-extrabold text-emerald-300">{weeklySummary.wfoCount}</div>
                            <div className="text-[10px] text-sky-200">WFO Days</div>
                          </div>
                          <div className="p-2.5 rounded-xl bg-white/10">
                            <div className="text-lg font-extrabold text-amber-300">{weeklySummary.wfhCount}</div>
                            <div className="text-[10px] text-sky-200">WFH Days</div>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-1">
                          <button
                            onClick={() => triggerToast('Weekly Work Report submitted to HR & Reporting Manager!')}
                            className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold rounded-xl transition"
                          >
                            Submit Weekly Report
                          </button>
                          <button
                            onClick={() => window.print()}
                            className="px-3 py-2 bg-white/15 hover:bg-white/25 rounded-xl font-semibold flex items-center gap-1"
                            title="Print Weekly Report"
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Daily Timesheet Entries Table */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold text-slate-900">
                          {isEmployeeMode ? 'My Daily Timesheet Logs' : 'Team Daily Timesheets & Weekly Task Breakdown'}
                        </h3>
                        <span className="text-xs font-semibold text-slate-500">{visibleTimesheets.length} entries recorded</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b">
                              <th className="p-2.5">Date</th>
                              {!isEmployeeMode && <th className="p-2.5">Employee</th>}
                              <th className="p-2.5">Work Mode (WFO/WFH)</th>
                              <th className="p-2.5">Project</th>
                              <th className="p-2.5">Hours</th>
                              <th className="p-2.5">Daily Tasks Done</th>
                              <th className="p-2.5">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {visibleTimesheets.map((ts) => (
                              <tr key={ts.id} className="hover:bg-slate-50/70">
                                <td className="p-2.5 font-bold text-slate-900">{ts.date}</td>
                                {!isEmployeeMode && <td className="p-2.5 font-semibold">{ts.employee} ({ts.empId})</td>}
                                <td className="p-2.5">
                                  <span className={`px-2 py-0.5 rounded-full font-semibold inline-flex items-center gap-1 ${ts.workMode.includes('WFH') ? 'bg-purple-100 text-purple-800' : 'bg-blue-50 text-blue-700'}`}>
                                    {ts.workMode.includes('WFH') ? <Home className="w-3 h-3" /> : <Building2 className="w-3 h-3" />}
                                    {ts.workMode}
                                  </span>
                                </td>
                                <td className="p-2.5 font-semibold text-slate-800">{ts.project}</td>
                                <td className="p-2.5 font-extrabold text-emerald-700">{ts.hours} hrs</td>
                                <td className="p-2.5 text-slate-600 max-w-md">{ts.tasks}</td>
                                <td className="p-2.5">
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">{ts.status}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* ==================== TAB 04: LEAVES, CLAIMS & FIELD CLIENT VISITS ==================== */}
                {hrmsTab === 'ess' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Field Client Visit Check-In/Out */}
                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3 text-xs">
                        <div className="flex items-center justify-between">
                          <h2 className="text-sm font-bold text-slate-900">Field Client Visit Log</h2>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${onClientVisit ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}`}>
                            {onClientVisit ? `At ${visitClient}` : 'In Office'}
                          </span>
                        </div>
                        <div>
                          <label className="font-semibold block mb-1">Client Name</label>
                          <select value={visitClient} onChange={(e) => setVisitClient(e.target.value)} className="w-full p-2 border rounded-xl bg-slate-50">
                            <option value="Novatech Solutions">Novatech Solutions</option>
                            <option value="TechMatrix India Pvt Ltd">TechMatrix India Pvt Ltd</option>
                            <option value="DataPro Retail Systems">DataPro Retail Systems</option>
                          </select>
                        </div>
                        <div>
                          <label className="font-semibold block mb-1">Project</label>
                          <input type="text" value={visitProject} onChange={(e) => setVisitProject(e.target.value)} className="w-full p-2 border rounded-xl" />
                        </div>
                        {onClientVisit && (
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl space-y-2">
                            <div className="text-[11px] font-bold text-blue-900 flex items-center gap-1">
                              <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" /> Enter Visit Outcome & Travel Claim:
                            </div>
                            <textarea rows={2} value={visitSummary} onChange={(e) => setVisitSummary(e.target.value)} className="w-full p-2 border rounded bg-white" />
                            <input type="number" value={visitExpense} onChange={(e) => setVisitExpense(e.target.value)} className="w-full p-1.5 border rounded bg-white" placeholder="Travel Claim ₹" />
                          </div>
                        )}
                        <button
                          onClick={handleClientVisitAction}
                          className={`w-full py-2.5 rounded-xl font-semibold text-white flex items-center justify-center gap-1.5 ${
                            onClientVisit ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-700 hover:bg-blue-800'
                          }`}
                        >
                          {onClientVisit ? <CheckCircle className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                          <span>{onClientVisit ? 'Complete Check-Out' : 'Start Client Visit Check-In'}</span>
                        </button>
                      </div>

                      {/* Leaves & Expense Claims Table */}
                      <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold text-slate-900">
                              {isEmployeeMode ? 'My Leave & Expense Requests' : 'Team Leaves & Expense Approvals'}
                            </h3>
                            <p className="text-xs text-slate-500">CL Balance: {clBalance}d • PL Balance: {plBalance}d</p>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => setActiveModal('applyLeave')} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-semibold">
                              + Apply Leave
                            </button>
                            <button onClick={() => setActiveModal('submitClaim')} className="px-3 py-1.5 bg-amber-50 text-amber-800 rounded-lg text-xs font-semibold">
                              + Expense Claim
                            </button>
                          </div>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="bg-slate-100 text-slate-600 border-b">
                                <th className="p-2.5">Type</th>
                                {!isEmployeeMode && <th className="p-2.5">Employee</th>}
                                <th className="p-2.5">Details</th>
                                <th className="p-2.5">Amount / Days</th>
                                <th className="p-2.5">Status</th>
                                {!isEmployeeMode && <th className="p-2.5">Action</th>}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {visibleRequests.map((r) => (
                                <tr key={r.id}>
                                  <td className="p-2.5 font-bold">{r.type}</td>
                                  {!isEmployeeMode && <td className="p-2.5">{r.employee}</td>}
                                  <td className="p-2.5 text-slate-600">{r.detail}</td>
                                  <td className="p-2.5 font-bold">{r.amount}</td>
                                  <td className="p-2.5">
                                    <span className={`px-2 py-0.5 rounded-full font-semibold ${r.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                                      {r.status}
                                    </span>
                                  </td>
                                  {!isEmployeeMode && (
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
                                        '✓'
                                      )}
                                    </td>
                                  )}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ==================== TAB 05: PAYROLL, PAYSLIPS, ID STUDIO & EXITS ==================== */}
                {hrmsTab === 'payroll' && (
                  <div className="space-y-6">
                    {/* 6-Step Payroll Wizard (Shown ONLY to Admin / HR / Finance) */}
                    {!isEmployeeMode && (
                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <h2 className="text-sm font-bold text-slate-900">6-Step Guided Payroll Run Wizard (December 2026)</h2>
                            <p className="text-xs text-slate-500">Verify all 6 pre-payroll checks before executing monthly disbursement</p>
                          </div>
                          <button
                            onClick={handleRunPayroll}
                            className={`px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-xs ${
                              payrollRun ? 'bg-slate-600' : 'bg-emerald-600 hover:bg-emerald-700'
                            }`}
                          >
                            <PlayCircle className="w-4 h-4" />
                            <span>{payrollRun ? 'Dec 2026 Payroll Processed ✓' : 'Execute Payroll Batch (₹6,40,000)'}</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                          {payrollSteps.map((st) => (
                            <button
                              key={st.step}
                              onClick={() => togglePayrollStep(st.step)}
                              className={`p-3.5 rounded-xl border text-left transition flex items-start gap-3 ${
                                st.completed ? 'bg-emerald-50/50 border-emerald-200' : 'bg-slate-50 border-slate-200'
                              }`}
                            >
                              {st.completed ? <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" /> : <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />}
                              <div>
                                <div className="font-bold text-slate-900">Step {st.step}: {st.title}</div>
                                <div className="text-slate-500 mt-0.5">{st.subtitle}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Printable Salary Slips (Filtered to Logged-In Employee in Employee Mode) */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                      <h3 className="text-sm font-bold text-slate-900 mb-3">
                        {isEmployeeMode ? 'My Monthly Salary Payslips' : 'Employee Salary Slips & Statutory Deductions'}
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 border-b">
                              <th className="p-2.5">Employee</th>
                              <th className="p-2.5">PAN / UAN</th>
                              <th className="p-2.5">Gross Earnings</th>
                              <th className="p-2.5">Deductions</th>
                              <th className="p-2.5">Net Pay</th>
                              <th className="p-2.5">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {visiblePayslips.map((ps) => {
                              const gross = ps.earnings.basic + ps.earnings.hra + ps.earnings.specialAllowance;
                              const totalDed = ps.deductions.epf + ps.deductions.professionalTax + ps.deductions.tds;
                              return (
                                <tr key={ps.empId}>
                                  <td className="p-2.5 font-bold">{ps.name} ({ps.empId})</td>
                                  <td className="p-2.5 text-slate-600">{ps.pan} / {ps.uan}</td>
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

                    {/* Digital ID Card & HR Letters (And Exit Checklist ONLY for Admin/HR) */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                            <CreditCard className="w-4 h-4 text-blue-600" /> {isEmployeeMode ? 'My Digital ID Card' : 'Digital ID Studio'}
                          </h3>
                          {!isEmployeeMode && (
                            <select
                              value={selectedIdEmp?.id || ''}
                              onChange={(e) => setSelectedIdEmp(employees.find((emp) => emp.id === e.target.value) || employees[0])}
                              className="text-xs border rounded-lg px-2 py-1 bg-slate-50 font-semibold"
                            >
                              {employees.map((e) => (
                                <option key={e.id} value={e.id}>{e.name}</option>
                              ))}
                            </select>
                          )}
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
                      </div>

                      <div className="lg:col-span-2 space-y-6">
                        {!isEmployeeMode &&
                          exitChecklists.map((ex) => (
                            <div key={ex.id} className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
                              <div className="flex items-center justify-between">
                                <div>
                                  <span className="text-[10px] font-bold uppercase bg-rose-100 text-rose-700 px-2 py-0.5 rounded">
                                    Offboarding & Asset Recovery
                                  </span>
                                  <h3 className="text-sm font-bold text-slate-900 mt-1">{ex.employee} — LWD: {ex.lastWorkingDay}</h3>
                                </div>
                              </div>
                              <div className="space-y-2 text-xs">
                                {ex.tasks.map((t, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => toggleExitTask(ex.id, idx)}
                                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between gap-3 ${
                                      t.done ? 'bg-emerald-50/50 border-emerald-200' : 'bg-slate-50 border-slate-200'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2.5">
                                      {t.done ? <CheckSquare className="w-4 h-4 text-emerald-600" /> : <Square className="w-4 h-4 text-slate-400" />}
                                      <span className={`font-bold ${t.done ? 'line-through text-slate-500' : 'text-slate-900'}`}>{t.task}</span>
                                    </div>
                                    <span className="text-[10px] bg-white border px-2 py-0.5 rounded">{t.trigger}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}

                        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                          <h3 className="text-sm font-bold text-slate-900 mb-3">HR Letters & Certificates</h3>
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="bg-slate-100 text-slate-600 border-b">
                                <th className="p-2">Letter ID</th>
                                <th className="p-2">Document Title</th>
                                <th className="p-2">Employee</th>
                                <th className="p-2">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {hrLetters
                                .filter((l) => !isEmployeeMode || l.employee === currentUser.name)
                                .map((ltr) => (
                                  <tr key={ltr.id}>
                                    <td className="p-2 font-bold text-blue-700">{ltr.id}</td>
                                    <td className="p-2 font-semibold">{ltr.title}</td>
                                    <td className="p-2">{ltr.employee}</td>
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
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* ==================== 360° EMPLOYEE PROFILE DRAWER (ADMIN/HR ONLY) ==================== */}
      <AnimatePresence>
        {selectedEmployee && !isEmployeeMode && (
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
                  <p className="text-xs text-slate-500">{selectedEmployee.role} • {selectedEmployee.dept}</p>
                </div>
                <button onClick={() => setSelectedEmployee(null)} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto flex-1 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="text-slate-400 text-[10px] uppercase font-bold">Monthly CTC</div>
                    <div className="text-base font-extrabold text-slate-900 mt-0.5">₹{(selectedEmployee.monthlySalary || 50000).toLocaleString('en-IN')}</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="text-slate-400 text-[10px] uppercase font-bold">Reporting Manager</div>
                    <div className="text-sm font-bold text-blue-700 mt-0.5">{selectedEmployee.manager}</div>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-800 flex items-center gap-1.5"><SlidersHorizontal className="w-3.5 h-3.5 text-blue-600" /> Work Mode</div>
                  <div className="text-slate-600">{selectedEmployee.workMode}</div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-800 flex items-center gap-1.5"><FileCheck2 className="w-3.5 h-3.5 text-emerald-600" /> Digital KYC</div>
                  <div className="text-emerald-700 font-semibold">{selectedEmployee.kyc}</div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-800 flex items-center gap-1.5"><Laptop className="w-3.5 h-3.5 text-indigo-600" /> Assigned IT Assets</div>
                  <div className="text-slate-600">{selectedEmployee.assets}</div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ==================== PAYSLIP PDF MODAL ==================== */}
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
                  </div>
                  <div className="text-right">
                    <div className="text-base font-bold text-slate-900">SALARY PAYSLIP</div>
                    <div className="font-semibold text-blue-700">{previewPayslip.payMonth}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border">
                  <div><div className="text-slate-400 text-[10px]">EMPLOYEE</div><div className="font-bold">{previewPayslip.name}</div></div>
                  <div><div className="text-slate-400 text-[10px]">EMP ID</div><div className="font-bold">{previewPayslip.empId}</div></div>
                  <div><div className="text-slate-400 text-[10px]">PAN / UAN</div><div className="font-bold">{previewPayslip.pan}</div></div>
                  <div><div className="text-slate-400 text-[10px]">BANK A/C</div><div className="font-bold">{previewPayslip.bankAccount}</div></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <table className="w-full text-left border border-slate-200">
                    <thead className="bg-emerald-50 text-emerald-900">
                      <tr><th className="p-2 border-b">Earnings</th><th className="p-2 border-b text-right">Amount (₹)</th></tr>
                    </thead>
                    <tbody>
                      <tr><td className="p-2 border-b">Basic Salary</td><td className="p-2 border-b text-right">₹{previewPayslip.earnings.basic.toLocaleString('en-IN')}</td></tr>
                      <tr><td className="p-2 border-b">HRA</td><td className="p-2 border-b text-right">₹{previewPayslip.earnings.hra.toLocaleString('en-IN')}</td></tr>
                      <tr><td className="p-2 border-b">Special Allowance</td><td className="p-2 border-b text-right">₹{previewPayslip.earnings.specialAllowance.toLocaleString('en-IN')}</td></tr>
                    </tbody>
                  </table>
                  <table className="w-full text-left border border-slate-200">
                    <thead className="bg-rose-50 text-rose-900">
                      <tr><th className="p-2 border-b">Deductions</th><th className="p-2 border-b text-right">Amount (₹)</th></tr>
                    </thead>
                    <tbody>
                      <tr><td className="p-2 border-b">EPF (12%)</td><td className="p-2 border-b text-right">₹{previewPayslip.deductions.epf.toLocaleString('en-IN')}</td></tr>
                      <tr><td className="p-2 border-b">Professional Tax</td><td className="p-2 border-b text-right">₹{previewPayslip.deductions.professionalTax.toLocaleString('en-IN')}</td></tr>
                      <tr><td className="p-2 border-b">TDS</td><td className="p-2 border-b text-right">₹{previewPayslip.deductions.tds.toLocaleString('en-IN')}</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="p-3.5 bg-blue-900 text-white rounded-xl flex items-center justify-between">
                  <span className="font-semibold">NET SALARY PAYABLE</span>
                  <span className="text-lg font-extrabold">₹{previewPayslip.netPay.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t">
                <button onClick={() => setPreviewPayslip(null)} className="px-3 py-1.5 text-xs border rounded-xl">Close</button>
                <button onClick={() => window.print()} className="px-4 py-1.5 text-xs font-semibold bg-blue-700 text-white rounded-xl flex items-center gap-1.5">
                  <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== HR LETTER MODAL ==================== */}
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
                <div className="border-b pb-3">
                  <div className="text-base font-extrabold text-blue-900">TIBE ALLIANZ PRIVATE LIMITED</div>
                  <div className="text-slate-500">Ref: {previewLetter.id} • Issued: {previewLetter.issuedDate}</div>
                </div>
                <div className="font-bold text-sm text-slate-900 underline">{previewLetter.title}</div>
                <p>Dear <b>{previewLetter.employee}</b>,</p>
                <p>This official document is issued by <b>TIBE Allianz Private Limited</b> confirming your employment and statutory compliance details.</p>
                <p className="pt-3 font-semibold text-slate-900">Authorized Signatory — HR Department, TIBE Allianz</p>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t">
                <button onClick={() => setPreviewLetter(null)} className="px-3 py-1.5 border rounded-xl">Close</button>
                <button onClick={() => window.print()} className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-semibold">Print Letter</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== ACTION MODALS (ONBOARDING, GEO-FENCE, LEAVE, CLAIM) ==================== */}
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
              {activeModal === 'newOnboard' && (
                <form onSubmit={handleCreateOnboarding} className="space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-sm">Onboard New Joiner</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Candidate Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g., Riya Kulkarni"
                      value={newOnboard.name}
                      onChange={(e) => setNewOnboard({ ...newOnboard, name: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-1">Designation / Role</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g., React Developer"
                        value={newOnboard.role}
                        onChange={(e) => setNewOnboard({ ...newOnboard, role: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Department</label>
                      <select
                        value={newOnboard.dept}
                        onChange={(e) => setNewOnboard({ ...newOnboard, dept: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      >
                        <option value="Engineering">Engineering</option>
                        <option value="Human Resources">Human Resources</option>
                        <option value="Sales & Operations">Sales & Operations</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-1">Joining Date</label>
                      <input
                        type="text"
                        value={newOnboard.joiningDate}
                        onChange={(e) => setNewOnboard({ ...newOnboard, joiningDate: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Work Mode</label>
                      <select
                        value={newOnboard.workMode}
                        onChange={(e) => setNewOnboard({ ...newOnboard, workMode: e.target.value })}
                        className="w-full p-2 border rounded-xl"
                      >
                        <option value="Office Wi-Fi (Hybrid)">Office Wi-Fi (Hybrid)</option>
                        <option value="Office Wi-Fi">Office Wi-Fi</option>
                        <option value="Field Geofence">Field Geofence</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">IT Assets & Access Kit</label>
                    <input
                      type="text"
                      value={newOnboard.assets}
                      onChange={(e) => setNewOnboard({ ...newOnboard, assets: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 font-semibold bg-blue-700 text-white rounded-xl">Start Onboarding</button>
                  </div>
                </form>
              )}

              {activeModal === 'newGeo' && (
                <form onSubmit={handleAddGeoPolicy} className="space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-sm">Configure Geo-Fence Attendance Zone</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Location Name</label>
                    <input required type="text" value={newGeo.locationName} onChange={(e) => setNewGeo({ ...newGeo, locationName: e.target.value })} className="w-full p-2 border rounded-xl" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-1">City</label>
                      <input type="text" value={newGeo.city} onChange={(e) => setNewGeo({ ...newGeo, city: e.target.value })} className="w-full p-2 border rounded-xl" />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Radius (meters)</label>
                      <input type="number" value={newGeo.radiusMeters} onChange={(e) => setNewGeo({ ...newGeo, radiusMeters: e.target.value })} className="w-full p-2 border rounded-xl" />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 font-semibold bg-blue-700 text-white rounded-xl">Save Zone</button>
                  </div>
                </form>
              )}

              {activeModal === 'applyLeave' && (
                <form onSubmit={handleApplyLeave} className="space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-sm">Apply for Leave</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-1">Leave Type</label>
                      <select value={leaveForm.type} onChange={(e) => setLeaveForm({ ...leaveForm, type: e.target.value })} className="w-full p-2 border rounded-xl">
                        <option value="CL">Casual Leave (CL)</option>
                        <option value="PL">Privilege Leave (PL)</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Days</label>
                      <input type="number" min={1} max={5} value={leaveForm.days} onChange={(e) => setLeaveForm({ ...leaveForm, days: e.target.value })} className="w-full p-2 border rounded-xl" />
                    </div>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Reason</label>
                    <input type="text" value={leaveForm.reason} onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })} className="w-full p-2 border rounded-xl" />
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
                    <h3 className="font-bold text-sm">Submit Expense Claim</h3>
                    <button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4 text-slate-400" /></button>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Category</label>
                    <select value={claimForm.category} onChange={(e) => setClaimForm({ ...claimForm, category: e.target.value })} className="w-full p-2 border rounded-xl">
                      {(INITIAL_DATA.expenseCategories || []).map((cat) => (
                        <option key={cat.code} value={cat.code}>{cat.code} — {cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Description</label>
                    <input type="text" value={claimForm.desc} onChange={(e) => setClaimForm({ ...claimForm, desc: e.target.value })} className="w-full p-2 border rounded-xl" />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Amount (₹)</label>
                    <input type="number" value={claimForm.amt} onChange={(e) => setClaimForm({ ...claimForm, amt: e.target.value })} className="w-full p-2 border rounded-xl" />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 font-semibold bg-amber-600 text-white rounded-xl">Submit Claim</button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== TOAST NOTIFICATION ==================== */}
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