import {
  Briefcase,
  IndianRupee,
  ShieldCheck,
  Clock,
  Receipt,
  ClipboardList,
  FilePlus,
  Ticket,
  FolderKanban,
  UserCog,
  MapPin,
  Landmark,
  UserCheck,
  Wallet,
  Cake,
} from 'lucide-react';

export const HRM_ADMIN_TABS = [
  { id: 'onboarding', step: '01', label: '360° Profiles & Cards', sub: '29 Staff • ID & Visiting Cards', icon: UserCog, accent: 'text-indigo-600 bg-indigo-50' },
  { id: 'attendance', step: '02', label: 'Attendance & Late SMS', sub: '94/100 Present • Late Alerts', icon: UserCheck, accent: 'text-emerald-600 bg-emerald-50' },
  { id: 'payroll', step: '03', label: 'Payroll & Slips (Tax/PF)', sub: 'Optional EPF/ESI/PT/TDS', icon: Wallet, accent: 'text-purple-600 bg-purple-50' },
  { id: 'clientVisits', step: '04', label: 'Client Visits (100m)', sub: 'Room 471 Sec 18 & Alerts', icon: MapPin, accent: 'text-rose-600 bg-rose-50' },
  { id: 'timesheet', step: '05', label: 'Daily & Weekly Reports', sub: 'Pending Task SMS Alerts', icon: ClipboardList, accent: 'text-blue-600 bg-blue-50' },
  { id: 'events', step: '06', label: 'Events & Celebrations', sub: 'Birthdays & Anniversaries', icon: Cake, accent: 'text-pink-600 bg-pink-50' },
  { id: 'ess', step: '07', label: 'Expenses & Leaves', sub: '₹500 Food Cap & Leaves', icon: Receipt, accent: 'text-amber-600 bg-amber-50' },
  { id: 'loans', step: '08', label: 'Employee Loans & EMI', sub: 'Sanction & Payroll EMI', icon: Landmark, accent: 'text-teal-600 bg-teal-50' },
];

export const HRM_EMPLOYEE_TABS = [
  { id: 'profile', step: '01', label: 'My 360° Profile & Cards', sub: 'ID, Visiting Card, Leaves & Pay', icon: UserCog, accent: 'text-indigo-600 bg-indigo-50' },
  { id: 'attendance', step: '02', label: 'Daily & Monthly Attendance', sub: 'Shift Check-In & Present Today', icon: Clock, accent: 'text-blue-600 bg-blue-50' },
  { id: 'timesheet', step: '03', label: 'Daily & Weekly Task Report', sub: 'Log Tasks & Submit Weekly', icon: ClipboardList, accent: 'text-emerald-600 bg-emerald-50' },
  { id: 'events', step: '04', label: 'Events & Wishes', sub: 'Birthdays & Anniversaries', icon: Cake, accent: 'text-pink-600 bg-pink-50' },
  { id: 'clientVisits', step: '05', label: 'Client Visit Check-In/Out', sub: 'Room 471 Sec 18 & Claims', icon: MapPin, accent: 'text-rose-600 bg-rose-50' },
  { id: 'ess', step: '06', label: 'My Expenses & Leaves', sub: 'Client/Petrol/Food & All Leaves', icon: Receipt, accent: 'text-amber-600 bg-amber-50' },
  { id: 'loans', step: '07', label: 'My Loans & Salary Slip', sub: 'EMI Balance & Payslip PDF', icon: Landmark, accent: 'text-purple-600 bg-purple-50' },
];

export const CRM_TABS = [
  { id: 'pipeline', step: '01', label: 'Visual Sales Pipeline', sub: 'Kanban Deals & AI Win Score', icon: Briefcase, accent: 'text-blue-600 bg-blue-50' },
  { id: 'estimates', step: '02', label: 'Quotations & Estimates', sub: 'Proposals & 1-Click Convert', icon: FilePlus, accent: 'text-sky-600 bg-sky-50' },
  { id: 'projects', step: '03', label: 'IT Projects & Milestones', sub: 'Delivery & Auto GST Billing', icon: FolderKanban, accent: 'text-emerald-600 bg-emerald-50' },
  { id: 'tickets', step: '04', label: 'Support Tickets & AMC', sub: 'SLA Helpdesk & Renewals', icon: Ticket, accent: 'text-amber-600 bg-amber-50' },
];

export const ACCOUNTS_TABS = [
  { id: 'invoices', step: '01', label: 'GST Invoices & Billing', sub: '18% GST & Payment SMS Alerts', icon: IndianRupee, accent: 'text-blue-600 bg-blue-50' },
  { id: 'compliance', step: '02', label: 'Statutory Compliance', sub: 'EPF, ESIC, PT & TDS', icon: ShieldCheck, accent: 'text-emerald-600 bg-emerald-50' },
  { id: 'expenses', step: '03', label: 'Expenses & Loan Payouts', sub: 'HRMS Claims, Loans & Bills', icon: Receipt, accent: 'text-purple-600 bg-purple-50' },
];

