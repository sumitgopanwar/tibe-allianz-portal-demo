export const HRM_TABS = [
  { id: 'insights', step: '00', label: 'HR Insights Dashboard', sub: 'Overview, Pie Chart & Calendar' },
  { id: 'attendance', step: '01', label: 'Check-In & Daily Sheet', sub: 'Exact Time & Task Log' },
  { id: 'timesheet', step: '02', label: 'Daily / Weekly Register', sub: 'Linked to CRM Projects' },
  { id: 'onboarding', step: '03', label: 'Profiles & Onboarding', sub: '9 Staff • 360° ID/Visiting Cards' },
  { id: 'payroll', step: '04', label: 'Payroll & Tax/PF', sub: 'Optional EPF/ESI/PT/TDS' },
  { id: 'clientVisits', step: '05', label: 'Client Visits (100m)', sub: 'Field Ops & Travel Claims' },
  { id: 'events', step: '06', label: 'Events & Wishes', sub: 'Birthdays & Anniversaries' },
  { id: 'ess', step: '07', label: 'Expenses & Leaves', sub: '₹500 Food Cap & Leaves' },
  { id: 'loans', step: '08', label: 'Employee Loans & EMI', sub: 'EMI Calc & Payroll Sync' },
];

export const CRM_TABS = [
  { id: 'pipeline', step: '01', label: '5-Client Lifecycle Pipeline', sub: 'Follow-Ups & Process Ahead' },
  { id: 'presales', step: '02', label: 'Pre-Sales Product Hub', sub: '3 Products & Sales Team Pitch' },
  { id: 'projects', step: '03', label: 'Ongoing Projects & Team', sub: 'Interns, Field Ops & Milestones' },
  { id: 'estimates', step: '04', label: 'Quotations & Proposals', sub: '18% GST Quotes & Follow-Up' },
  { id: 'tickets', step: '05', label: 'Support Tickets & AMC', sub: 'SLA Helpdesk & Renewals' },
];

export const ACCOUNTS_TABS = [
  { id: 'invoices', step: '01', label: 'Project Manpower & Billing', sub: 'Headcount, Hours, Tasks & Margin' },
  { id: 'expenses', step: '02', label: 'HRMS Claims & Loan Payouts', sub: 'Approved Disbursals' },
  { id: 'compliance', step: '03', label: 'GST & Statutory Filings', sub: '18% GST, EPF, ESIC, PT, TDS' },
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