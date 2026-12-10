export const HRM_TABS = [
  { id: 'onboarding', step: '01', label: 'Onboarding & Profiles', sub: '360° Profiles, ID & Visiting Cards' },
  { id: 'attendance', step: '02', label: 'Time Check-In / Out', sub: 'Exact-Second Shift & Late Marks' },
  { id: 'timesheet', step: '03', label: 'Daily Work & Timesheet', sub: 'Completed vs Pending & Excel' },
  { id: 'ess', step: '04', label: 'Leaves & Expenses', sub: 'Leave Approvals & Claims' },
  { id: 'payroll', step: '05', label: 'Payroll & Tax/PF', sub: 'Pro-Rata Salary & Loan EMI' },
  { id: 'clientVisits', step: '06', label: 'Client Visits (100m)', sub: 'Field Visits & Travel Claims' },
  { id: 'events', step: '07', label: 'Events & Wishes', sub: 'Birthdays & Anniversaries' },
  { id: 'loans', step: '08', label: 'Employee Loans & EMI', sub: 'EMI Calc & Payroll Sync' },
];

export const CRM_TABS = [
  { id: 'crmDashboard', step: '01', label: 'CRM & Tax Dashboard', sub: 'Receivables, Payables & Reminders' },
  { id: 'pipeline', step: '02', label: 'Govt & Private Leads', sub: 'State-Wise Pipeline & Status' },
  { id: 'socialLeads', step: '03', label: 'FB, Insta, WA & Gmail', sub: 'Social Lead Ads & Cloud API' },
  { id: 'projects', step: '04', label: 'Work Orders & Profit/Loss', sub: 'Tender, Docs, Overtime & Margin' },
  { id: 'renewals', step: '05', label: 'Renewals & Certifications', sub: 'STQC, SSL, Server & Reminders' },
  { id: 'presales', step: '06', label: 'Pre-Sales & Quotations', sub: '3 Products & 18% GST Quotes' },
];

export const ACCOUNTS_TABS = [
  { id: 'invoices', step: '01', label: 'Work Order Profit & Loss', sub: 'Manpower, Overtime & Margin' },
  { id: 'salesPurchase', step: '02', label: 'Sales, Purchase & Dues', sub: 'Receivable, Payable & Expenses' },
  { id: 'cashBook', step: '03', label: 'Cash Book Ledger', sub: 'Debit, Credit, Transfer & Bal' },
  { id: 'bankStatement', step: '04', label: 'Bank Statement & BRS', sub: 'Bank In/Out & Pending Dues' },
  { id: 'assets', step: '05', label: 'Assets & PDF Bill OCR', sub: 'Laptop Warranty & Claude OCR' },
  { id: 'compliance', step: '06', label: 'GST, TDS, TCS & ITR', sub: 'GSTR-2B/3B, PF, ESI & PT' },
];

export const INDIAN_STATES = [
  'Maharashtra',
  'Gujarat',
  'Karnataka',
  'Delhi NCR',
  'Telangana',
  'Tamil Nadu',
  'Madhya Pradesh',
  'Rajasthan',
];

export const WORK_CATEGORIES = [
  '1) Issue of Smart ID Cards',
  '2) Biometric Attendance Setup',
  '3) Enterprise ERP & HRMS Rollout',
  '4) Cloud Hosting & SSL Security',
  '5) STQC & Compliance Audit',
  '6) Custom Web & Portal Development',
];

export const CRM_PIPELINE_STAGES = [
  'Lead',
  'Pre-Sales',
  'Proposal',
  'Won',
  'Ongoing Project',
  'Delivery',
  'Closed',
];

export const STAGE_DEPARTMENT_MAP = {
  Lead: 'Sales Department',
  'Pre-Sales': 'Pre-Sales & Product Demos',
  Proposal: 'Sales & Commercials',
  Won: 'Management Sign-Off',
  'Ongoing Project': 'IT & Field Delivery Team',
  Delivery: 'QA & Client Handover',
  Closed: 'Accounts & AMC Support',
};

export const LOAN_POLICIES = [
  { type: 'Emergency Medical Loan', maxAmount: 100000, annualInterestPct: 0, maxMonths: 12 },
  { type: 'Personal / Family Milestone Loan', maxAmount: 150000, annualInterestPct: 4, maxMonths: 18 },
  { type: 'Two-Wheeler / Commute Loan', maxAmount: 80000, annualInterestPct: 5, maxMonths: 24 },
  { type: 'Short-Term Salary Advance', maxAmount: 30000, annualInterestPct: 0, maxMonths: 3 },
];