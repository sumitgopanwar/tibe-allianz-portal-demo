import React, { useState, useMemo, useEffect } from 'react';
import { PortalContext } from './PortalContext';
import { CRM_PIPELINE_STAGES, STAGE_DEPARTMENT_MAP, LOAN_POLICIES } from '../constants/tabs';

const DEFAULT_EMPLOYEES = [
  {
    id: 'ADM-01', loginId: 'ADM-01', password: 'tibe@2026', empId: 'ADM-01', name: 'Gaurav Tibe', title: 'Director / Super Admin',
    department: 'Management', team: 'Executive Leadership Board', employmentType: 'Full-Time', experience: '11.5 Yrs',
    hourlyRate: 1200, monthlySalary: 150000, initials: 'GT', isAdminOrHr: true, canManageProfiles: true, isDirector: true,
    phone: '+91 98210 33412', email: 'gaurav@tibeallianz.com', address: 'Sector 14, Sanpada, Navi Mumbai',
    dob: '1988-06-15', marriageAnniversary: '2016-12-09', joiningDate: '2018-04-01', bloodGroup: 'O+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 7, casual: 8, earned: 18, compOff: 2, event: 2, paid: 37, lop: 0 },
  },
  {
    id: 'HR-01', loginId: 'HR-01', password: 'hr@2026', empId: 'HR-01', name: 'Sanjana', title: 'HR Head',
    department: 'HR Department', team: 'PeopleOS & Talent Ops', employmentType: 'Full-Time', experience: '6.0 Yrs',
    hourlyRate: 650, monthlySalary: 72000, initials: 'SJ', isAdminOrHr: true, canManageProfiles: true, isDirector: false,
    phone: '+91 98331 55019', email: 'sanjana.hr@tibeallianz.com', address: 'Sector 19, Kharghar, Navi Mumbai',
    dob: '1994-05-10', marriageAnniversary: '2020-11-22', joiningDate: '2023-03-01', bloodGroup: 'AB+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 6, casual: 7, earned: 15, compOff: 1, event: 2, paid: 31, lop: 0 },
  },
  {
    id: 'FIN-01', loginId: 'FIN-01', password: 'acc@2026', empId: 'FIN-01', name: 'Namrata', title: 'Account Head',
    department: 'Accounts Department', team: 'Finance, GST & Payroll', employmentType: 'Full-Time', experience: '7.2 Yrs',
    hourlyRate: 750, monthlySalary: 80000, initials: 'NM', isAdminOrHr: true, canManageProfiles: true, isDirector: false,
    phone: '+91 98209 55110', email: 'namrata.accounts@tibeallianz.com', address: 'Sector 11, CBD Belapur, Navi Mumbai',
    dob: '1992-11-02', marriageAnniversary: '2019-04-20', joiningDate: '2022-01-15', bloodGroup: 'A-',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 6, casual: 7, earned: 16, compOff: 1, event: 2, paid: 32, lop: 0 },
  },
  {
    id: 'IT-01', loginId: 'IT-01', password: 'it@2026', empId: 'IT-01', name: 'Dinesh', title: 'IT Team Head',
    department: 'IT Department', team: 'Core HRMS & ERP Engineering', employmentType: 'Full-Time', experience: '7.8 Yrs',
    hourlyRate: 800, monthlySalary: 85000, initials: 'DN', isAdminOrHr: true, canManageProfiles: true, isDirector: false,
    phone: '+91 99204 61822', email: 'dinesh.it@tibeallianz.com', address: 'Powai, Mumbai',
    dob: '1993-09-18', marriageAnniversary: '2021-02-14', joiningDate: '2022-08-10', bloodGroup: 'B+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 6, casual: 7, earned: 14, compOff: 2, event: 2, paid: 31, lop: 0 },
  },
  {
    id: 'EMP-101', loginId: 'EMP-101', password: 'sumit@101', empId: 'EMP-101', name: 'Sumit', title: 'IT Developer Intern',
    department: 'IT Department', team: 'Core HRMS & ERP Web Squad', employmentType: 'Internship (Full-Time)', experience: '0.8 Yrs',
    hourlyRate: 350, monthlySalary: 25000, initials: 'SM', isAdminOrHr: false, canManageProfiles: false, isDirector: false,
    phone: '+91 98201 44120', email: 'sumit@tibeallianz.com', address: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai',
    dob: '2002-08-24', marriageAnniversary: '', joiningDate: '2026-11-15', bloodGroup: 'O+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: false, esi: false, pt: false, tds: false },
    leaveBalances: { sick: 5, casual: 6, earned: 5, compOff: 2, event: 1, paid: 19, lop: 0 },
  },
  {
    id: 'EMP-102', loginId: 'EMP-102', password: 'divya@102', empId: 'EMP-102', name: 'Divya', title: 'IT Developer Intern',
    department: 'IT Department', team: 'Core HRMS & ERP Web Squad', employmentType: 'Internship (Full-Time)', experience: '0.5 Yrs',
    hourlyRate: 350, monthlySalary: 25000, initials: 'DV', isAdminOrHr: false, canManageProfiles: false, isDirector: false,
    phone: '+91 98192 77310', email: 'divya@tibeallianz.com', address: 'Sector 12, Vashi, Navi Mumbai',
    dob: '2003-04-14', marriageAnniversary: '', joiningDate: '2026-11-18', bloodGroup: 'B+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: false, esi: false, pt: false, tds: false },
    leaveBalances: { sick: 4, casual: 6, earned: 4, compOff: 1, event: 1, paid: 16, lop: 0 },
  },
  {
    id: 'EMP-103', loginId: 'EMP-103', password: 'urmil@103', empId: 'EMP-103', name: 'Urmil', title: 'IT Developer Intern',
    department: 'IT Department', team: 'Core HRMS & ERP Web Squad', employmentType: 'Internship (Full-Time)', experience: '0.5 Yrs',
    hourlyRate: 350, monthlySalary: 25000, initials: 'UR', isAdminOrHr: false, canManageProfiles: false, isDirector: false,
    phone: '+91 97690 22198', email: 'urmil@tibeallianz.com', address: 'Sector 20, Nerul West, Navi Mumbai',
    dob: '2002-12-09', marriageAnniversary: '', joiningDate: '2026-11-18', bloodGroup: 'A+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'Saturday',
    statutoryFlags: { epf: false, esi: false, pt: false, tds: false },
    leaveBalances: { sick: 4, casual: 5, earned: 4, compOff: 1, event: 1, paid: 15, lop: 1 },
  },
  {
    id: 'EMP-104', loginId: 'EMP-104', password: 'rohit@104', empId: 'EMP-104', name: 'Rohit', title: 'Operation & Field Visit',
    department: 'Field Operations', team: 'MMR Client Visit & Operations Squad', employmentType: 'Full-Time', experience: '4.5 Yrs',
    hourlyRate: 500, monthlySalary: 58000, initials: 'RH', isAdminOrHr: false, canManageProfiles: false, isDirector: false,
    phone: '+91 98192 77310', email: 'rohit.ops@tibeallianz.com', address: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai',
    dob: '1995-12-09', marriageAnniversary: '2021-12-11', joiningDate: '2023-12-09', bloodGroup: 'B+',
    workingDays: 'Mon – Sat', weeklyOff: 'Sunday', halfDay: 'None (Field Shift)',
    statutoryFlags: { epf: true, esi: false, pt: true, tds: true },
    leaveBalances: { sick: 5, casual: 6, earned: 12, compOff: 3, event: 2, paid: 28, lop: 0 },
  },
];

const INITIAL_PRESALES_PRODUCTS = [
  {
    id: 'PROD-01',
    name: 'TIBE PeopleOS — Complete HRMS & Payroll Suite',
    category: 'HR Tech SaaS Product',
    startingPrice: 280000,
    salesLeads: ['Gaurav Tibe', 'Sanjana'],
    activeProspects: ['DataPro Retail Systems', 'Apex Logistics Mumbai'],
    pitchStatus: 'Live Product Demo Ready',
    highlights: '360° ID/Visiting Cards, Optional EPF/ESI/PT/TDS Payroll, Attendance & Loans',
  },
  {
    id: 'PROD-02',
    name: 'TIBE FieldPulse — 100m Geo-Fence & Expense Tracker',
    category: 'Field Force Mobility Product',
    startingPrice: 195000,
    salesLeads: ['Rohit', 'Dinesh'],
    activeProspects: ['TechMatrix India Pvt Ltd', 'Western Maritime Training Hub'],
    pitchStatus: 'POC & Field Trial Active',
    highlights: '100m Radius Client Check-In, Multi-Mode Travel (Train/Metro/Rapido/Auto) & ₹500 Food Cap',
  },
  {
    id: 'PROD-03',
    name: 'TIBE 360° Enterprise ERP (HRMS + CRM + 18% GST)',
    category: 'Flagship All-in-One ERP',
    startingPrice: 650000,
    salesLeads: ['Gaurav Tibe', 'Dinesh'],
    activeProspects: ['Vidarbha Agro & Infra (Nagpur)', 'Novatech Solutions Pvt Ltd'],
    pitchStatus: 'Flagship Enterprise Pitch',
    highlights: 'Unified HRMS Timesheets ↔ Govt/Private CRM Pipeline ↔ Work Order & Cash Book Sync',
  },
];

// 100% Safe Fictional Work Order & CRM Deals Data (Mapped to All Book1.xlsx Columns)
const INITIAL_LINKED_DEALS = [
  {
    id: 'PRJ-101',
    company: 'Novatech Solutions Pvt Ltd',
    title: 'Enterprise ERP & HRMS Portal',
    sector: 'Private',
    state: 'Maharashtra',
    location: 'BKC, Mumbai',
    workCategory: '3) Enterprise ERP & HRMS Rollout',
    activeStatus: 'Active',
    concernPerson: 'Dinesh',
    productName: 'TIBE 360° Enterprise ERP (HRMS + CRM + 18% GST)',
    stage: 'Ongoing Project',
    value: 650000,
    taxableValue: 550847,
    gstAmount: 99153,
    taxInvoiceNo: 'INV-2026-101',
    partPayment: '50% Received',
    tcsReceivable: 5508,
    tdsReceivable: 11017,
    securityAmt: 25000,
    totalReceivableAmt: 633475,
    balanceStatus: 'Active Milestone',
    startDate: '01 Dec 2026',
    finishDays: '45 Days',
    fileMode: 'Both (Red File + Digital)',
    requiredManpower: 4,
    overtimeHours: 6.5,
    owner: 'Dinesh',
    progress: 75,
    estimatedHours: 60,
    nextFollowUpDate: '10 Dec 2026, 11:30 AM',
    followUpTask: 'Milestone 2 UAT Demo & Sign-Off with Novatech CTO',
    processAhead: 'Complete QA sign-off → Move to Delivery → Raise Milestone 2 GST Invoice',
    docs: { workOrder: true, workCompletion: false, agreement: true, projectFile: true },
    assignedEmployees: ['Dinesh', 'Sumit', 'Divya'],
    history: [
      { time: '01 Dec, 10:00 AM', stage: 'Lead', dept: 'Management', note: 'Private sector inquiry captured by Gaurav Tibe.' },
      { time: '09 Dec, 10:30 AM', stage: 'Ongoing Project', dept: 'IT Department', note: 'Sprint 2 modules led by Dinesh, Sumit & Divya.' },
    ],
  },
  {
    id: 'PRJ-102',
    company: 'Western Maritime Training Institute',
    title: 'Smart ID Card & Biometric Attendance System',
    sector: 'Government',
    state: 'Maharashtra',
    location: 'Navi Mumbai',
    workCategory: '1) Issue of Smart ID Cards',
    activeStatus: 'Active',
    concernPerson: 'Rohit',
    productName: 'TIBE FieldPulse — 100m Geo-Fence & Expense Tracker',
    stage: 'Delivery',
    value: 240000,
    taxableValue: 203390,
    gstAmount: 36610,
    taxInvoiceNo: 'INV-2026-102',
    partPayment: 'Part Paid',
    tcsReceivable: 2034,
    tdsReceivable: 4068,
    securityAmt: 12000,
    totalReceivableAmt: 233898,
    balanceStatus: 'Part Pending',
    startDate: '15 Nov 2026',
    finishDays: '25 Days',
    fileMode: 'Physical Red File',
    requiredManpower: 3,
    overtimeHours: 4.0,
    owner: 'Rohit',
    progress: 92,
    estimatedHours: 45,
    nextFollowUpDate: '09 Dec 2026, 04:00 PM',
    followUpTask: 'Biometric terminal UAT sign-off & Work Completion Certificate',
    processAhead: 'Collect Work Completion Cert → Close Work Order → Release Security Deposit',
    docs: { workOrder: true, workCompletion: true, agreement: true, projectFile: true },
    assignedEmployees: ['Dinesh', 'Urmil', 'Rohit'],
    history: [
      { time: '15 Nov, 11:00 AM', stage: 'Won', dept: 'Management', note: 'Government tender awarded in Navi Mumbai.' },
      { time: '09 Dec, 09:45 AM', stage: 'Delivery', dept: 'Field Operations', note: 'Smart ID cards & biometric devices installed.' },
    ],
  },
  {
    id: 'PRJ-103',
    company: 'Gujarat Smart Port & Logistics Authority',
    title: 'Multi-Gate Biometric & Visitor ERP Rollout',
    sector: 'Government',
    state: 'Gujarat',
    location: 'Kandla, Gujarat',
    workCategory: '2) Biometric Attendance Setup',
    activeStatus: 'Active',
    concernPerson: 'Gaurav Tibe',
    productName: 'TIBE 360° Enterprise ERP (HRMS + CRM + 18% GST)',
    stage: 'Proposal',
    value: 950000,
    taxableValue: 805085,
    gstAmount: 144915,
    taxInvoiceNo: 'PRO-2026-041',
    partPayment: 'Awaiting PO',
    tcsReceivable: 8051,
    tdsReceivable: 16102,
    securityAmt: 47500,
    totalReceivableAmt: 925847,
    balanceStatus: 'Tender Bid Submitted',
    startDate: '15 Dec 2026',
    finishDays: '60 Days',
    fileMode: 'Digital PDF Only',
    requiredManpower: 5,
    overtimeHours: 0,
    owner: 'Gaurav Tibe',
    progress: 40,
    estimatedHours: 80,
    nextFollowUpDate: '10 Dec 2026, 02:30 PM',
    followUpTask: 'Technical & commercial bid review with Tender Committee',
    processAhead: 'Win tender → Sign Work Order → Mobilize Gujarat deployment squad',
    docs: { workOrder: false, workCompletion: false, agreement: false, projectFile: true },
    assignedEmployees: ['Gaurav Tibe', 'Sumit'],
    history: [
      { time: '05 Dec, 03:00 PM', stage: 'Proposal', dept: 'Management', note: 'Submitted ₹9.5L Govt tender quotation.' },
    ],
  },
  {
    id: 'PRJ-104',
    company: 'DataPro Retail Systems Pvt Ltd',
    title: 'PeopleOS Payroll & Compliance Automation',
    sector: 'Private',
    state: 'Karnataka',
    location: 'Bengaluru',
    workCategory: '3) Enterprise ERP & HRMS Rollout',
    activeStatus: 'Active',
    concernPerson: 'Sanjana',
    productName: 'TIBE PeopleOS — Complete HRMS & Payroll Suite',
    stage: 'Pre-Sales',
    value: 360000,
    taxableValue: 305085,
    gstAmount: 54915,
    taxInvoiceNo: 'EST-2026-042',
    partPayment: 'Pre-Sales Demo',
    tcsReceivable: 0,
    tdsReceivable: 6102,
    securityAmt: 0,
    totalReceivableAmt: 353898,
    balanceStatus: 'Demo Scheduled',
    startDate: '20 Dec 2026',
    finishDays: '30 Days',
    fileMode: 'Digital PDF Only',
    requiredManpower: 2,
    overtimeHours: 0,
    owner: 'Sanjana',
    progress: 25,
    estimatedHours: 35,
    nextFollowUpDate: '11 Dec 2026, 03:00 PM',
    followUpTask: 'Live product demo of optional EPF/ESI/PT/TDS payroll engine',
    processAhead: 'Complete product demo → Send 18% GST quote → Move to Proposal',
    docs: { workOrder: false, workCompletion: false, agreement: false, projectFile: false },
    assignedEmployees: ['Sanjana', 'Divya'],
    history: [
      { time: '07 Dec, 11:20 AM', stage: 'Pre-Sales', dept: 'HR Department', note: 'Inbound inquiry for 150-employee payroll.' },
    ],
  },
  {
    id: 'PRJ-105',
    company: 'Apex Logistics & Warehousing Pvt Ltd',
    title: 'Warehouse Workforce & Fleet Tracking ERP',
    sector: 'Private',
    state: 'Maharashtra',
    location: 'Bhiwandi, Thane',
    workCategory: '4) Cloud Hosting & SSL Security',
    activeStatus: 'Active',
    concernPerson: 'Rohit',
    productName: 'TIBE FieldPulse — 100m Geo-Fence & Expense Tracker',
    stage: 'Ongoing Project',
    value: 270000,
    taxableValue: 228814,
    gstAmount: 41186,
    taxInvoiceNo: 'INV-2026-103',
    partPayment: 'Done',
    tcsReceivable: 0,
    tdsReceivable: 0,
    securityAmt: 10000,
    totalReceivableAmt: 270000,
    balanceStatus: 'Cleared',
    startDate: '01 Dec 2026',
    finishDays: '20 Days',
    fileMode: 'Both (Red File + Digital)',
    requiredManpower: 2,
    overtimeHours: 3.5,
    owner: 'Rohit',
    progress: 65,
    estimatedHours: 50,
    nextFollowUpDate: '11 Dec 2026, 12:00 PM',
    followUpTask: 'Review Bhiwandi warehouse check-in logs with Operations Head',
    processAhead: 'Finish biometric sync → Move to Delivery → Issue Completion Cert',
    docs: { workOrder: true, workCompletion: false, agreement: true, projectFile: true },
    assignedEmployees: ['Rohit', 'Urmil'],
    history: [
      { time: '09 Dec, 10:00 AM', stage: 'Ongoing Project', dept: 'Field Operations', note: 'Warehouse geo-fencing & API sync active.' },
    ],
  },
  {
    id: 'PRJ-106',
    company: 'Deccan Civic Portal Services',
    title: 'Legacy Citizen Grievance Portal (Completed)',
    sector: 'Government',
    state: 'Delhi NCR',
    location: 'New Delhi',
    workCategory: '6) Custom Web & Portal Development',
    activeStatus: 'Inactive',
    concernPerson: 'Dinesh',
    productName: 'TIBE 360° Enterprise ERP (HRMS + CRM + 18% GST)',
    stage: 'Closed',
    value: 185000,
    taxableValue: 156780,
    gstAmount: 28220,
    taxInvoiceNo: 'INV-2025-089',
    partPayment: 'Done',
    tcsReceivable: 1568,
    tdsReceivable: 3136,
    securityAmt: 9250,
    totalReceivableAmt: 180296,
    balanceStatus: 'Cleared',
    startDate: '10 Oct 2026',
    finishDays: '20 Days',
    fileMode: 'Physical Red File',
    requiredManpower: 2,
    overtimeHours: 2.0,
    owner: 'Dinesh',
    progress: 100,
    estimatedHours: 30,
    nextFollowUpDate: 'Completed',
    followUpTask: 'Contract closed & archived in Red File',
    processAhead: 'Closed — Eligible for Annual AMC Renewal',
    docs: { workOrder: true, workCompletion: true, agreement: true, projectFile: true },
    assignedEmployees: ['Dinesh', 'Sumit'],
    history: [
      { time: '30 Nov, 05:00 PM', stage: 'Closed', dept: 'Management', note: 'Work Completion Certificate issued & balance cleared.' },
    ],
  },
];

const INITIAL_RENEWALS = [
  {
    id: 'REN-01',
    category: 'Certification',
    client: 'Western Maritime Training Institute',
    itemName: 'STQC Security Audit & Wildcard SSL Certificate Renewal',
    expiryDate: '18 Dec 2026',
    amount: 35000,
    owner: 'Dinesh',
    status: 'Due in 9 Days',
  },
  {
    id: 'REN-02',
    category: 'AMC Renewal',
    client: 'Novatech Solutions Pvt Ltd',
    itemName: 'Annual ERP Cloud Hosting, DB Backup & SLA AMC',
    expiryDate: '24 Dec 2026',
    amount: 145000,
    owner: 'Gaurav Tibe',
    status: 'Due in 15 Days',
  },
  {
    id: 'REN-03',
    category: 'Certification',
    client: 'TIBE Allianz Internal Compliance',
    itemName: 'ISO 27001 & Class-3 Tender DSC Token Renewal',
    expiryDate: '05 Jan 2027',
    amount: 18500,
    owner: 'Sanjana',
    status: 'Upcoming',
  },
  {
    id: 'REN-04',
    category: 'Reminder',
    client: 'Gujarat Smart Port & Logistics Authority',
    itemName: 'EMD Security Deposit & Tender Bid Validity Reminder',
    expiryDate: '15 Dec 2026',
    amount: 47500,
    owner: 'Namrata',
    status: 'Urgent Reminder',
  },
];

const INITIAL_PURCHASE_BILLS = [
  {
    id: 'PUR-2026-01',
    date: '03 Dec 2026',
    vendor: 'CloudCore AWS India Hosting',
    category: 'Cloud & SSL Hosting',
    project: 'Enterprise ERP & HRMS Portal',
    baseAmount: 28000,
    gstAmount: 5040,
    totalAmount: 33040,
    status: 'Paid',
  },
  {
    id: 'PUR-2026-02',
    date: '06 Dec 2026',
    vendor: 'SecurePrint Smart Card Tech',
    category: 'Smart ID Cards & Printing',
    project: 'Smart ID Card & Biometric Attendance System',
    baseAmount: 18500,
    gstAmount: 3330,
    totalAmount: 21830,
    status: 'Payable',
  },
  {
    id: 'PUR-2026-03',
    date: '08 Dec 2026',
    vendor: 'BioMetric Devices Mumbai Pvt Ltd',
    category: 'Biometric Hardware',
    project: 'Smart ID Card & Biometric Attendance System',
    baseAmount: 32000,
    gstAmount: 5760,
    totalAmount: 37760,
    status: 'Payable',
  },
];

const INITIAL_CASH_BOOK = [
  {
    id: 'CB-03',
    date: '09 Dec 2026',
    projectId: 'PRJ-102',
    projectName: 'Smart ID Card & Biometric Attendance System',
    particular: 'Rohit — Smart ID Card Lanyard Printing & Field Transit',
    debit: 3200,
    credit: 0,
    transferredAmount: 0,
    receivable: 0,
    personalUse: 0,
    balAvailable: 64300,
    note: 'Approved Work Order operational float (Receipts verified)',
  },
  {
    id: 'CB-02',
    date: '05 Dec 2026',
    projectId: 'PRJ-101',
    projectName: 'Enterprise ERP & HRMS Portal',
    particular: 'Dinesh — STQC Sandbox & SSL Library Procurement',
    debit: 12500,
    credit: 0,
    transferredAmount: 12500,
    receivable: 0,
    personalUse: 0,
    balAvailable: 67500,
    note: 'Transferred via UPI for Novatech security setup',
  },
  {
    id: 'CB-01',
    date: '01 Dec 2026',
    projectId: 'PRJ-101',
    projectName: 'Opening Cash Float (2026-27)',
    particular: 'Opening Cash Book Balance',
    debit: 0,
    credit: 80000,
    transferredAmount: 0,
    receivable: 0,
    personalUse: 0,
    balAvailable: 80000,
    note: 'Monthly Petty Cash & Project Float Opening Balance',
  },
];

const INITIAL_TIMESHEETS = [
  { id: 'TS-101', empId: 'EMP-101', employee: 'Sumit', dept: 'IT Department', date: '09 Dec 2026', dayGroup: 'Today (Wed, 09 Dec)', projectId: 'PRJ-101', project: 'Enterprise ERP & HRMS Portal', hours: 5.0, tasks: '[Completed] Built CRM Sector/State Dashboard, Work Order Ledger & Cash Book sync.' },
  { id: 'TS-102', empId: 'EMP-102', employee: 'Divya', dept: 'IT Department', date: '09 Dec 2026', dayGroup: 'Today (Wed, 09 Dec)', projectId: 'PRJ-101', project: 'Enterprise ERP & HRMS Portal', hours: 4.5, tasks: '[Pending] Configuring PeopleOS payroll EMI deduction & printable payslip layout.' },
  { id: 'TS-103', empId: 'EMP-103', employee: 'Urmil', dept: 'IT Department', date: '08 Dec 2026', dayGroup: 'Yesterday (Tue, 08 Dec)', projectId: 'PRJ-102', project: 'Smart ID Card & Biometric Attendance System', hours: 6.0, tasks: '[Completed] Verified biometric check-in logs & 100m geo-fence accuracy.' },
  { id: 'TS-104', empId: 'EMP-104', employee: 'Rohit', dept: 'Field Operations', date: '09 Dec 2026', dayGroup: 'Today (Wed, 09 Dec)', projectId: 'PRJ-105', project: 'Warehouse Workforce & Fleet Tracking ERP', hours: 5.5, tasks: '[Completed] On-site client visit at Bhiwandi & Navi Mumbai for biometric handover.' },
  { id: 'TS-105', empId: 'IT-01', employee: 'Dinesh', dept: 'IT Department', date: '09 Dec 2026', dayGroup: 'Today (Wed, 09 Dec)', projectId: 'PRJ-101', project: 'Enterprise ERP & HRMS Portal', hours: 6.5, tasks: '[Completed] STQC security review, sprint code audit & team task allocation.' },
];

const INITIAL_CLIENT_SITES = [
  { id: 'SITE-04', clientCompany: 'TIBE Client Hub — Kopar Khairane Sec 18 (Room 471)', locationName: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai 400709', radiusMeters: 100 },
  { id: 'SITE-01', clientCompany: 'Novatech Solutions Pvt Ltd', locationName: 'BKC Corporate Park, Bandra East, Mumbai', radiusMeters: 100 },
  { id: 'SITE-02', clientCompany: 'Western Maritime Training Institute', locationName: 'Seawoods / Nerul Campus, Navi Mumbai', radiusMeters: 100 },
  { id: 'SITE-03', clientCompany: 'Apex Logistics & Warehousing Pvt Ltd', locationName: 'Bhiwandi Logistics Park, Thane', radiusMeters: 100 },
];

const INITIAL_CLIENT_VISITS = [
  {
    id: 'CV-201', empId: 'EMP-104', employee: 'Rohit', clientCompany: 'Apex Logistics & Warehousing Pvt Ltd',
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
    employee: 'Rohit',
    projectId: 'PRJ-105',
    projectName: 'Warehouse Workforce & Fleet Tracking ERP',
    purpose: 'Client field visits, agreement printing & on-site logistics',
    advanceGiven: 10000,
    settledAmount: 3250,
    remainingBalance: 6750,
    paymentMode: 'UPI Transfer',
    status: 'Active Advance',
  },
];

const INITIAL_LOANS = [
  { id: 'LN-2026-01', empId: 'EMP-104', employee: 'Rohit', department: 'Field Operations', loanType: 'Two-Wheeler / Commute Loan', principalAmount: 60000, interestRatePct: 5, tenureMonths: 12, monthlyEmi: 5250, paidInstallments: 4, remainingBalance: 42000, reason: 'Two-wheeler for client site visits', status: 'Active' },
  { id: 'LN-2026-02', empId: 'EMP-102', employee: 'Divya', department: 'IT Department', loanType: 'Short-Term Salary Advance', principalAmount: 15000, interestRatePct: 0, tenureMonths: 3, monthlyEmi: 5000, paidInstallments: 0, remainingBalance: 15000, reason: 'Laptop RAM & SSD upgrade', status: 'Pending Approval' },
];

const INITIAL_REQUESTS = [
  { id: 1, category: 'Client Meetings & Food', type: 'Client Visit Expense (Food > ₹500 Approval)', empId: 'EMP-104', employee: 'Rohit', detail: 'Kopar Khairane Sec 18 (Room 471) • Train + Auto (₹145) + Food ₹620 [UPI • Receipt ✓ | EXCEEDS ₹500 LIMIT]', amount: 765, foodOverLimit: true, paymentMode: 'UPI', receiptAttached: true, status: 'Pending Approval' },
  { id: 2, category: 'Leave', type: 'Casual Leave', empId: 'EMP-103', employee: 'Urmil', detail: '1 Day (09 Dec 2026) — University M.Sc. Practical Submission', amount: 0, foodOverLimit: false, status: 'Approved' },
  { id: 3, category: 'Leave', type: 'Casual Leave', empId: 'EMP-102', employee: 'Divya', detail: '1 Day (11 Dec 2026) — Academic Exam Documentation', amount: 0, foodOverLimit: false, status: 'Pending Approval' },
];

const INITIAL_ESTIMATES = [
  { id: 'EST-2026-041', client: 'Gujarat Smart Port & Logistics Authority', title: 'Multi-Gate Biometric & Visitor ERP Rollout', baseAmount: 805085, gstAmount: 144915, totalAmount: 950000, validUntil: '25 Dec 2026', nextFollowUp: '10 Dec 2026', status: 'Sent to Client' },
  { id: 'EST-2026-042', client: 'DataPro Retail Systems Pvt Ltd', title: 'PeopleOS Payroll & Compliance Automation', baseAmount: 305085, gstAmount: 54915, totalAmount: 360000, validUntil: '22 Dec 2026', nextFollowUp: '11 Dec 2026', status: 'Draft Ready' },
];

const INITIAL_TICKETS = [
  { id: 'TKT-108', client: 'Novatech Solutions Pvt Ltd', subject: 'Custom 18% GST Summary Export & Role Access', priority: 'High', assignedTo: 'Sumit', slaDue: 'Today, 06:30 PM', status: 'In Progress' },
  { id: 'TKT-109', client: 'Western Maritime Training Institute', subject: 'Configure 100m Geo-Fence Radius for Campus Gate', priority: 'Medium', assignedTo: 'Rohit', slaDue: '10 Dec 2026', status: 'Open' },
];

const INITIAL_AMC = [
  { id: 'AMC-01', client: 'Novatech Solutions Pvt Ltd', service: 'Annual ERP Cloud Hosting & Wildcard SSL', renewalDate: '24 Dec 2026', amount: 145000, alert: 'Due in 15 Days' },
  { id: 'AMC-02', client: 'Western Maritime Training Institute', service: 'Biometric Hardware & Smart Card SLA', renewalDate: '08 Jan 2027', amount: 48000, alert: 'Due in 30 Days' },
];

const INITIAL_COMPLIANCE = [
  { code: 'GSTR-3B', name: 'Monthly GST Output Liability & GSTR-2B Input Tax Credit', dueDate: '20 Dec 2026', amount: 86186, status: 'Ready to File' },
  { code: 'EPF', name: 'Employees Provident Fund (12% on Opt-In Staff)', dueDate: '15 Dec 2026', amount: 44640, status: 'Ready to File' },
  { code: 'ESIC', name: 'Employees State Insurance (0.75% + 3.25%)', dueDate: '15 Dec 2026', amount: 6400, status: 'Compliant' },
  { code: 'PT-MH', name: 'Maharashtra Professional Tax (₹200/emp)', dueDate: '15 Dec 2026', amount: 1200, status: 'Compliant' },
  { code: 'TDS-TCS', name: 'Income Tax TDS & Govt TCS Receivable Reconciliation', dueDate: '07 Jan 2027', amount: 30609, status: 'Scheduled' },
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
    projectName: 'Smart ID Card & Biometric Attendance System',
    client: 'Western Maritime Training Institute',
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
  const [activeLoginId, setActiveLoginId] = useLocalState('tibe_v25_user', 'ADM-01');
  const [isSignedOut, setIsSignedOut] = useState(false);
  const [activeSuite, setActiveSuite] = useLocalState('tibe_v25_suite', 'overview');
  const [subTab, setSubTab] = useLocalState('tibe_v25_tab', 'onboarding');

  const [employees, setEmployees] = useLocalState('tibe_v25_emps', DEFAULT_EMPLOYEES);
  const [attendanceRecords, setAttendanceRecords] = useLocalState('tibe_v25_att', {
    'HR-01': { isCheckedIn: true, checkInTime: '09:22:41 AM', checkOutTime: null, isLate: false, lateReason: '' },
    'FIN-01': { isCheckedIn: true, checkInTime: '09:28:19 AM', checkOutTime: null, isLate: false, lateReason: '' },
    'IT-01': { isCheckedIn: true, checkInTime: '09:31:05 AM', checkOutTime: null, isLate: false, lateReason: '' },
    'EMP-101': { isCheckedIn: true, checkInTime: '09:30:14 AM', checkOutTime: null, isLate: false, lateReason: '' },
    'EMP-102': { isCheckedIn: true, checkInTime: '09:48:52 AM', checkOutTime: null, isLate: true, lateReason: 'Late Punch-In (After 09:30 AM)' },
    'EMP-104': { isCheckedIn: true, checkInTime: '09:18:30 AM', checkOutTime: null, isLate: false, lateReason: '' },
  });
  const [timesheetEntries, setTimesheetEntries] = useLocalState('tibe_v25_ts', INITIAL_TIMESHEETS);
  const [clientSites] = useLocalState('tibe_v25_sites', INITIAL_CLIENT_SITES);
  const [clientVisitLogs, setClientVisitLogs] = useLocalState('tibe_v25_visits', INITIAL_CLIENT_VISITS);
  const [activeVisitsMap, setActiveVisitsMap] = useLocalState('tibe_v25_active_visits', {});
  const [pettyCashAdvances, setPettyCashAdvances] = useLocalState('tibe_v25_advances', INITIAL_PETTY_CASH_ADVANCES);
  const [loansList, setLoansList] = useLocalState('tibe_v25_loans', INITIAL_LOANS);
  const [hrRequests, setHrRequests] = useLocalState('tibe_v25_reqs', INITIAL_REQUESTS);
  const [wishedIds, setWishedIds] = useLocalState('tibe_v25_wished', []);

  // CRM, Work Orders & Renewals States
  const [preSalesProducts, setPreSalesProducts] = useLocalState('tibe_v25_presales', INITIAL_PRESALES_PRODUCTS);
  const [deals, setDeals] = useLocalState('tibe_v25_deals', INITIAL_LINKED_DEALS);
  const [renewalsList, setRenewalsList] = useLocalState('tibe_v25_renewals', INITIAL_RENEWALS);
  const [estimates, setEstimates] = useLocalState('tibe_v25_estimates', INITIAL_ESTIMATES);
  const [tickets, setTickets] = useLocalState('tibe_v25_tickets', INITIAL_TICKETS);
  const [amcRenewals] = useState(INITIAL_AMC);

  // Accounts, Sales/Purchase & Cash Book States
  const [invoices, setInvoices] = useLocalState('tibe_v25_inv', INITIAL_INVOICES);
  const [purchaseBills, setPurchaseBills] = useLocalState('tibe_v25_purchases', INITIAL_PURCHASE_BILLS);
  const [cashBookEntries, setCashBookEntries] = useLocalState('tibe_v25_cashbook', INITIAL_CASH_BOOK);
  const [complianceList, setComplianceList] = useLocalState('tibe_v25_comp', INITIAL_COMPLIANCE);
  const [accountPayouts, setAccountPayouts] = useLocalState('tibe_v25_payouts', [
    { id: 'PAY-01', empId: 'EMP-104', category: 'Field Travel & Printing', desc: 'Rohit — Apex Logistics Bhiwandi (Metro + Auto + Print)', amount: 475, status: 'Pending Payout' },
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

  // 1. Credential-Verified Login & User Switcher
  const authenticateAndSwitchUser = (loginId, enteredPassword) => {
    const cleanId = String(loginId || '').trim().toLowerCase();
    const target = employees.find((u) => u.loginId.toLowerCase() === cleanId);
    if (!target) {
      return { ok: false, error: 'Invalid Login ID. Please check the employee ID.' };
    }
    const fallbackEmp = DEFAULT_EMPLOYEES.find((d) => d.loginId.toLowerCase() === cleanId);
    const validPassword = target.password || fallbackEmp?.password || 'tibe@2026';

    if (String(enteredPassword || '').trim() !== String(validPassword).trim()) {
      return { ok: false, error: `Incorrect password for ${target.name} (${target.loginId}).` };
    }

    if (!target.password) {
      setEmployees((prev) =>
        prev.map((emp) => (emp.loginId === target.loginId ? { ...emp, password: validPassword } : emp))
      );
    }

    setActiveLoginId(target.loginId);
    setIsSignedOut(false);
    if (target.isAdminOrHr) {
      setActiveSuite('overview');
    } else {
      setActiveSuite('hrms');
      setSubTab('attendance');
    }
    triggerToast(`Authenticated as ${target.name} (${target.title})`);
    return { ok: true, user: target };
  };

  const switchUser = (loginId) => {
    const target = employees.find((u) => u.loginId === loginId);
    if (!target) return;
    setActiveLoginId(target.loginId);
    setIsSignedOut(false);
    if (target.isAdminOrHr) {
      setActiveSuite('overview');
    } else {
      setActiveSuite('hrms');
      setSubTab('attendance');
    }
    triggerToast(`Logged in as ${target.name} (${target.title})`);
  };

  // 2. HRMS Exact-Second Check-In / Check-Out + Late Mark Flagging
  const currentUserAttendance = attendanceRecords[currentUser.empId] || {
    isCheckedIn: false,
    checkInTime: null,
    checkOutTime: null,
    isLate: false,
    lateReason: '',
  };

  const handleCheckIn = () => {
    if (currentUser.isDirector) return;
    const now = new Date();
    const exactTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const isAfter930 = now.getHours() > 9 || (now.getHours() === 9 && now.getMinutes() > 30);
    setAttendanceRecords((prev) => ({
      ...prev,
      [currentUser.empId]: {
        isCheckedIn: true,
        checkInTime: exactTime,
        checkOutTime: null,
        isLate: isAfter930,
        lateReason: isAfter930 ? 'Auto-Flagged: Punched in after 09:30 AM' : '',
      },
    }));
    triggerToast(
      isAfter930
        ? `${currentUser.name} Checked In at ${exactTime} (Flagged Late — After 09:30 AM)`
        : `${currentUser.name} Checked In On-Time at ${exactTime}`
    );
  };

  const handleCheckOut = () => {
    if (currentUser.isDirector) return;
    const exactTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setAttendanceRecords((prev) => ({
      ...prev,
      [currentUser.empId]: { ...currentUserAttendance, isCheckedIn: false, checkOutTime: exactTime },
    }));
    triggerToast(`${currentUser.name} Checked Out at ${exactTime}`);
  };

  const toggleEmployeeLateMark = (empId, reasonText) => {
    const targetEmp = employees.find((e) => e.empId === empId);
    const curr = attendanceRecords[empId] || {
      isCheckedIn: false,
      checkInTime: null,
      checkOutTime: null,
      isLate: false,
      lateReason: '',
    };
    const nextLate = !curr.isLate;
    setAttendanceRecords((prev) => ({
      ...prev,
      [empId]: {
        ...curr,
        isLate: nextLate,
        lateReason: nextLate
          ? reasonText?.trim() || `Marked Late by ${currentUser.name} (${currentUser.title})`
          : '',
      },
    }));
    triggerToast(
      nextLate
        ? `Late Mark & Alert sent to ${targetEmp?.name}!`
        : `Late Mark cleared for ${targetEmp?.name}.`
    );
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
          sector: 'Private',
          state: 'Maharashtra',
          location: 'Navi Mumbai',
          workCategory: '6) Custom Web & Portal Development',
          activeStatus: 'Active',
          concernPerson: currentUser.name,
          productName: 'Custom Enterprise Solution',
          stage: 'Ongoing Project',
          value: 500000,
          owner: currentUser.name,
          progress: 20,
          estimatedHours: 60,
          requiredManpower: 2,
          overtimeHours: 0,
          nextFollowUpDate: '12 Dec 2026, 11:00 AM',
          followUpTask: 'Sprint 1 review & client feedback',
          processAhead: 'Deliver prototype → Move to Delivery → Raise GST Invoice',
          docs: { workOrder: true, workCompletion: false, agreement: false, projectFile: true },
          assignedEmployees: [currentUser.name],
          history: [
            {
              time: `09 Dec, ${nowTime}`,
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
                time: `09 Dec, ${nowTime}`,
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
        date: '09 Dec 2026',
        dayGroup: 'Today (Wed, 09 Dec)',
        projectId: resolvedProjectId,
        project: resolvedProjectName,
        hours: hrs,
        tasks: tasks.trim(),
      },
      ...prev,
    ]);
    triggerToast(`Logged ${hrs}h on "${resolvedProjectName}" — synced to CRM & Accounts!`);
  };

  // 4. Employee Profiles & Credentials Creation
  const createEmployeeProfile = (payload) => {
    const nextNum = 101 + employees.length;
    const newId = payload.loginId?.trim() || `EMP-${nextNum}`;
    const isLeadership = /head|director|manager|admin/i.test(payload.title || '');
    const defaultPwd = `${payload.name.trim().split(' ')[0].toLowerCase()}@${nextNum}`;
    const newEmp = {
      id: newId,
      loginId: newId,
      password: payload.password?.trim() || defaultPwd,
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
      isAdminOrHr: isLeadership,
      canManageProfiles: isLeadership,
      isDirector: false,
      phone: payload.phone || '+91 98200 11223',
      email: payload.email?.trim() || `${payload.name.trim().toLowerCase().replace(/\s+/g, '.')}@tibeallianz.com`,
      address: payload.address || 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai 400709',
      dob: payload.dob || '1999-12-09',
      marriageAnniversary: payload.marriageAnniversary || '',
      joiningDate: payload.joiningDate || '2026-12-09',
      bloodGroup: payload.bloodGroup || 'O+',
      workingDays: 'Mon – Sat',
      weeklyOff: 'Sunday',
      halfDay: 'Saturday',
      statutoryFlags: payload.statutoryFlags || { epf: false, esi: false, pt: false, tds: false },
      leaveBalances: { sick: 6, casual: 6, earned: 12, compOff: 0, event: 2, paid: 26, lop: 0 },
    };
    setEmployees((prev) => [newEmp, ...prev]);
    triggerToast(`Created profile & login credentials (${newEmp.loginId}) for ${newEmp.name}!`);
    return newEmp;
  };

  const updateEmployeeStatutoryFlags = (empId, flags) => {
    setEmployees((prev) => prev.map((e) => (e.empId === empId ? { ...e, statutoryFlags: flags } : e)));
    triggerToast('Updated employee EPF / ESI / PT / TDS settings!');
  };

  // 5. Multi-Mode Client Visits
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
      date: '09 Dec 2026',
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

  // 8. CRM, Work Orders, Renewals & Pre-Sales Actions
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
          activeStatus: nextStage === 'Closed' ? 'Inactive' : 'Active',
          history: [
            {
              time: `09 Dec, ${nowTime}`,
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
              time: `09 Dec, ${nowTime}`,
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
        const currentDocs = d.docs || { workOrder: true, workCompletion: false, agreement: true, projectFile: true };
        return {
          ...d,
          docs: { ...currentDocs, [docKey]: !currentDocs[docKey] },
        };
      })
    );
    triggerToast('Updated Work Order document compliance status!');
  };

  const createWorkOrderEntry = (wo) => {
    const newId = `PRJ-${101 + deals.length}`;
    const tender = Number(wo.tenderAmount) || 150000;
    const taxable = Number(wo.taxableValue) || Math.round(tender / 1.18);
    const gst = Number(wo.gstAmount) || tender - taxable;
    const tcs = Number(wo.tcsReceivable) || 0;
    const tds = Number(wo.tdsReceivable) || 0;
    const sec = Number(wo.securityAmt) || 0;

    setDeals((prev) => [
      {
        id: newId,
        company: wo.partyName.trim(),
        title: wo.workCategory,
        sector: wo.sector || 'Government',
        state: wo.state || 'Maharashtra',
        location: wo.location || 'Navi Mumbai',
        workCategory: wo.workCategory,
        activeStatus: wo.activeStatus || 'Active',
        concernPerson: wo.concernPerson || currentUser.name,
        productName: 'Custom Work Order Deliverable',
        stage: wo.activeStatus === 'Inactive' ? 'Closed' : 'Ongoing Project',
        value: tender,
        taxableValue: taxable,
        gstAmount: gst,
        taxInvoiceNo: wo.taxInvoiceNo || `INV-2026-${101 + invoices.length}`,
        partPayment: wo.partPayment || 'Pending',
        tcsReceivable: tcs,
        tdsReceivable: tds,
        securityAmt: sec,
        totalReceivableAmt: tender - tcs - tds,
        balanceStatus: wo.activeStatus === 'Inactive' ? 'Cleared' : 'Active',
        startDate: wo.startDate || '09 Dec 2026',
        finishDays: wo.finishDays || '30 Days',
        fileMode: wo.fileMode || 'Both (Red File + Digital)',
        requiredManpower: Number(wo.requiredManpower) || 3,
        overtimeHours: Number(wo.overtimeHours) || 0,
        owner: wo.concernPerson || currentUser.name,
        progress: wo.activeStatus === 'Inactive' ? 100 : 25,
        estimatedHours: 40,
        nextFollowUpDate: '14 Dec 2026, 11:00 AM',
        followUpTask: 'Work Order execution & milestone review',
        processAhead: 'Complete deliverable → Issue Work Completion Cert → Settle Invoice',
        docs: { workOrder: true, workCompletion: wo.activeStatus === 'Inactive', agreement: true, projectFile: true },
        assignedEmployees: [wo.concernPerson || currentUser.name],
        history: [
          {
            time: '09 Dec, 04:30 PM',
            stage: 'Ongoing Project',
            dept: currentUser.department,
            note: `Work Order created (${wo.sector} • ${wo.state}) for ₹${tender.toLocaleString('en-IN')}.`,
          },
        ],
      },
      ...prev,
    ]);
    triggerToast(`Added Work Order for ${wo.partyName} (${wo.sector} • ${wo.state})!`);
  };

  const createNewDeal = ({
    company,
    title,
    sector,
    state,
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
        sector: sector || 'Private',
        state: state || 'Maharashtra',
        location: state || 'Maharashtra',
        workCategory: '3) Enterprise ERP & HRMS Rollout',
        activeStatus: 'Active',
        concernPerson: currentUser.name,
        productName: productName || 'TIBE 360° Enterprise ERP (HRMS + CRM + 18% GST)',
        stage: initialStage,
        value: Number(value) || 400000,
        owner: currentUser.name,
        progress: 15,
        estimatedHours: 50,
        requiredManpower: 3,
        overtimeHours: 0,
        nextFollowUpDate: nextFollowUpDate || '11 Dec 2026, 11:00 AM',
        followUpTask: followUpTask || 'Product discovery & requirement demo',
        processAhead: processAhead || 'Complete demo → Send 18% GST Quotation → Close deal',
        docs: { workOrder: false, workCompletion: false, agreement: false, projectFile: false },
        assignedEmployees: [currentUser.name],
        history: [
          {
            time: `09 Dec, ${nowTime}`,
            stage: initialStage,
            dept: STAGE_DEPARTMENT_MAP[initialStage] || 'Sales Department',
            note: `Created by ${currentUser.name} (${sector || 'Private'} • ${state || 'Maharashtra'}).`,
          },
        ],
      },
      ...prev,
    ]);
    triggerToast(`Added "${company}" to CRM (${sector || 'Private'} • ${state || 'Maharashtra'})!`);
  };

  const addRenewalItem = (item) => {
    setRenewalsList((prev) => [
      {
        id: `REN-${Date.now()}`,
        category: item.category || 'Certification',
        client: item.client.trim(),
        itemName: item.itemName.trim(),
        expiryDate: item.expiryDate || '2027-01-15',
        amount: Number(item.amount) || 25000,
        owner: item.owner || currentUser.name,
        status: 'Due Soon',
      },
      ...prev,
    ]);
    triggerToast(`Added ${item.category} reminder for ${item.client}!`);
  };

  const markRenewalDone = (id) => {
    setRenewalsList((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'Renewed' } : r))
    );
    triggerToast('Marked Renewed & updated compliance status!');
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
                  time: `09 Dec, ${nowTime}`,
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
        date: '09 Dec 2026',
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
        assignedTo: assignedTo || 'Sumit',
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

  // 9. Sales/Purchase & Cash Book Actions
  const addPurchaseBill = (bill) => {
    const base = Number(bill.baseAmount) || 10000;
    const gst = Number(bill.gstAmount) || Math.round(base * 0.18);
    setPurchaseBills((prev) => [
      {
        id: `PUR-2026-0${prev.length + 1}`,
        date: '09 Dec 2026',
        vendor: bill.vendor.trim(),
        category: bill.category || 'Cloud & SSL Hosting',
        project: bill.project || 'Enterprise ERP & HRMS Portal',
        baseAmount: base,
        gstAmount: gst,
        totalAmount: base + gst,
        status: 'Payable',
      },
      ...prev,
    ]);
    triggerToast(`Recorded vendor payable bill for ${bill.vendor}!`);
  };

  const markPurchasePaid = (billId) => {
    setPurchaseBills((prev) =>
      prev.map((p) => (p.id === billId ? { ...p, status: 'Paid' } : p))
    );
    triggerToast(`Vendor bill ${billId} marked Paid & synced to Bank Statement!`);
  };

  const addCashBookEntry = (entry) => {
    const proj = deals.find((d) => d.id === entry.projectId) || deals[0];
    const debit = Number(entry.debit) || 0;
    const credit = Number(entry.credit) || 0;
    const prevBal = cashBookEntries && cashBookEntries.length > 0 ? Number(cashBookEntries[0].balAvailable) : 80000;
    const nextBal = prevBal + credit - debit;

    setCashBookEntries((prev) => [
      {
        id: `CB-${Date.now()}`,
        date: entry.date || '09 Dec 2026',
        projectId: proj.id,
        projectName: proj.title,
        particular: entry.particular.trim(),
        debit,
        credit,
        transferredAmount: Number(entry.transferredAmount) || 0,
        receivable: Number(entry.receivable) || 0,
        personalUse: Number(entry.personalUse) || 0,
        balAvailable: nextBal,
        note: entry.note || 'Cash Book entry synced with Work Order',
      },
      ...prev,
    ]);
    triggerToast(`Cash Book updated (Balance: ₹${nextBal.toLocaleString('en-IN')}) & synced to Work Order!`);
  };

  // 10. Unified Work Order + Cash Book + Manpower + Overtime Profit/Loss Ledger
  const linkedProjectLedger = useMemo(() => {
    return deals.map((proj) => {
      const logs = timesheetEntries.filter((t) => t.projectId === proj.id || t.project === proj.title);
      const totalHours = logs.reduce((sum, t) => sum + Number(t.hours || 0), 0);
      const overtimeHrs = Number(proj.overtimeHours || 0);
      const hrmsEmployeeCost = logs.reduce((sum, t) => {
        const emp = employees.find((u) => u.empId === t.empId);
        return sum + Number(t.hours || 0) * (emp?.hourlyRate || 400);
      }, 0) + overtimeHrs * 550;

      const cashBookSpend = (cashBookEntries || [])
        .filter((cb) => cb.projectId === proj.id)
        .reduce((sum, cb) => sum + Number(cb.debit || 0), 0);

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
        cashBookSpend,
        totalInvoiced,
        paymentsReceived,
        pendingBalance,
        netProjectMargin: paymentsReceived - hrmsEmployeeCost - cashBookSpend,
      };
    });
  }, [deals, timesheetEntries, invoices, employees, cashBookEntries]);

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
        date: '09 Dec 2026',
      },
      ...prev,
    ]);

    if (tdsDeducted > 0) {
      setComplianceList((prev) =>
        prev.map((c) =>
          c.code === 'TDS-TCS' ? { ...c, amount: Number(c.amount || 0) + tdsDeducted } : c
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
        authenticateAndSwitchUser,
        activeSuite,
        setActiveSuite,
        subTab,
        setSubTab,
        attendanceRecords,
        currentUserAttendance,
        handleCheckIn,
        handleCheckOut,
        toggleEmployeeLateMark,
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
        createWorkOrderEntry,
        createNewDeal,
        selectedDealDrawer,
        setSelectedDealDrawer,
        renewalsList,
        addRenewalItem,
        markRenewalDone,
        estimates,
        createEstimate,
        convertEstimateToDeal,
        signOffProjectMilestone,
        tickets,
        createTicket,
        resolveTicket,
        amcRenewals,
        invoices,
        purchaseBills,
        addPurchaseBill,
        markPurchasePaid,
        cashBookEntries,
        addCashBookEntry,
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