import React, { useState, useMemo, useEffect } from 'react';
import { PortalContext } from './PortalContext';
import { CRM_PIPELINE_STAGES, STAGE_DEPARTMENT_MAP, LOAN_POLICIES } from '../constants/tabs';

const DEFAULT_EMPLOYEES = [
  {
    id: 'ADM-01', loginId: 'ADM-01', empId: 'ADM-01', name: 'Gaurav Sir', title: 'Super Admin / Director',
    department: 'Management', team: 'Executive Leadership Board', employmentType: 'Full-Time', experience: '11.5 Yrs',
    hourlyRate: 1200, monthlySalary: 150000, initials: 'GS', isAdminOrHr: true,
    phone: '+91 98210 33412', email: 'gaurav@tibeallianz.com', address: 'Sector 14, Sanpada, Navi Mumbai',
    dob: '1988-06-15', marriageAnniversary: '2016-12-09', joiningDate: '2018-04-01', bloodGroup: 'O+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 7, casual: 8, earned: 18, compOff: 2, event: 2, paid: 37, lop: 0 },
  },
  {
    id: 'HR-01', loginId: 'HR-01', empId: 'HR-01', name: 'Ananya Sharma', title: 'HR Manager',
    department: 'HR Department', team: 'PeopleOS & Talent Ops', employmentType: 'Full-Time', experience: '6.0 Yrs',
    hourlyRate: 650, monthlySalary: 72000, initials: 'AS', isAdminOrHr: true,
    phone: '+91 98331 55019', email: 'ananya.hr@tibeallianz.com', address: 'Sector 19, Kharghar, Navi Mumbai',
    dob: '1994-05-10', marriageAnniversary: '2020-11-22', joiningDate: '2023-03-01', bloodGroup: 'AB+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 6, casual: 7, earned: 15, compOff: 1, event: 2, paid: 31, lop: 0 },
  },
  {
    id: 'SLS-01', loginId: 'SLS-01', empId: 'SLS-01', name: 'Rohit Verma', title: 'Sales Head',
    department: 'Sales Department', team: 'Enterprise B2B Sales & Pre-Sales', employmentType: 'Full-Time', experience: '7.8 Yrs',
    hourlyRate: 700, monthlySalary: 78000, initials: 'RV', isAdminOrHr: true,
    phone: '+91 99204 61822', email: 'rohit.sales@tibeallianz.com', address: 'Powai, Mumbai',
    dob: '1993-09-18', marriageAnniversary: '2021-02-14', joiningDate: '2022-08-10', bloodGroup: 'B+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 6, casual: 7, earned: 14, compOff: 2, event: 2, paid: 31, lop: 0 },
  },
  {
    id: 'FIN-01', loginId: 'FIN-01', empId: 'FIN-01', name: 'Priya Nair', title: 'Accounts Manager',
    department: 'Accounts Department', team: 'Finance, GST & Payroll', employmentType: 'Full-Time', experience: '7.2 Yrs',
    hourlyRate: 750, monthlySalary: 80000, initials: 'PN', isAdminOrHr: true,
    phone: '+91 98209 55110', email: 'priya.accounts@tibeallianz.com', address: 'Sector 11, CBD Belapur, Navi Mumbai',
    dob: '1992-11-02', marriageAnniversary: '2019-04-20', joiningDate: '2022-01-15', bloodGroup: 'A-',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 6, casual: 7, earned: 16, compOff: 1, event: 2, paid: 32, lop: 0 },
  },
  {
    id: 'EMP-101', loginId: 'EMP-101', empId: 'EMP-101', name: 'Sumit Gopanwar', title: 'IT Developer Intern',
    department: 'IT Department', team: 'Core HRMS & ERP Web Squad', employmentType: 'Internship (Full-Time)', experience: '0.8 Yrs',
    hourlyRate: 350, monthlySalary: 25000, initials: 'SG', isAdminOrHr: false,
    phone: '+91 98201 44120', email: 'sumit.gopanwar@tibeallianz.com', address: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai',
    dob: '2002-08-24', marriageAnniversary: '', joiningDate: '2026-11-15', bloodGroup: 'O+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: false, esi: false, pt: false, tds: false },
    leaveBalances: { sick: 5, casual: 6, earned: 5, compOff: 2, event: 1, paid: 19, lop: 0 },
  },
  {
    id: 'EMP-102', loginId: 'EMP-102', empId: 'EMP-102', name: 'Divya Devre', title: 'IT Developer Intern',
    department: 'IT Department', team: 'Core HRMS & ERP Web Squad', employmentType: 'Internship (Full-Time)', experience: '0.5 Yrs',
    hourlyRate: 350, monthlySalary: 25000, initials: 'DD', isAdminOrHr: false,
    phone: '+91 98192 77310', email: 'divya.devre@tibeallianz.com', address: 'Sector 12, Vashi, Navi Mumbai',
    dob: '2003-04-14', marriageAnniversary: '', joiningDate: '2026-11-18', bloodGroup: 'B+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: false, esi: false, pt: false, tds: false },
    leaveBalances: { sick: 4, casual: 6, earned: 4, compOff: 1, event: 1, paid: 16, lop: 0 },
  },
  {
    id: 'EMP-103', loginId: 'EMP-103', empId: 'EMP-103', name: 'Urmil Ruia', title: 'IT Developer Intern',
    department: 'IT Department', team: 'Core HRMS & ERP Web Squad', employmentType: 'Internship (Full-Time)', experience: '0.5 Yrs',
    hourlyRate: 350, monthlySalary: 25000, initials: 'UR', isAdminOrHr: false,
    phone: '+91 97690 22198', email: 'urmil.ruia@tibeallianz.com', address: 'Sector 20, Nerul West, Navi Mumbai',
    dob: '2002-12-09', marriageAnniversary: '', joiningDate: '2026-11-18', bloodGroup: 'A+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: false, esi: false, pt: false, tds: false },
    leaveBalances: { sick: 4, casual: 5, earned: 4, compOff: 1, event: 1, paid: 15, lop: 1 },
  },
  {
    id: 'EMP-104', loginId: 'EMP-104', empId: 'EMP-104', name: 'Rohan Kulkarni', title: 'Field Visit & Operations Exec',
    department: 'Field Operations', team: 'MMR Client Visit & Demo Squad', employmentType: 'Full-Time', experience: '4.5 Yrs',
    hourlyRate: 500, monthlySalary: 58000, initials: 'RK', isAdminOrHr: false,
    phone: '+91 98192 77310', email: 'rohan.kulkarni@tibeallianz.com', address: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai',
    dob: '1995-12-09', marriageAnniversary: '2021-12-11', joiningDate: '2023-12-09', bloodGroup: 'B+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'None (Field Shift)',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 5, casual: 6, earned: 12, compOff: 3, event: 2, paid: 28, lop: 0 },
  },
  {
    id: 'EMP-105', loginId: 'EMP-105', empId: 'EMP-105', name: 'Siddharth Rao', title: 'Operations & Client Deployment Lead',
    department: 'Field Operations', team: 'Enterprise Operations & UAT', employmentType: 'Full-Time', experience: '5.2 Yrs',
    hourlyRate: 550, monthlySalary: 64000, initials: 'SR', isAdminOrHr: false,
    phone: '+91 98209 55110', email: 'siddharth.rao@tibeallianz.com', address: 'Ghansoli, Navi Mumbai',
    dob: '1994-07-22', marriageAnniversary: '2022-05-14', joiningDate: '2024-03-10', bloodGroup: 'O+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'None (Field Shift)',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 6, casual: 7, earned: 14, compOff: 2, event: 2, paid: 31, lop: 0 },
  },
];

const INITIAL_PRESALES_PRODUCTS = [
  {
    id: 'PROD-01',
    name: 'TIBE PeopleOS — Complete HRMS & Payroll Suite',
    category: 'HR Tech SaaS Product',
    startingPrice: 280000,
    salesLeads: ['Rohit Verma', 'Rohan Kulkarni'],
    activeProspects: ['DataPro Retail Systems', 'Apex Logistics Mumbai'],
    pitchStatus: 'Live Product Demo Ready',
    highlights: '360° ID/Visiting Cards, Optional EPF/ESI/PT/TDS Payroll, Attendance & Loans',
  },
  {
    id: 'PROD-02',
    name: 'TIBE FieldPulse — 100m Geo-Fence & Expense Tracker',
    category: 'Field Force Mobility Product',
    startingPrice: 195000,
    salesLeads: ['Rohit Verma', 'Siddharth Rao'],
    activeProspects: ['TechMatrix India Pvt Ltd', 'Metro Pharma Distributors'],
    pitchStatus: 'POC & Field Trial Active',
    highlights: '100m Radius Client Check-In, Multi-Mode Travel (Train/Metro/Rapido/Auto) & ₹500 Food Cap',
  },
  {
    id: 'PROD-03',
    name: 'TIBE 360° Enterprise ERP (HRMS + CRM + 18% GST)',
    category: 'Flagship All-in-One ERP',
    startingPrice: 650000,
    salesLeads: ['Gaurav Sir', 'Rohit Verma'],
    activeProspects: ['Vidarbha Agro & Infra (Nagpur)', 'Novatech Solutions Pvt Ltd'],
    pitchStatus: 'Nagpur Adhiveshan Flagship Pitch',
    highlights: 'Unified HRMS Timesheets ↔ 7-Stage CRM Pipeline ↔ Project Profit & GST Ledger',
  },
];

const INITIAL_LINKED_DEALS = [
  {
    id: 'PRJ-101',
    company: 'Novatech Solutions Pvt Ltd',
    title: 'Enterprise ERP & HRMS Portal',
    productName: 'TIBE 360° Enterprise ERP (HRMS + CRM + 18% GST)',
    stage: 'Ongoing Project',
    value: 650000,
    owner: 'Rohit Verma',
    progress: 75,
    estimatedHours: 60,
    nextFollowUpDate: '10 Dec 2026, 11:30 AM',
    followUpTask: 'Milestone 2 UAT Demo & Sign-Off with Novatech CTO',
    processAhead: 'Complete QA sign-off → Move to Delivery → Raise Milestone 2 GST Invoice',
    docs: { workOrder: true, agreement: true, uatReport: false, completionCert: false },
    assignedEmployees: ['Sumit Gopanwar', 'Divya Devre', 'Siddharth Rao'],
    history: [
      { time: '01 Dec, 10:00 AM', stage: 'Lead', dept: 'Sales Department', note: 'Inbound inquiry captured by Rohit Verma.' },
      { time: '02 Dec, 03:15 PM', stage: 'Pre-Sales', dept: 'Pre-Sales & Product Demos', note: 'Scoped TIBE 360° Enterprise ERP.' },
      { time: '04 Dec, 11:30 AM', stage: 'Proposal', dept: 'Sales & Commercials', note: 'Submitted ₹6,50,000 commercial quotation.' },
      { time: '05 Dec, 05:00 PM', stage: 'Won', dept: 'Management Sign-Off', note: 'PO signed; handed over to IT & Operations.' },
      { time: '08 Dec, 10:30 AM', stage: 'Ongoing Project', dept: 'IT & Field Delivery Team', note: 'Sprint 2 modules & payroll integration underway.' },
    ],
  },
  {
    id: 'PRJ-102',
    company: 'TechMatrix India Pvt Ltd',
    title: 'Mobile Field Attendance & Geo-Fence App',
    productName: 'TIBE FieldPulse — 100m Geo-Fence & Expense Tracker',
    stage: 'Delivery',
    value: 480000,
    owner: 'Rohan Kulkarni',
    progress: 92,
    estimatedHours: 45,
    nextFollowUpDate: '09 Dec 2026, 04:00 PM',
    followUpTask: 'On-site Thane plant handover & final acceptance certificate',
    processAhead: 'Final sign-off tomorrow → Close project → Transition to Annual AMC',
    docs: { workOrder: true, agreement: true, uatReport: true, completionCert: false },
    assignedEmployees: ['Urmil Ruia', 'Rohan Kulkarni', 'Siddharth Rao'],
    history: [
      { time: '28 Nov, 11:00 AM', stage: 'Lead', dept: 'Sales Department', note: 'Field demo requested in Thane.' },
      { time: '30 Nov, 02:00 PM', stage: 'Pre-Sales', dept: 'Pre-Sales & Product Demos', note: 'FieldPulse 100m geo-fence POC verified.' },
      { time: '02 Dec, 04:00 PM', stage: 'Won', dept: 'Management Sign-Off', note: 'Deal won at ₹4,80,000.' },
      { time: '08 Dec, 09:45 AM', stage: 'Delivery', dept: 'QA & Client Handover', note: 'UAT signed off; final handover scheduled.' },
    ],
  },
  {
    id: 'PRJ-103',
    company: 'Vidarbha Agro & Infra (Nagpur)',
    title: 'Multi-Branch ERP Rollout (12 Units)',
    productName: 'TIBE 360° Enterprise ERP (HRMS + CRM + 18% GST)',
    stage: 'Proposal',
    value: 950000,
    owner: 'Gaurav Sir',
    progress: 40,
    estimatedHours: 80,
    nextFollowUpDate: '09 Dec 2026, 02:30 PM',
    followUpTask: 'Follow up with Managing Director on ₹9.5L + GST quotation',
    processAhead: 'Close commercial negotiation → Move to Won → Kickoff Nagpur branch setup',
    docs: { workOrder: false, agreement: false, uatReport: false, completionCert: false },
    assignedEmployees: ['Sumit Gopanwar', 'Rohit Verma'],
    history: [
      { time: '05 Dec, 03:00 PM', stage: 'Lead', dept: 'Sales Department', note: 'Executive lead from Nagpur Adhiveshan.' },
      { time: '06 Dec, 12:15 PM', stage: 'Pre-Sales', dept: 'Pre-Sales & Product Demos', note: 'Multi-branch ERP architecture demonstrated.' },
      { time: '08 Dec, 10:15 AM', stage: 'Proposal', dept: 'Sales & Commercials', note: 'Formal ₹9.5L quotation shared; follow-up set.' },
    ],
  },
  {
    id: 'PRJ-104',
    company: 'DataPro Retail Systems',
    title: 'PeopleOS Payroll & Compliance Automation',
    productName: 'TIBE PeopleOS — Complete HRMS & Payroll Suite',
    stage: 'Pre-Sales',
    value: 360000,
    owner: 'Rohit Verma',
    progress: 25,
    estimatedHours: 35,
    nextFollowUpDate: '10 Dec 2026, 03:00 PM',
    followUpTask: 'Live product demo of optional EPF/ESI/PT/TDS payroll engine',
    processAhead: 'Complete product demo → Generate formal quotation → Move to Proposal',
    docs: { workOrder: false, agreement: false, uatReport: false, completionCert: false },
    assignedEmployees: ['Divya Devre', 'Rohit Verma'],
    history: [
      { time: '07 Dec, 11:20 AM', stage: 'Lead', dept: 'Sales Department', note: 'Inbound inquiry for 150-employee payroll.' },
      { time: '08 Dec, 11:00 AM', stage: 'Pre-Sales', dept: 'Pre-Sales & Product Demos', note: 'Assigned PeopleOS product demo deck & sandbox.' },
    ],
  },
  {
    id: 'PRJ-105',
    company: 'Apex Logistics & Warehousing Pvt Ltd',
    title: 'Warehouse Workforce & Fleet Tracking ERP',
    productName: 'TIBE FieldPulse — 100m Geo-Fence & Expense Tracker',
    stage: 'Ongoing Project',
    value: 540000,
    owner: 'Rohan Kulkarni',
    progress: 55,
    estimatedHours: 50,
    nextFollowUpDate: '11 Dec 2026, 12:00 PM',
    followUpTask: 'Review Bhiwandi warehouse check-in logs with Operations Head',
    processAhead: 'Finish field biometric sync → Move to Delivery → Raise 50% milestone bill',
    docs: { workOrder: true, agreement: true, uatReport: false, completionCert: false },
    assignedEmployees: ['Urmil Ruia', 'Rohan Kulkarni'],
    history: [
      { time: '01 Dec, 02:00 PM', stage: 'Lead', dept: 'Sales Department', note: 'Field visit conducted by Rohan Kulkarni.' },
      { time: '03 Dec, 04:30 PM', stage: 'Won', dept: 'Management Sign-Off', note: 'Signed ₹5.4L annual contract.' },
      { time: '07 Dec, 10:00 AM', stage: 'Ongoing Project', dept: 'IT & Field Delivery Team', note: 'Warehouse geo-fencing & API sync active.' },
    ],
  },
];

const INITIAL_TIMESHEETS = [
  { id: 'TS-101', empId: 'EMP-101', employee: 'Sumit Gopanwar', dept: 'IT Department', date: '08 Dec 2026', dayGroup: 'Today (Tue, 08 Dec)', projectId: 'PRJ-101', project: 'Enterprise ERP & HRMS Portal', hours: 5.0, tasks: 'Built HR Insights Dashboard pie chart, calendar, and linked CRM follow-up pipeline.' },
  { id: 'TS-102', empId: 'EMP-102', employee: 'Divya Devre', dept: 'IT Department', date: '08 Dec 2026', dayGroup: 'Today (Tue, 08 Dec)', projectId: 'PRJ-101', project: 'Enterprise ERP & HRMS Portal', hours: 4.5, tasks: 'Configured PeopleOS payroll deductions (EPF/ESI/PT/TDS) & printable payslip UI.' },
  { id: 'TS-103', empId: 'EMP-103', employee: 'Urmil Ruia', dept: 'IT Department', date: '08 Dec 2026', dayGroup: 'Today (Tue, 08 Dec)', projectId: 'PRJ-102', project: 'Mobile Field Attendance & Geo-Fence App', hours: 6.0, tasks: 'Completed Thane UAT verification and tested 100m client check-in logs.' },
  { id: 'TS-104', empId: 'EMP-104', employee: 'Rohan Kulkarni', dept: 'Field Operations', date: '08 Dec 2026', dayGroup: 'Today (Tue, 08 Dec)', projectId: 'PRJ-105', project: 'Warehouse Workforce & Fleet Tracking ERP', hours: 5.5, tasks: 'On-site client visit at Bhiwandi & Kopar Khairane Sec 18 for field demo.' },
  { id: 'TS-105', empId: 'EMP-105', employee: 'Siddharth Rao', dept: 'Field Operations', date: '07 Dec 2026', dayGroup: 'Yesterday (Mon, 07 Dec)', projectId: 'PRJ-102', project: 'Mobile Field Attendance & Geo-Fence App', hours: 7.0, tasks: 'Deployed production server build and trained client operations supervisors.' },
  { id: 'TS-106', empId: 'SLS-01', employee: 'Rohit Verma', dept: 'Sales Department', date: '08 Dec 2026', dayGroup: 'Today (Tue, 08 Dec)', projectId: 'PRJ-103', project: 'Multi-Branch ERP Rollout (12 Units)', hours: 4.0, tasks: 'Prepared ₹9.5L commercial quotation and scheduled follow-up with Vidarbha Agro.' },
];

const INITIAL_CLIENT_SITES = [
  { id: 'SITE-04', clientCompany: 'TIBE Client Hub — Kopar Khairane Sec 18 (Room 471)', locationName: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai 400709', radiusMeters: 100 },
  { id: 'SITE-01', clientCompany: 'Novatech Solutions Pvt Ltd', locationName: 'BKC Corporate Park, Bandra East, Mumbai', radiusMeters: 100 },
  { id: 'SITE-02', clientCompany: 'TechMatrix India Pvt Ltd', locationName: 'Wagle Industrial Estate, Thane West', radiusMeters: 100 },
  { id: 'SITE-03', clientCompany: 'Apex Logistics & Warehousing Pvt Ltd', locationName: 'Bhiwandi Logistics Park, Thane', radiusMeters: 100 },
];

const INITIAL_CLIENT_VISITS = [
  {
    id: 'CV-201', empId: 'EMP-105', employee: 'Siddharth Rao', clientCompany: 'TechMatrix India Pvt Ltd',
    locationName: 'Wagle Industrial Estate, Thane West', purpose: 'ERP Server Deployment & UAT Sign-Off',
    checkInTime: '10:15 AM', checkOutTime: '01:40 PM', distanceM: 22,
    travelMode: 'Train + Rapido', route: 'Kopar Khairane → Thane Wagle Estate', paymentMode: 'UPI', receiptAttached: true,
    expenseSummary: 'Train + Rapido (Kopar Khairane → Thane = ₹140) + Food ₹320 + Print ₹45 [UPI • Receipt ✓]', status: 'Completed',
  },
  {
    id: 'CV-202', empId: 'EMP-104', employee: 'Rohan Kulkarni', clientCompany: 'Apex Logistics & Warehousing Pvt Ltd',
    locationName: 'Bhiwandi Logistics Park, Thane', purpose: 'Warehouse Geo-Fence Walkthrough & Agreement Printing',
    checkInTime: '11:05 AM', checkOutTime: '03:20 PM', distanceM: 19,
    travelMode: 'Metro + Auto', route: 'Vashi → Bhiwandi Logistics Park', paymentMode: 'UPI', receiptAttached: true,
    expenseSummary: 'Metro + Auto (Vashi → Bhiwandi = ₹185) + Food ₹210 + Print ₹80 [UPI • Receipt ✓]', status: 'Completed',
  },
];

const INITIAL_PETTY_CASH_ADVANCES = [
  {
    id: 'ADV-2026-01',
    date: '04 Dec 2026',
    empId: 'EMP-104',
    employee: 'Rohan Kulkarni',
    projectId: 'PRJ-105',
    projectName: 'Warehouse Workforce & Fleet Tracking ERP',
    purpose: 'Client field visits, agreement printing & on-site logistics',
    advanceGiven: 10000,
    settledAmount: 3250,
    remainingBalance: 6750,
    paymentMode: 'UPI Transfer',
    status: 'Active Advance',
  },
  {
    id: 'ADV-2026-02',
    date: '06 Dec 2026',
    empId: 'EMP-105',
    employee: 'Siddharth Rao',
    projectId: 'PRJ-102',
    projectName: 'Mobile Field Attendance & Geo-Fence App',
    purpose: 'Thane UAT deployment & client training travel float',
    advanceGiven: 8000,
    settledAmount: 4850,
    remainingBalance: 3150,
    paymentMode: 'Cash Float',
    status: 'Active Advance',
  },
];

const INITIAL_LOANS = [
  { id: 'LN-2026-01', empId: 'EMP-104', employee: 'Rohan Kulkarni', department: 'Field Operations', loanType: 'Two-Wheeler / Commute Loan', principalAmount: 60000, interestRatePct: 5, tenureMonths: 12, monthlyEmi: 5250, paidInstallments: 4, remainingBalance: 42000, reason: 'Two-wheeler for client site visits', status: 'Active' },
  { id: 'LN-2026-02', empId: 'EMP-105', employee: 'Siddharth Rao', department: 'Field Operations', loanType: 'Emergency Medical Loan', principalAmount: 45000, interestRatePct: 0, tenureMonths: 9, monthlyEmi: 5000, paidInstallments: 3, remainingBalance: 30000, reason: 'Family medical treatment (0% interest)', status: 'Active' },
  { id: 'LN-2026-03', empId: 'EMP-102', employee: 'Divya Devre', department: 'IT Department', loanType: 'Short-Term Salary Advance', principalAmount: 15000, interestRatePct: 0, tenureMonths: 3, monthlyEmi: 5000, paidInstallments: 0, remainingBalance: 15000, reason: 'Laptop RAM & SSD upgrade', status: 'Pending Approval' },
];

const INITIAL_REQUESTS = [
  { id: 1, category: 'Client Meetings & Food', type: 'Client Visit Expense (Food > ₹500 Approval)', empId: 'EMP-104', employee: 'Rohan Kulkarni', detail: 'Kopar Khairane Sec 18 (Room 471) • Train + Auto (₹145) + Food ₹620 [UPI • Receipt ✓ | EXCEEDS ₹500 LIMIT]', amount: 765, foodOverLimit: true, paymentMode: 'UPI', receiptAttached: true, status: 'Pending Approval' },
  { id: 2, category: 'Leave', type: 'Casual Leave', empId: 'EMP-102', employee: 'Divya Devre', detail: '1 Day (11 Dec 2026) — University Exam Documentation', amount: 0, foodOverLimit: false, status: 'Pending Approval' },
];

const INITIAL_ESTIMATES = [
  { id: 'EST-2026-041', client: 'Vidarbha Agro & Infra (Nagpur)', title: 'Multi-Branch ERP Rollout (12 Units)', baseAmount: 950000, gstAmount: 171000, totalAmount: 1121000, validUntil: '25 Dec 2026', nextFollowUp: '09 Dec 2026', status: 'Sent to Client' },
  { id: 'EST-2026-042', client: 'DataPro Retail Systems', title: 'PeopleOS Payroll & Compliance Automation', baseAmount: 360000, gstAmount: 64800, totalAmount: 424800, validUntil: '22 Dec 2026', nextFollowUp: '10 Dec 2026', status: 'Draft Ready' },
];

const INITIAL_TICKETS = [
  { id: 'TKT-108', client: 'Novatech Solutions Pvt Ltd', subject: 'Custom 18% GST Summary Export & Role Access', priority: 'High', assignedTo: 'Sumit Gopanwar', slaDue: 'Today, 06:30 PM', status: 'In Progress' },
  { id: 'TKT-109', client: 'TechMatrix India Pvt Ltd', subject: 'Configure 100m Geo-Fence Radius for Thane Plant', priority: 'Medium', assignedTo: 'Siddharth Rao', slaDue: '09 Dec 2026', status: 'Open' },
];

const INITIAL_AMC = [
  { id: 'AMC-01', client: 'Novatech Solutions Pvt Ltd', service: 'Annual ERP Cloud Hosting & Wildcard SSL', renewalDate: '18 Dec 2026', amount: 145000, alert: 'Due in 10 Days' },
  { id: 'AMC-02', client: 'TechMatrix India Pvt Ltd', service: '24x7 Priority SLA & DB Backup', renewalDate: '28 Dec 2026', amount: 96000, alert: 'Due in 20 Days' },
];

const INITIAL_COMPLIANCE = [
  { code: 'GSTR-3B', name: 'Monthly GST Output Liability & Input Tax Credit', dueDate: '20 Dec 2026', amount: 86186, status: 'Ready to File' },
  { code: 'EPF', name: 'Employees Provident Fund (12% on Opt-In Staff)', dueDate: '15 Dec 2026', amount: 44640, status: 'Ready to File' },
  { code: 'ESIC', name: 'Employees State Insurance (0.75% + 3.25%)', dueDate: '15 Dec 2026', amount: 6400, status: 'Compliant' },
  { code: 'PT-MH', name: 'Maharashtra Professional Tax (₹200/emp)', dueDate: '15 Dec 2026', amount: 1200, status: 'Compliant' },
  { code: 'TDS', name: 'Income Tax TDS (Sec 192 / 194J & 2% Client TDS)', dueDate: '07 Jan 2027', amount: 30609, status: 'Scheduled' },
];

const INITIAL_INVOICES = [
  {
    id: 'INV-2026-101',
    projectId: 'PRJ-101',
    projectName: 'Enterprise ERP & HRMS Portal',
    client: 'Novatech Solutions Pvt Ltd',
    base: 275424,
    gst: 49576,
    tdsDeducted: 5509,
    total: 325000,
    netReceivable: 319491,
    paidAmount: 319491,
    utrRef: 'NEFT-HDFC-901122',
    status: 'Paid',
    date: '05 Dec 2026',
  },
  {
    id: 'INV-2026-102',
    projectId: 'PRJ-102',
    projectName: 'Mobile Field Attendance & Geo-Fence App',
    client: 'TechMatrix India Pvt Ltd',
    base: 203390,
    gst: 36610,
    tdsDeducted: 4068,
    total: 240000,
    netReceivable: 235932,
    paidAmount: 120000,
    utrRef: 'PART-RTGS-44210',
    status: 'Partial',
    date: '07 Dec 2026',
  },
  {
    id: 'INV-2026-103',
    projectId: 'PRJ-105',
    projectName: 'Warehouse Workforce & Fleet Tracking ERP',
    client: 'Apex Logistics & Warehousing Pvt Ltd',
    base: 228814,
    gst: 41186,
    tdsDeducted: 0,
    total: 270000,
    netReceivable: 270000,
    paidAmount: 270000,
    utrRef: 'NEFT-ICICI-773019',
    status: 'Paid',
    date: '06 Dec 2026',
  },
];

function useLocalState(key, fallback) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [key, state]);
  return [state, setState];
}

export function PortalProvider({ children }) {
  const [activeLoginId, setActiveLoginId] = useLocalState('tibe_v18_user', 'ADM-01');
  const [isSignedOut, setIsSignedOut] = useState(false);
  const [activeSuite, setActiveSuite] = useLocalState('tibe_v18_suite', 'hrms');
  const [subTab, setSubTab] = useLocalState('tibe_v18_tab', 'insights');

  const [employees, setEmployees] = useLocalState('tibe_v18_emps', DEFAULT_EMPLOYEES);
  const [attendanceRecords, setAttendanceRecords] = useLocalState('tibe_v18_att', {
    'EMP-101': { isCheckedIn: true, checkInTime: '09:30:14 AM', checkOutTime: null },
  });
  const [timesheetEntries, setTimesheetEntries] = useLocalState('tibe_v18_ts', INITIAL_TIMESHEETS);
  const [clientSites] = useLocalState('tibe_v18_sites', INITIAL_CLIENT_SITES);
  const [clientVisitLogs, setClientVisitLogs] = useLocalState('tibe_v18_visits', INITIAL_CLIENT_VISITS);
  const [activeVisitsMap, setActiveVisitsMap] = useLocalState('tibe_v18_active_visits', {});
  const [pettyCashAdvances, setPettyCashAdvances] = useLocalState('tibe_v18_advances', INITIAL_PETTY_CASH_ADVANCES);
  const [loansList, setLoansList] = useLocalState('tibe_v18_loans', INITIAL_LOANS);
  const [hrRequests, setHrRequests] = useLocalState('tibe_v18_reqs', INITIAL_REQUESTS);
  const [wishedIds, setWishedIds] = useLocalState('tibe_v18_wished', []);

  // CRM & Pre-Sales States
  const [preSalesProducts, setPreSalesProducts] = useLocalState('tibe_v18_presales', INITIAL_PRESALES_PRODUCTS);
  const [deals, setDeals] = useLocalState('tibe_v18_deals', INITIAL_LINKED_DEALS);
  const [estimates, setEstimates] = useLocalState('tibe_v18_estimates', INITIAL_ESTIMATES);
  const [tickets, setTickets] = useLocalState('tibe_v18_tickets', INITIAL_TICKETS);
  const [amcRenewals] = useState(INITIAL_AMC);

  // Accounts States
  const [invoices, setInvoices] = useLocalState('tibe_v18_inv', INITIAL_INVOICES);
  const [complianceList, setComplianceList] = useLocalState('tibe_v18_comp', INITIAL_COMPLIANCE);
  const [accountPayouts, setAccountPayouts] = useLocalState('tibe_v18_payouts', [
    { id: 'PAY-01', empId: 'EMP-105', category: 'HRMS Client Visit Claim', desc: 'Siddharth Rao — TechMatrix Thane (Train + Rapido + Food)', amount: 505, status: 'Paid' },
    { id: 'PAY-02', empId: 'EMP-104', category: 'Field Travel & Printing', desc: 'Rohan Kulkarni — Apex Logistics Bhiwandi (Metro + Auto + Print)', amount: 475, status: 'Pending Payout' },
  ]);

  const [selectedDealDrawer, setSelectedDealDrawer] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  const currentUser = useMemo(
    () => employees.find((u) => u.loginId === activeLoginId) || employees[0],
    [employees, activeLoginId]
  );

  // 1. Passwordless User Switcher
  const switchUser = (loginId) => {
    const target = employees.find((u) => u.loginId === loginId);
    if (!target) return;
    setActiveLoginId(target.loginId);
    setIsSignedOut(false);
    if (activeSuite === 'hrms') {
      setSubTab(target.isAdminOrHr ? 'insights' : 'attendance');
    }
    triggerToast(`Logged in as ${target.name} (${target.title})`);
  };

  // 2. HRMS Exact-Second Check-In / Check-Out
  const currentUserAttendance = attendanceRecords[currentUser.empId] || {
    isCheckedIn: false,
    checkInTime: null,
    checkOutTime: null,
  };

  const handleCheckIn = () => {
    const exactTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setAttendanceRecords((prev) => ({
      ...prev,
      [currentUser.empId]: { isCheckedIn: true, checkInTime: exactTime, checkOutTime: null },
    }));
    triggerToast(`${currentUser.name} Checked In at ${exactTime}`);
  };

  const handleCheckOut = () => {
    const exactTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setAttendanceRecords((prev) => ({
      ...prev,
      [currentUser.empId]: { ...currentUserAttendance, isCheckedIn: false, checkOutTime: exactTime },
    }));
    triggerToast(`${currentUser.name} Checked Out at ${exactTime}`);
  };

  // 3. HRMS Daily Task Sheet -> Auto-Links to CRM & Accounts
  const logDailyWork = ({ projectId, customSpecialProject, clientName, hours, tasks }) => {
    const hrs = Math.max(0.5, Number(hours) || 1);
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let resolvedProjectId = projectId;
    let resolvedProjectName = '';

    if (projectId === '__NEW_SPECIAL__' && customSpecialProject?.trim()) {
      const newProjId = `PRJ-${101 + deals.length}`;
      resolvedProjectId = newProjId;
      resolvedProjectName = customSpecialProject.trim();
      setDeals((prev) => [
        {
          id: newProjId,
          company: clientName?.trim() || 'Special Client Initiative',
          title: resolvedProjectName,
          productName: 'Custom Enterprise Solution',
          stage: 'Ongoing Project',
          value: 500000,
          owner: currentUser.name,
          progress: 20,
          estimatedHours: 60,
          nextFollowUpDate: '12 Dec 2026, 11:00 AM',
          followUpTask: 'Sprint 1 review & client feedback',
          processAhead: 'Deliver prototype → Move to Delivery → Raise GST Invoice',
          docs: { workOrder: true, agreement: false, uatReport: false, completionCert: false },
          assignedEmployees: [currentUser.name],
          history: [
            {
              time: `08 Dec, ${nowTime}`,
              stage: 'Ongoing Project',
              dept: currentUser.department,
              note: `Special project started by ${currentUser.name} (${hrs}h).`,
            },
          ],
        },
        ...prev,
      ]);
    } else {
      const existing = deals.find((d) => d.id === projectId) || deals[0];
      resolvedProjectId = existing.id;
      resolvedProjectName = existing.title;
      setDeals((prev) =>
        prev.map((d) => {
          if (d.id !== existing.id) return d;
          const already = (d.assignedEmployees || []).includes(currentUser.name);
          return {
            ...d,
            assignedEmployees: already ? d.assignedEmployees : [...(d.assignedEmployees || []), currentUser.name],
            history: [
              {
                time: `08 Dec, ${nowTime}`,
                stage: d.stage,
                dept: currentUser.department,
                note: `${currentUser.name} worked ${hrs}h: "${tasks.trim()}"`,
              },
              ...(d.history || []),
            ],
          };
        })
      );
    }

    setTimesheetEntries((prev) => [
      {
        id: `TS-${Date.now()}`,
        empId: currentUser.empId,
        employee: currentUser.name,
        dept: currentUser.department,
        date: '08 Dec 2026',
        dayGroup: 'Today (Tue, 08 Dec)',
        projectId: resolvedProjectId,
        project: resolvedProjectName,
        hours: hrs,
        tasks: tasks.trim(),
      },
      ...prev,
    ]);
    triggerToast(`Logged ${hrs}h on "${resolvedProjectName}" — synced to CRM & Accounts!`);
  };

  // 4. Employee Profiles & Statutory Flags
  const createEmployeeProfile = (payload) => {
    const newId = `EMP-${101 + employees.length}`;
    const newEmp = {
      id: newId,
      loginId: newId,
      empId: newId,
      name: payload.name.trim(),
      title: payload.title,
      department: payload.department,
      team: payload.team || 'Core Operations',
      employmentType: payload.employmentType || 'Full-Time',
      experience: payload.experience || '2.0 Yrs',
      hourlyRate: Math.round((Number(payload.monthlySalary) || 30000) / 160),
      monthlySalary: Number(payload.monthlySalary) || 30000,
      initials: payload.name.trim().split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2),
      isAdminOrHr: false,
      phone: payload.phone || '+91 98200 11223',
      email: `${payload.name.trim().toLowerCase().replace(/\s+/g, '.')}@tibeallianz.com`,
      address: payload.address || 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai 400709',
      dob: payload.dob || '1999-12-09',
      marriageAnniversary: payload.marriageAnniversary || '',
      joiningDate: payload.joiningDate || '2026-12-08',
      bloodGroup: payload.bloodGroup || 'O+',
      workingDays: 'Mon – Sat',
      weeklyOff: 'Sunday',
      halfDay: 'Saturday',
      statutoryFlags: payload.statutoryFlags || { epf: false, esi: false, pt: false, tds: false },
      leaveBalances: { sick: 6, casual: 6, earned: 12, compOff: 0, event: 2, paid: 26, lop: 0 },
    };
    setEmployees((prev) => [newEmp, ...prev]);
    triggerToast(`Created 360° profile for ${newEmp.name} (${newEmp.empId})!`);
  };

  const updateEmployeeStatutoryFlags = (empId, flags) => {
    setEmployees((prev) => prev.map((e) => (e.empId === empId ? { ...e, statutoryFlags: flags } : e)));
    triggerToast('Updated employee EPF / ESI / PT / TDS settings!');
  };

  // 5. Multi-Mode Client Visits (Train, Metro, Auto, Rapido, Bike, Cab + Route + UPI/Cash + Receipt)
  const checkInClientVisit = (siteId, purpose) => {
    const site = clientSites.find((s) => s.id === siteId) || clientSites[0];
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const visit = {
      id: `CV-${Date.now()}`,
      empId: currentUser.empId,
      employee: currentUser.name,
      clientCompany: site.clientCompany,
      locationName: site.locationName,
      purpose: purpose || 'Client Meeting',
      checkInTime: now,
      checkOutTime: 'Active On-Site',
      distanceM: 18,
      expenseSummary: 'Pending Check-Out',
      status: 'Checked In (On-Site)',
    };
    setActiveVisitsMap((prev) => ({ ...prev, [currentUser.empId]: visit }));
    setClientVisitLogs((prev) => [visit, ...prev]);
    triggerToast(`Checked In at ${site.clientCompany} (18m inside 100m zone)!`);
  };

  const checkOutClientVisit = ({
    travelMode = 'Train + Auto',
    route = 'Kopar Khairane → Client Site',
    travelAmount = 0,
    foodAmount = 0,
    printingAmount = 0,
    paymentMode = 'UPI',
    receiptAttached = true,
    submitClaim = true,
  }) => {
    const active = activeVisitsMap[currentUser.empId];
    if (!active) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const tAmt = Number(travelAmount) || 0;
    const fAmt = Number(foodAmount) || 0;
    const pAmt = Number(printingAmount) || 0;
    const total = tAmt + fAmt + pAmt;
    const over500 = fAmt > 500;
    const missingCashReceipt = paymentMode === 'Cash' && !receiptAttached;

    const flagsText = [
      `${paymentMode}`,
      receiptAttached ? 'Receipt ✓' : 'No Receipt',
      over500 ? '>₹500 Approval' : '',
    ]
      .filter(Boolean)
      .join(' • ');

    const expText =
      submitClaim && total > 0
        ? `${travelMode} (${route} = ₹${tAmt}) + Food ₹${fAmt}${pAmt > 0 ? ` + Print ₹${pAmt}` : ''} [${flagsText}]`
        : 'No expense claimed';

    setClientVisitLogs((prev) =>
      prev.map((v) =>
        v.id === active.id
          ? { ...v, checkOutTime: now, travelMode, route, paymentMode, receiptAttached, expenseSummary: expText, status: 'Completed' }
          : v
      )
    );

    if (submitClaim && total > 0) {
      setHrRequests((prev) => [
        {
          id: Date.now(),
          category: 'Client Meetings & Travel',
          type: over500
            ? 'Client Visit Claim (Food > ₹500 Approval)'
            : missingCashReceipt
            ? 'Client Visit Claim (Cash Without Receipt)'
            : 'Client Visit Claim',
          empId: currentUser.empId,
          employee: currentUser.name,
          detail: `${active.clientCompany} • ${expText}`,
          amount: total,
          foodOverLimit: over500 || missingCashReceipt,
          paymentMode,
          receiptAttached,
          status: 'Pending Approval',
        },
        ...prev,
      ]);
    }

    setActiveVisitsMap((prev) => {
      const copy = { ...prev };
      delete copy[currentUser.empId];
      return copy;
    });
    triggerToast(
      over500
        ? 'Checked Out! Food > ₹500 sent for HR/Director approval.'
        : missingCashReceipt
        ? 'Checked Out! Cash claim flagged for receipt verification.'
        : 'Checked Out & multi-mode travel claim submitted!'
    );
  };

  // 6. Petty Cash & Employee Project Advance Actions
  const issuePettyCashAdvance = ({ empId, projectId, advanceAmount, paymentMode, purpose }) => {
    const emp = employees.find((e) => e.empId === empId) || employees[0];
    const proj = deals.find((d) => d.id === projectId) || deals[0];
    const amt = Math.max(500, Number(advanceAmount) || 5000);

    const newAdv = {
      id: `ADV-2026-0${pettyCashAdvances.length + 1}`,
      date: '08 Dec 2026',
      empId: emp.empId,
      employee: emp.name,
      projectId: proj.id,
      projectName: proj.title,
      purpose: purpose?.trim() || 'Client site travel & operational float',
      advanceGiven: amt,
      settledAmount: 0,
      remainingBalance: amt,
      paymentMode: paymentMode || 'UPI Transfer',
      status: 'Active Advance',
    };
    setPettyCashAdvances((prev) => [newAdv, ...prev]);
    triggerToast(`Issued ₹${amt.toLocaleString('en-IN')} advance to ${emp.name} (${newAdv.id})!`);
  };

  const settlePayoutFromAdvance = (payoutId) => {
    const payout = accountPayouts.find((p) => p.id === payoutId);
    if (!payout) return;
    const amt = Number(payout.amount) || 0;

    const matchingAdv =
      pettyCashAdvances.find((a) => a.empId === payout.empId && a.remainingBalance >= amt) ||
      pettyCashAdvances.find((a) => a.remainingBalance >= amt);

    if (!matchingAdv) {
      triggerToast('No active advance with enough balance—use Disburse Bank/UPI instead.');
      return;
    }

    setPettyCashAdvances((prev) =>
      prev.map((a) => {
        if (a.id !== matchingAdv.id) return a;
        const nextRem = Math.max(0, a.remainingBalance - amt);
        return {
          ...a,
          settledAmount: a.settledAmount + amt,
          remainingBalance: nextRem,
          status: nextRem === 0 ? 'Fully Settled' : 'Active Advance',
        };
      })
    );

    setAccountPayouts((prev) =>
      prev.map((p) => (p.id === payoutId ? { ...p, status: `Adjusted vs ${matchingAdv.id}` } : p))
    );
    triggerToast(`Adjusted ₹${amt.toLocaleString('en-IN')} against ${matchingAdv.employee}'s advance (${matchingAdv.id})!`);
  };

  // 7. Expenses, Leaves & Loans
  const submitExpenseOrLeave = (item) => {
    setHrRequests((prev) => [{ id: Date.now(), status: 'Pending Approval', ...item }, ...prev]);
    triggerToast(`${item.type} submitted!`);
  };

  const approveHrRequest = (reqId) => {
    const target = hrRequests.find((r) => r.id === reqId);
    setHrRequests((prev) => prev.map((r) => (r.id === reqId ? { ...r, status: 'Approved' } : r)));
    if (target && Number(target.amount) > 0) {
      setAccountPayouts((prev) => [
        {
          id: `PAY-${Date.now()}`,
          empId: target.empId,
          category: target.category,
          desc: `${target.employee} — ${target.detail}`,
          amount: Number(target.amount),
          status: 'Pending Payout',
        },
        ...prev,
      ]);
    }
    triggerToast('Approved & synced to Accounts Payouts!');
  };

  const applyForLoan = ({ loanType, principalAmount, tenureMonths, reason }) => {
    const policy = LOAN_POLICIES.find((p) => p.type === loanType) || LOAN_POLICIES[0];
    const P = Number(principalAmount) || 25000;
    const months = Number(tenureMonths) || 6;
    const totalRepayable = P + Math.round(P * (policy.annualInterestPct / 100) * (months / 12));
    const monthlyEmi = Math.round(totalRepayable / months);
    const isAdmin = currentUser.isAdminOrHr;

    const newLoan = {
      id: `LN-2026-0${loansList.length + 1}`,
      empId: currentUser.empId,
      employee: currentUser.name,
      department: currentUser.department,
      loanType,
      principalAmount: P,
      interestRatePct: policy.annualInterestPct,
      tenureMonths: months,
      monthlyEmi,
      paidInstallments: 0,
      remainingBalance: totalRepayable,
      reason: reason || 'Employee financial assistance',
      status: isAdmin ? 'Active' : 'Pending Approval',
    };
    setLoansList((prev) => [newLoan, ...prev]);
    if (isAdmin) {
      setAccountPayouts((prev) => [
        {
          id: `PAY-${Date.now()}`,
          empId: newLoan.empId,
          category: 'Employee Loan Disbursal',
          desc: `${newLoan.employee} — ${newLoan.loanType} (${newLoan.id})`,
          amount: P,
          status: 'Pending Payout',
        },
        ...prev,
      ]);
    }
    triggerToast(isAdmin ? `Loan ${newLoan.id} sanctioned & queued in Accounts!` : `Loan application ${newLoan.id} submitted!`);
  };

  const approveLoan = (loanId) => {
    const ln = loansList.find((l) => l.id === loanId);
    setLoansList((prev) => prev.map((l) => (l.id === loanId ? { ...l, status: 'Active' } : l)));
    if (ln) {
      setAccountPayouts((prev) => [
        {
          id: `PAY-${Date.now()}`,
          empId: ln.empId,
          category: 'Employee Loan Disbursal',
          desc: `${ln.employee} — ${ln.loanType} (${ln.id})`,
          amount: ln.principalAmount,
          status: 'Pending Payout',
        },
        ...prev,
      ]);
    }
    triggerToast(`Loan ${loanId} approved & queued in Accounts!`);
  };

  const deductLoanEmi = (loanId) => {
    setLoansList((prev) =>
      prev.map((l) => {
        if (l.id !== loanId) return l;
        const nextBal = Math.max(0, l.remainingBalance - l.monthlyEmi);
        return {
          ...l,
          paidInstallments: Math.min(l.tenureMonths, l.paidInstallments + 1),
          remainingBalance: nextBal,
          status: nextBal === 0 ? 'Closed (Paid)' : 'Active',
        };
      })
    );
    triggerToast(`Monthly EMI deducted for ${loanId}!`);
  };

  const sendCelebrationWish = (uid, name) => {
    setWishedIds((prev) => [...prev, uid]);
    triggerToast(`AI Celebration Wish sent to ${name}!`);
  };

  // 8. CRM & Pre-Sales Actions (Including 4-Document Compliance Checklist)
  const advanceDealStage = (dealId, stepDelta = 1) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d;
        const currIdx = CRM_PIPELINE_STAGES.indexOf(d.stage);
        const nextIdx = Math.min(CRM_PIPELINE_STAGES.length - 1, Math.max(0, currIdx + stepDelta));
        if (nextIdx === currIdx) return d;
        const nextStage = CRM_PIPELINE_STAGES[nextIdx];
        const dept = STAGE_DEPARTMENT_MAP[nextStage] || 'Operations';
        const updated = {
          ...d,
          stage: nextStage,
          history: [
            {
              time: `08 Dec, ${nowTime}`,
              stage: nextStage,
              dept,
              note: `Transitioned to "${nextStage}" by ${currentUser.name} (${dept}).`,
            },
            ...(d.history || []),
          ],
        };
        if (selectedDealDrawer?.id === dealId) setSelectedDealDrawer(updated);
        triggerToast(`${d.company} moved to ${nextStage}`);
        return updated;
      })
    );
  };

  const updateDealFollowUp = (dealId, { nextFollowUpDate, followUpTask, processAhead }) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d;
        const updated = {
          ...d,
          nextFollowUpDate: nextFollowUpDate || d.nextFollowUpDate,
          followUpTask: followUpTask || d.followUpTask,
          processAhead: processAhead || d.processAhead,
          history: [
            {
              time: `08 Dec, ${nowTime}`,
              stage: d.stage,
              dept: currentUser.department,
              note: `Follow-up scheduled (${nextFollowUpDate}): ${followUpTask} | Next: ${processAhead}`,
            },
            ...(d.history || []),
          ],
        };
        if (selectedDealDrawer?.id === dealId) setSelectedDealDrawer(updated);
        return updated;
      })
    );
    triggerToast('Updated follow-up schedule & next process!');
  };

  const toggleProjectDocument = (projectId, docKey) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== projectId) return d;
        const currentDocs = d.docs || { workOrder: true, agreement: false, uatReport: false, completionCert: false };
        return {
          ...d,
          docs: { ...currentDocs, [docKey]: !currentDocs[docKey] },
        };
      })
    );
    triggerToast('Updated Work Order document compliance status!');
  };

  const createNewDeal = ({
    company,
    title,
    productName,
    value,
    stage,
    nextFollowUpDate,
    followUpTask,
    processAhead,
  }) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const initialStage = stage || 'Lead';
    setDeals((prev) => [
      {
        id: `PRJ-${101 + prev.length}`,
        company: company.trim(),
        title: title.trim(),
        productName: productName || 'TIBE 360° Enterprise ERP (HRMS + CRM + 18% GST)',
        stage: initialStage,
        value: Number(value) || 400000,
        owner: currentUser.name,
        progress: 15,
        estimatedHours: 50,
        nextFollowUpDate: nextFollowUpDate || '11 Dec 2026, 11:00 AM',
        followUpTask: followUpTask || 'Product discovery & requirement demo',
        processAhead: processAhead || 'Complete demo → Send 18% GST Quotation → Close deal',
        docs: { workOrder: false, agreement: false, uatReport: false, completionCert: false },
        assignedEmployees: [currentUser.name],
        history: [
          {
            time: `08 Dec, ${nowTime}`,
            stage: initialStage,
            dept: STAGE_DEPARTMENT_MAP[initialStage] || 'Sales Department',
            note: `Created by ${currentUser.name}.`,
          },
        ],
      },
      ...prev,
    ]);
    triggerToast(`Added "${company}" to CRM (${initialStage})!`);
  };

  const createEstimate = ({ client, title, baseAmount, validUntil }) => {
    const base = Number(baseAmount) || 200000;
    const gst = Math.round(base * 0.18);
    setEstimates((prev) => [
      {
        id: `EST-2026-0${41 + prev.length}`,
        client: client.trim(),
        title: title.trim(),
        baseAmount: base,
        gstAmount: gst,
        totalAmount: base + gst,
        validUntil: validUntil || '30 Dec 2026',
        nextFollowUp: '10 Dec 2026',
        status: 'Sent to Client',
      },
      ...prev,
    ]);
    triggerToast(`Created GST Quotation for ${client}!`);
  };

  const convertEstimateToDeal = (estId) => {
    const est = estimates.find((e) => e.id === estId);
    if (!est || est.status === 'Converted to Deal') return;
    setEstimates((prev) => prev.map((e) => (e.id === estId ? { ...e, status: 'Converted to Deal' } : e)));
    createNewDeal({ company: est.client, title: est.title, value: est.baseAmount, stage: 'Proposal' });
  };

  const signOffProjectMilestone = (projectId) => {
    const proj = deals.find((d) => d.id === projectId);
    if (!proj) return;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setDeals((prev) =>
      prev.map((d) =>
        d.id === projectId
          ? {
              ...d,
              progress: Math.min(100, (d.progress || 50) + 25),
              history: [
                {
                  time: `08 Dec, ${nowTime}`,
                  stage: d.stage,
                  dept: 'Accounts & Billing',
                  note: `Milestone signed off by ${currentUser.name}; auto-generated 18% GST invoice.`,
                },
                ...(d.history || []),
              ],
            }
          : d
      )
    );
    const base = Math.round((proj.value || 400000) * 0.4);
    const gst = Math.round(base * 0.18);
    const tdsDeducted = Math.round(base * 0.02);
    const total = base + gst;
    setInvoices((prev) => [
      {
        id: `INV-2026-${101 + prev.length}`,
        projectId: proj.id,
        projectName: `${proj.title} (Milestone Billing)`,
        client: proj.company,
        base,
        gst,
        tdsDeducted,
        total,
        netReceivable: total - tdsDeducted,
        paidAmount: 0,
        utrRef: '',
        status: 'Unpaid',
        date: '08 Dec 2026',
      },
      ...prev,
    ]);
    triggerToast(`Milestone signed off! Auto-created 18% GST + 2% TDS invoice in Accounts.`);
  };

  const createTicket = ({ client, subject, priority, assignedTo }) => {
    setTickets((prev) => [
      {
        id: `TKT-${108 + prev.length}`,
        client,
        subject,
        priority: priority || 'Medium',
        assignedTo: assignedTo || 'Sumit Gopanwar',
        slaDue: 'Tomorrow, 05:00 PM',
        status: 'Open',
      },
      ...prev,
    ]);
    triggerToast(`Support ticket logged for ${client}!`);
  };

  const resolveTicket = (ticketId) => {
    setTickets((prev) => prev.map((t) => (t.id === ticketId ? { ...t, status: 'Resolved' } : t)));
    triggerToast(`Ticket ${ticketId} marked Resolved!`);
  };

  // 9. Accounts Manpower, Hours, Tasks & Billing Ledger (With 2% TDS Math)
  const linkedProjectLedger = useMemo(() => {
    return deals.map((proj) => {
      const logs = timesheetEntries.filter((t) => t.projectId === proj.id || t.project === proj.title);
      const totalHours = logs.reduce((sum, t) => sum + Number(t.hours || 0), 0);
      const hrmsEmployeeCost = logs.reduce((sum, t) => {
        const emp = employees.find((u) => u.empId === t.empId);
        return sum + Number(t.hours || 0) * (emp?.hourlyRate || 400);
      }, 0);

      const activeStaffSet = new Set([
        ...(proj.assignedEmployees || []),
        ...logs.map((l) => l.employee),
      ]);
      const manpowerCount = activeStaffSet.size;

      const projInvoices = invoices.filter((inv) => inv.projectId === proj.id);
      const totalInvoiced = projInvoices.reduce((sum, i) => sum + Number(i.total || 0), 0);
      const paymentsReceived = projInvoices.reduce((sum, i) => sum + Number(i.paidAmount || 0), 0);
      const pendingBalance = Math.max(0, totalInvoiced - paymentsReceived);

      return {
        ...proj,
        manpowerCount,
        manpowerNames: Array.from(activeStaffSet),
        taskBreakdown: logs,
        totalHours,
        hrmsEmployeeCost,
        totalInvoiced,
        paymentsReceived,
        pendingBalance,
        netProjectMargin: paymentsReceived - hrmsEmployeeCost,
      };
    });
  }, [deals, timesheetEntries, invoices, employees]);

  const createProjectInvoice = ({ projectId, baseAmount, paidAmount, tdsApplicable = false }) => {
    const proj = deals.find((d) => d.id === projectId) || deals[0];
    const base = Number(baseAmount) || 100000;
    const gst = Math.round(base * 0.18);
    const tdsDeducted = tdsApplicable ? Math.round(base * 0.02) : 0;
    const total = base + gst;
    const netReceivable = total - tdsDeducted;
    const paid = Math.min(netReceivable, Number(paidAmount) || 0);

    setInvoices((prev) => [
      {
        id: `INV-2026-${101 + prev.length}`,
        projectId: proj.id,
        projectName: proj.title,
        client: proj.company,
        base,
        gst,
        tdsDeducted,
        total,
        netReceivable,
        paidAmount: paid,
        utrRef: paid >= netReceivable ? 'NEFT-INIT-SETTLED' : '',
        status: paid >= netReceivable ? 'Paid' : paid > 0 ? 'Partial' : 'Unpaid',
        date: '08 Dec 2026',
      },
      ...prev,
    ]);

    if (tdsDeducted > 0) {
      setComplianceList((prev) =>
        prev.map((c) =>
          c.code === 'TDS' ? { ...c, amount: Number(c.amount || 0) + tdsDeducted } : c
        )
      );
    }

    triggerToast(
      tdsDeducted > 0
        ? `Created 18% GST Invoice (2% TDS ₹${tdsDeducted.toLocaleString('en-IN')} logged to Compliance)!`
        : `Created 18% GST Invoice for ${proj.company}!`
    );
  };

  const recordFullPayment = (invoiceId, utrRef = 'NEFT-HDFC-884120') => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        const targetCollect = inv.netReceivable ?? inv.total;
        return {
          ...inv,
          paidAmount: targetCollect,
          utrRef,
          status: 'Paid',
        };
      })
    );
    triggerToast(`Payment settled for ${invoiceId} (Ref: ${utrRef})!`);
  };

  const disburseAccountPayout = (payoutId) => {
    setAccountPayouts((prev) => prev.map((p) => (p.id === payoutId ? { ...p, status: 'Paid' } : p)));
    triggerToast(`Disbursed payout ${payoutId}!`);
  };

  const fileComplianceChallan = (code) => {
    setComplianceList((prev) => prev.map((c) => (c.code === code ? { ...c, status: 'Compliant' } : c)));
    triggerToast(`${code} statutory challan filed & marked Compliant!`);
  };

  const resetDemoStorage = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <PortalContext.Provider
      value={{
        users: employees,
        employees,
        currentUser,
        isSignedOut,
        setIsSignedOut,
        switchUser,
        activeSuite,
        setActiveSuite,
        subTab,
        setSubTab,
        currentUserAttendance,
        handleCheckIn,
        handleCheckOut,
        timesheetEntries,
        logDailyWork,
        createEmployeeProfile,
        updateEmployeeStatutoryFlags,
        clientSites,
        clientVisitLogs,
        activeUserVisit: activeVisitsMap[currentUser.empId] || null,
        checkInClientVisit,
        checkOutClientVisit,
        pettyCashAdvances,
        issuePettyCashAdvance,
        settlePayoutFromAdvance,
        loansList,
        applyForLoan,
        approveLoan,
        deductLoanEmi,
        hrRequests,
        submitExpenseOrLeave,
        approveHrRequest,
        wishedIds,
        sendCelebrationWish,
        preSalesProducts,
        setPreSalesProducts,
        deals,
        advanceDealStage,
        updateDealFollowUp,
        toggleProjectDocument,
        createNewDeal,
        selectedDealDrawer,
        setSelectedDealDrawer,
        estimates,
        createEstimate,
        convertEstimateToDeal,
        signOffProjectMilestone,
        tickets,
        createTicket,
        resolveTicket,
        amcRenewals,
        invoices,
        linkedProjectLedger,
        createProjectInvoice,
        recordFullPayment,
        accountPayouts,
        disburseAccountPayout,
        complianceList,
        fileComplianceChallan,
        resetDemoStorage,
        toastMsg,
        triggerToast,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}