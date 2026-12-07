// ==================== 12 GROUP COMPANIES ====================
export const GROUP_COMPANIES = [
  { id: 'COMP-01', name: 'TIBE Allianz Pvt Ltd', shortName: 'TIBE Allianz (HQ)', sector: 'Enterprise IT & SaaS Solutions', city: 'Navi Mumbai', address: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai 400709', gstin: '27AABCT8890K1Z2', headcount: 100 },
  { id: 'COMP-02', name: 'TIBE Cloud & Infra Services', shortName: 'TIBE Cloud', sector: 'AWS / Azure Managed Cloud', city: 'Mumbai', address: 'BKC, Bandra East, Mumbai 400051', gstin: '27AABCT8891K1Z0', headcount: 42 },
  { id: 'COMP-03', name: 'TIBE FinTech Systems Pvt Ltd', shortName: 'TIBE FinTech', sector: 'Payment & Banking Software', city: 'Pune', address: 'Hinjewadi Phase 2, Pune 411057', gstin: '27AABCT8892K1Z8', headcount: 55 },
  { id: 'COMP-04', name: 'TIBE Digital Marketing & Media', shortName: 'TIBE Digital', sector: 'Growth & Brand Studio', city: 'Thane', address: 'Wagle Estate, Thane West 400604', gstin: '27AABCT8893K1Z6', headcount: 28 },
  { id: 'COMP-05', name: 'TIBE HealthTech Solutions', shortName: 'TIBE HealthTech', sector: 'Hospital & Clinic ERP', city: 'Navi Mumbai', address: 'Vashi Sector 30A, Navi Mumbai 400703', gstin: '27AABCT8894K1Z4', headcount: 36 },
  { id: 'COMP-06', name: 'TIBE Logistics & Supply Tech', shortName: 'TIBE Logistics', sector: 'Fleet & Warehouse Automation', city: 'Bhiwandi', address: 'NH-3 Logistics Park, Bhiwandi 421302', gstin: '27AABCT8895K1Z2', headcount: 48 },
  { id: 'COMP-07', name: 'TIBE Retail POS & Commerce', shortName: 'TIBE Commerce', sector: 'Omnichannel Retail SaaS', city: 'Mumbai', address: 'Andheri East, Mumbai 400069', gstin: '27AABCT8896K1Z0', headcount: 31 },
  { id: 'COMP-08', name: 'TIBE CyberSec & Audit Lab', shortName: 'TIBE CyberSec', sector: 'VAPT & ISO Compliance', city: 'Bengaluru', address: 'Electronic City Phase 1, Bengaluru 560100', gstin: '29AABCT8897K1Z9', headcount: 24 },
  { id: 'COMP-09', name: 'TIBE AI & Data Analytics', shortName: 'TIBE AI Labs', sector: 'Machine Learning & BI', city: 'Navi Mumbai', address: 'Airoli Knowledge Park, Navi Mumbai 400708', gstin: '27AABCT8898K1Z7', headcount: 34 },
  { id: 'COMP-10', name: 'TIBE Consulting & Staffing', shortName: 'TIBE Consulting', sector: 'IT Talent & Advisory', city: 'Hyderabad', address: 'HITEC City, Hyderabad 500081', gstin: '36AABCT8899K1Z5', headcount: 60 },
  { id: 'COMP-11', name: 'TIBE EdTech & Skill Academy', shortName: 'TIBE Academy', sector: 'Corporate Tech Training', city: 'Pune', address: 'Baner Road, Pune 411045', gstin: '27AABCT8900K1Z1', headcount: 19 },
  { id: 'COMP-12', name: 'TIBE Global Exports & BPO', shortName: 'TIBE Global', sector: 'International Client Support', city: 'Navi Mumbai', address: 'Belapur CBD, Navi Mumbai 400614', gstin: '27AABCT8901K1Z9', headcount: 45 },
];

// ==================== TESTING & DEMO LOGIN ACCOUNTS (ALL PIN: 1111) ====================
export const TEST_ACCOUNTS = [
  { loginId: 'ADM-01', pin: '1111', empId: 'ADM-01', name: 'Gaurav Sir', title: 'Director / Super Admin', initials: 'GS', department: 'Management & Strategy', category: 'Director / Admin', isAdminOrHr: true, allowedSuites: ['hrms', 'crm', 'accounts'] },
  { loginId: 'HR-01', pin: '1111', empId: 'HR-01', name: 'Ananya Sharma', title: 'HR Manager', initials: 'AS', department: 'HR Department', category: 'HR Manager', isAdminOrHr: true, allowedSuites: ['hrms'] },
  { loginId: 'SLS-01', pin: '1111', empId: 'SLS-01', name: 'Rohit Verma', title: 'Sales & CRM Manager', initials: 'RV', department: 'Sales Department', category: 'Sales Head', isAdminOrHr: true, allowedSuites: ['crm', 'hrms'] },
  { loginId: 'FIN-01', pin: '1111', empId: 'FIN-01', name: 'Priya Nair', title: 'Accounts & Finance Lead', initials: 'PN', department: 'Accounts Department', category: 'Accounts Lead', isAdminOrHr: true, allowedSuites: ['accounts', 'crm', 'hrms'] },
  { loginId: 'EMP-102', pin: '1111', empId: 'EMP-102', name: 'Divya Devre', title: 'Software Development Intern', initials: 'DD', department: 'IT Department', category: 'IT Intern', isAdminOrHr: false, allowedSuites: ['hrms'] },
  { loginId: 'EMP-101', pin: '1111', empId: 'EMP-101', name: 'Sumit Gopanwar', title: 'Software Development Intern', initials: 'SG', department: 'IT Department', category: 'IT Intern', isAdminOrHr: false, allowedSuites: ['hrms'] },
  { loginId: 'EMP-103', pin: '1111', empId: 'EMP-103', name: 'Urmil Ruia', title: 'Software Development Intern', initials: 'UR', department: 'IT Department', category: 'IT Intern', isAdminOrHr: false, allowedSuites: ['hrms'] },
  { loginId: 'EMP-106', pin: '1111', empId: 'EMP-106', name: 'Vikram Deshmukh', title: 'Tech Lead / Full-Stack Architect', initials: 'VD', department: 'IT Department', category: 'IT Software', isAdminOrHr: false, allowedSuites: ['hrms'] },
  { loginId: 'EMP-116', pin: '1111', empId: 'EMP-116', name: 'Meera Joshi', title: 'Enterprise Account Executive', initials: 'MJ', department: 'Sales Department', category: 'Sales Team', isAdminOrHr: false, allowedSuites: ['hrms'] },
  { loginId: 'EMP-104', pin: '1111', empId: 'EMP-104', name: 'Rohan Kulkarni', title: 'Field Client Executive', initials: 'RK', department: 'Field Operations', category: 'Client Visits', isAdminOrHr: false, allowedSuites: ['hrms'] },
  { loginId: 'EMP-105', pin: '1111', empId: 'EMP-105', name: 'Siddharth Rao', title: 'Client Implementation Engineer', initials: 'SR', department: 'Field Operations', category: 'Client Visits', isAdminOrHr: false, allowedSuites: ['hrms'] },
  { loginId: 'EMP-121', pin: '1111', empId: 'EMP-121', name: 'Manish Tiwari', title: 'Senior Field Visit Executive', initials: 'MT', department: 'Field Operations', category: 'Client Visits', isAdminOrHr: false, allowedSuites: ['hrms'] },
];

// ==================== LOAN POLICIES ====================
export const LOAN_POLICIES = [
  { type: 'Emergency Medical Loan', maxAmount: 100000, annualInterestPct: 0, maxMonths: 12, description: '0% interest medical support for employee & dependents' },
  { type: 'Personal / Family Milestone Loan', maxAmount: 150000, annualInterestPct: 4, maxMonths: 18, description: 'Low-interest personal or family event financing' },
  { type: 'Two-Wheeler / Commute Loan', maxAmount: 80000, annualInterestPct: 5, maxMonths: 24, description: 'Vehicle assistance for field & daily office commute' },
  { type: 'Short-Term Salary Advance', maxAmount: 30000, annualInterestPct: 0, maxMonths: 3, description: '0% interest advance recovered over 1–3 salary cycles' },
];

// ==================== AI AUTOMATION HELPERS ====================
export const AI_SUGGESTIONS = {
  wishTemplates: {
    Birthday: (name, company) =>
      `Warmest Birthday wishes, ${name}! Wishing you great health, happiness, and continued success with ${company}. Have a wonderful celebration!`,
    'Marriage Anniversary': (name, company) =>
      `Happy Marriage Anniversary, ${name}! Wishing you and your spouse a lifetime of joy, togetherness, and wonderful memories. Best wishes from your ${company} family!`,
    'Work Anniversary': (name, company, years = '1st') =>
      `Congratulations on your ${years} Work Anniversary, ${name}! Thank you for your dedication and impact at ${company}. Here's to many more milestones together!`,
  },
  timesheetDrafts: {
    'HRMS & Payroll Portal':
      'Completed statutory tax checkboxes (EPF/ESI/PT/TDS/None), 360° employee profile with ID & visiting cards, and attendance summary.',
    'Novatech ERP Portal':
      'Conducted client requirement walkthrough, verified API endpoints, and signed off Milestone 2 deliverables.',
    'Mobile Field App v2.0':
      'Tested 100m GPS geo-fence validation, odometer photo upload, and field visit checkout sync.',
  },
};

// Helper to construct rich 360° employee records cleanly
const makeEmp = (id, name, role, jobTitle, dept, team, empType, exp, manager, workMode, salary, ytd, taxPaid, flags, loanEmi, phone, address, dob, marr, doj, blood, wfo, wfh, leaves) => ({
  companyId: 'COMP-01',
  id,
  loginPin: '1111',
  name,
  role,
  jobTitle,
  dept,
  team,
  employmentType: empType,
  totalExperience: exp,
  manager,
  workMode,
  workingDays: 'Mon – Sat',
  weeklyOff: 'Sunday',
  halfDay: empType.includes('Field') ? 'None (Full Field Day)' : 'Saturday (09:30 AM – 01:30 PM)',
  monthlySalary: salary,
  ytdEarned: ytd,
  ytdTaxPaid: taxPaid,
  statutoryFlags: flags,
  activeLoanEmi: loanEmi,
  pan: `AAB${id.replace('-', '')}K`,
  uan: flags.epf ? `1014892${id.replace(/\D/g, '')}1` : 'N/A (Exempt)',
  bankAccount: `HDFC •••• ${id.replace(/\D/g, '').padStart(4, '4')}`,
  email: `${name.toLowerCase().replace(/\s+/g, '.')}@tibeallianz.com`,
  phone,
  address,
  dob,
  marriageAnniversary: marr,
  joiningDate: doj,
  bloodGroup: blood,
  emergencyContact: phone.slice(0, -2) + '99',
  kyc: 'Verified (PAN, Aadhaar, NDA)',
  assets: dept === 'IT Department' ? 'MacBook / Dell Dev Laptop, GitHub & AWS Access' : dept === 'Field Operations' ? 'HP ProBook 440, Corporate SIM & GPS App' : 'Lenovo ThinkPad, CRM & Cloud Access',
  monthlyAttendance: { workingDays: 26, presentDays: wfo + wfh, wfoDays: wfo, wfhDays: wfh, lateMarks: 0 },
  leaveBalances: leaves,
});

// ==================== INITIAL PORTAL DATA ====================
export const INITIAL_DATA = {
  attendanceTodaySummary: {
    totalStrength: 100,
    totalPresentToday: 94,
    presentWfo: 68,
    presentWfh: 22,
    onClientVisit: 4,
    onLeave: 4,
    absent: 2,
  },

  clientVisitSites: [
    {
      id: 'SITE-04',
      companyId: 'COMP-01',
      clientCompany: 'TIBE Client Hub — Kopar Khairane Sec 18 (Room 471)',
      locationName: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai 400709',
      lat: 19.1032,
      lng: 73.0052,
      radiusMeters: 100,
      setBy: 'Ananya Sharma (HR Manager)',
    },
    {
      id: 'SITE-01',
      companyId: 'COMP-01',
      clientCompany: 'Novatech Solutions Pvt Ltd',
      locationName: 'BKC Corporate Park, Bandra East, Mumbai',
      lat: 19.0654,
      lng: 72.8691,
      radiusMeters: 100,
      setBy: 'Ananya Sharma (HR Manager)',
    },
    {
      id: 'SITE-02',
      companyId: 'COMP-01',
      clientCompany: 'TechMatrix India Pvt Ltd',
      locationName: 'Wagle Industrial Estate, Thane West',
      lat: 19.1972,
      lng: 72.9568,
      radiusMeters: 100,
      setBy: 'Ananya Sharma (HR Manager)',
    },
    {
      id: 'SITE-03',
      companyId: 'COMP-01',
      clientCompany: 'DataPro Retail Systems',
      locationName: 'Sector 30A, Vashi, Navi Mumbai',
      lat: 19.0645,
      lng: 72.9987,
      radiusMeters: 100,
      setBy: 'Gaurav Sir (Director)',
    },
  ],

  clientVisitLogs: [
    {
      id: 'CV-201',
      companyId: 'COMP-01',
      siteId: 'SITE-02',
      empId: 'EMP-105',
      employee: 'Siddharth Rao',
      dept: 'Field Operations',
      clientCompany: 'TechMatrix India Pvt Ltd',
      locationName: 'Wagle Industrial Estate, Thane West',
      lat: 19.1972,
      lng: 72.9568,
      radiusMeters: 100,
      purpose: 'ERP Server Deployment & UAT Sign-Off',
      checkInTime: '10:15 AM',
      checkInDistanceM: 24,
      checkOutTime: '01:40 PM',
      checkOutDistanceM: 31,
      outcome: 'Completed UAT checklist with client IT manager; signed off Phase 1.',
      expenseSummary: 'Bike (18 km = ₹144) + Food ₹420 (Within ₹500 Limit) • Photo Attached',
      status: 'Completed',
    },
    {
      id: 'CV-202',
      companyId: 'COMP-01',
      siteId: 'SITE-01',
      empId: 'EMP-121',
      employee: 'Manish Tiwari',
      dept: 'Field Operations',
      clientCompany: 'Novatech Solutions Pvt Ltd',
      locationName: 'BKC Corporate Park, Bandra East, Mumbai',
      lat: 19.0654,
      lng: 72.8691,
      radiusMeters: 100,
      purpose: 'Enterprise HRMS & GST Billing Walkthrough',
      checkInTime: '11:05 AM',
      checkInDistanceM: 19,
      checkOutTime: '02:15 PM',
      checkOutDistanceM: 22,
      outcome: 'Presented live multi-company dashboard; client requested final proposal.',
      expenseSummary: 'Train (32 km = ₹64) + Food ₹380 (Within ₹500 Limit) • Photo Attached',
      status: 'Completed',
    },
  ],

  // 29 Complete 360° Employees (Management/HR + 13 IT Software + 6 Sales + 7 Client Visits)
  employees: [
    // Management, HR & Accounts (4)
    makeEmp('ADM-01', 'Gaurav Sir', 'Director / Super Admin', 'Managing Director & Group Head', 'Management & Strategy', 'Executive Leadership Board', 'Full-Time', '11.5 Years', 'Board of Directors', 'Office Wi-Fi', 150000, 1350000, 148500, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 98210 33412', 'Palm Beach Road, Sector 14, Sanpada, Navi Mumbai', '1988-06-15', '2016-12-08', '2018-04-01', 'O+', 22, 3, { sick: 7, casual: 8, earned: 18, compOff: 2, eventLeave: 2, paidTotal: 37, lop: 0 }),
    makeEmp('HR-01', 'Ananya Sharma', 'HR Manager', 'Lead Human Resources & People Ops', 'HR Department', 'PeopleOS & Talent Acquisition', 'Full-Time', '6.0 Years', 'Gaurav Sir', 'Office Wi-Fi', 72000, 648000, 43200, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 98331 55019', 'Sector 19, Kharghar, Navi Mumbai', '1994-05-10', '2020-11-22', '2023-03-01', 'AB+', 23, 2, { sick: 6, casual: 7, earned: 15, compOff: 1, eventLeave: 2, paidTotal: 31, lop: 0 }),
    makeEmp('FIN-01', 'Priya Nair', 'Accounts & Finance Lead', 'Senior Chartered & GST Compliance Lead', 'Accounts Department', 'Finance, Taxation & Payroll', 'Full-Time', '7.2 Years', 'Gaurav Sir', 'Office Wi-Fi', 80000, 720000, 54000, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 98209 55110', 'Sector 11, CBD Belapur, Navi Mumbai', '1992-11-02', '2019-04-20', '2022-01-15', 'A-', 24, 2, { sick: 6, casual: 7, earned: 16, compOff: 1, eventLeave: 2, paidTotal: 32, lop: 0 }),

    // IT / Software Department (13 Total: 3 Interns + 10 Software Engineers)
    makeEmp('EMP-102', 'Divya Devre', 'Software Development Intern', 'Frontend & Full-Stack Intern', 'IT Department', 'Core HRMS & ERP Web Squad', 'Internship (Full-Time)', '0.5 Years (Intern)', 'Vikram Deshmukh', 'Office Wi-Fi (WFO)', 25000, 50000, 0, { epf: false, esi: false, pt: false, tds: false }, 0, '+91 98192 77310', 'Sector 12, Vashi, Navi Mumbai', '2003-04-14', '', '2026-11-18', 'B+', 21, 4, { sick: 4, casual: 6, earned: 4, compOff: 1, eventLeave: 1, paidTotal: 16, lop: 0 }),
    makeEmp('EMP-101', 'Sumit Gopanwar', 'Software Development Intern', 'Full-Stack & AI Systems Intern', 'IT Department', 'Core HRMS & ERP Web Squad', 'Internship (Full-Time)', '0.8 Years (Intern)', 'Vikram Deshmukh', 'Work From Home (WFH)', 25000, 50000, 0, { epf: false, esi: false, pt: false, tds: false }, 0, '+91 98201 44120', 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai', '2002-08-24', '', '2026-11-15', 'O+', 18, 8, { sick: 5, casual: 6, earned: 5, compOff: 2, eventLeave: 1, paidTotal: 19, lop: 0 }),
    makeEmp('EMP-103', 'Urmil Ruia', 'Software Development Intern', 'Backend & QA Testing Intern', 'IT Department', 'Core HRMS & ERP Web Squad', 'Internship (Full-Time)', '0.5 Years (Intern)', 'Vikram Deshmukh', 'Office Wi-Fi (Hybrid)', 25000, 50000, 0, { epf: false, esi: false, pt: false, tds: false }, 0, '+91 97690 22198', 'Sector 20, Nerul West, Navi Mumbai', '2002-12-08', '', '2026-11-18', 'A+', 19, 5, { sick: 4, casual: 5, earned: 4, compOff: 1, eventLeave: 1, paidTotal: 15, lop: 1 }),
    makeEmp('EMP-106', 'Vikram Deshmukh', 'Tech Lead / Full-Stack Architect', 'Principal Software Architect', 'IT Department', 'Core HRMS & ERP Web Squad', 'Full-Time', '8.5 Years', 'Gaurav Sir', 'Office Wi-Fi (Hybrid)', 95000, 855000, 71550, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 98211 44010', 'Sector 15, Airoli, Navi Mumbai', '1991-12-08', '2018-02-14', '2021-06-15', 'B+', 20, 6, { sick: 6, casual: 8, earned: 16, compOff: 3, eventLeave: 2, paidTotal: 35, lop: 0 }),
    makeEmp('EMP-107', 'Sneha Iyer', 'Senior React & UI Engineer', 'Lead Frontend Engineer', 'IT Department', 'Core HRMS & ERP Web Squad', 'Full-Time', '5.0 Years', 'Vikram Deshmukh', 'Office Wi-Fi (Hybrid)', 75000, 675000, 62550, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 97691 33210', 'Sector 4, Ghansoli, Navi Mumbai', '1996-04-18', '2022-12-08', '2023-01-10', 'A+', 19, 6, { sick: 5, casual: 7, earned: 14, compOff: 2, eventLeave: 2, paidTotal: 30, lop: 0 }),
    makeEmp('EMP-108', 'Karan Mehta', 'Backend Node.js & API Developer', 'Senior Backend Engineer', 'IT Department', 'Core API & Microservices', 'Full-Time', '4.2 Years', 'Vikram Deshmukh', 'Office Wi-Fi (WFO)', 68000, 612000, 59400, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 99204 61822', 'Hiranandani Estate, Thane West', '1997-03-11', '', '2023-07-01', 'O-', 22, 3, { sick: 5, casual: 6, earned: 12, compOff: 1, eventLeave: 2, paidTotal: 26, lop: 0 }),
    makeEmp('EMP-109', 'Pooja Deshmukh', 'Python & AI/ML Engineer', 'Applied AI & Automation Engineer', 'IT Department', 'TIBE AI & Data Lab', 'Full-Time', '4.5 Years', 'Vikram Deshmukh', 'Office Wi-Fi (Hybrid)', 72000, 648000, 61200, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 98332 71904', 'Sector 17, Vashi, Navi Mumbai', '1996-09-25', '2023-05-12', '2023-08-15', 'B+', 18, 7, { sick: 6, casual: 7, earned: 13, compOff: 2, eventLeave: 2, paidTotal: 30, lop: 0 }),
    makeEmp('EMP-110', 'Aarav Kulkarni', 'Cloud & DevOps Engineer', 'AWS & Kubernetes Specialist', 'IT Department', 'Cloud & Infra Ops', 'Full-Time', '5.5 Years', 'Vikram Deshmukh', 'Work From Home (WFH)', 78000, 702000, 63900, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 98195 88210', 'Baner Road, Pune', '1995-07-19', '2021-11-28', '2022-09-01', 'O+', 10, 16, { sick: 6, casual: 8, earned: 15, compOff: 3, eventLeave: 2, paidTotal: 34, lop: 0 }),
    makeEmp('EMP-111', 'Pranav Joshi', 'Mobile App Developer', 'React Native & Android Developer', 'IT Department', 'Mobile Field App Squad', 'Full-Time', '3.8 Years', 'Vikram Deshmukh', 'Office Wi-Fi (WFO)', 62000, 558000, 56700, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 97698 11209', 'Sector 8, Kopar Khairane, Navi Mumbai', '1998-01-30', '', '2024-02-01', 'A-', 21, 4, { sick: 5, casual: 6, earned: 11, compOff: 1, eventLeave: 2, paidTotal: 25, lop: 0 }),
    makeEmp('EMP-112', 'Tanvi Sawant', 'QA Automation & Security Engineer', 'Senior QA & VAPT Analyst', 'IT Department', 'Quality & Cyber Audit', 'Full-Time', '3.5 Years', 'Vikram Deshmukh', 'Office Wi-Fi (Hybrid)', 54000, 486000, 28800, { epf: true, esi: false, pt: true, tds: false }, 0, '+91 98207 66341', 'Dombivli East, Thane', '1998-10-14', '', '2024-04-15', 'AB+', 19, 6, { sick: 5, casual: 6, earned: 10, compOff: 2, eventLeave: 2, paidTotal: 25, lop: 0 }),
    makeEmp('EMP-113', 'Nikhil Shinde', 'Database & BI Engineer', 'SQL & Analytics Developer', 'IT Department', 'TIBE AI & Data Lab', 'Full-Time', '4.0 Years', 'Vikram Deshmukh', 'Office Wi-Fi (WFO)', 60000, 540000, 28800, { epf: true, esi: false, pt: true, tds: false }, 0, '+91 98339 44108', 'Sector 6, Sanpada, Navi Mumbai', '1997-06-09', '2024-01-20', '2023-11-01', 'O+', 22, 3, { sick: 5, casual: 7, earned: 12, compOff: 1, eventLeave: 2, paidTotal: 27, lop: 0 }),
    makeEmp('EMP-114', 'Shreya Patil', 'Junior Frontend Developer', 'UI & Tailwind CSS Developer', 'IT Department', 'Core HRMS & ERP Web Squad', 'Full-Time', '1.8 Years', 'Sneha Iyer', 'Office Wi-Fi (WFO)', 42000, 378000, 27135, { epf: true, esi: true, pt: true, tds: false }, 0, '+91 97694 55890', 'Sector 10, Kharghar, Navi Mumbai', '2000-02-21', '', '2025-05-10', 'B+', 23, 2, { sick: 5, casual: 6, earned: 8, compOff: 1, eventLeave: 2, paidTotal: 22, lop: 0 }),
    makeEmp('EMP-115', 'Omkar Jadhav', 'Software Integration Associate', 'Part-Time API & Portal Support', 'IT Department', 'Core API & Microservices', 'Part-Time', '1.2 Years', 'Karan Mehta', 'Work From Home (WFH)', 30000, 180000, 0, { epf: false, esi: false, pt: false, tds: false }, 0, '+91 98203 99812', 'Panvel, Navi Mumbai', '2001-11-12', '', '2026-06-01', 'O+', 8, 17, { sick: 3, casual: 4, earned: 4, compOff: 0, eventLeave: 1, paidTotal: 12, lop: 0 }),

    // Sales Department (6 Total: Sales Head + 5 Sales Executives)
    makeEmp('SLS-01', 'Rohit Verma', 'Sales & CRM Manager', 'Head of Enterprise Sales & CRM', 'Sales Department', 'Enterprise B2B Sales', 'Full-Time', '7.8 Years', 'Gaurav Sir', 'Field Executive Geofence', 78000, 702000, 63900, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 99204 61822', 'Powai, Mumbai', '1993-09-18', '2021-02-14', '2022-08-10', 'B+', 16, 9, { sick: 6, casual: 7, earned: 14, compOff: 2, eventLeave: 2, paidTotal: 31, lop: 0 }),
    makeEmp('EMP-116', 'Meera Joshi', 'Enterprise Account Executive', 'Senior SaaS & ERP Sales Lead', 'Sales Department', 'Enterprise B2B Sales', 'Full-Time', '4.8 Years', 'Rohit Verma', 'Office Wi-Fi (Hybrid)', 65000, 585000, 58050, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 98215 77120', 'Sector 21, Nerul, Navi Mumbai', '1996-08-05', '2023-04-18', '2023-06-01', 'A+', 17, 8, { sick: 5, casual: 7, earned: 12, compOff: 2, eventLeave: 2, paidTotal: 28, lop: 0 }),
    makeEmp('EMP-117', 'Aditya Chavan', 'B2B SaaS Sales Specialist', 'Corporate CRM & HRMS Consultant', 'Sales Department', 'SMB & Mid-Market Growth', 'Full-Time', '3.2 Years', 'Rohit Verma', 'Office Wi-Fi (WFO)', 52000, 468000, 28800, { epf: true, esi: false, pt: true, tds: false }, 0, '+91 98336 22910', 'Naupada, Thane West', '1998-05-27', '', '2024-03-15', 'O+', 21, 4, { sick: 5, casual: 6, earned: 10, compOff: 1, eventLeave: 2, paidTotal: 24, lop: 0 }),
    makeEmp('EMP-118', 'Kavita Nair', 'Inside Sales & Lead Gen Lead', 'Outbound Campaigns & Demo Desk', 'Sales Department', 'Inside Sales & Lead Desk', 'Full-Time', '3.6 Years', 'Rohit Verma', 'Office Wi-Fi (WFO)', 48000, 432000, 28800, { epf: true, esi: false, pt: true, tds: false }, 0, '+91 97692 88341', 'Sector 9, Vashi, Navi Mumbai', '1997-12-19', '2024-02-11', '2024-01-10', 'B-', 22, 3, { sick: 5, casual: 6, earned: 11, compOff: 1, eventLeave: 2, paidTotal: 25, lop: 0 }),
    makeEmp('EMP-119', 'Harshvardhan More', 'Channel Partner & Corp Sales', 'Strategic Alliances Manager', 'Sales Department', 'Enterprise B2B Sales', 'Full-Time', '4.5 Years', 'Rohit Verma', 'Office Wi-Fi (Hybrid)', 58000, 522000, 54900, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 98198 33105', 'Kothrud, Pune', '1996-01-12', '', '2023-09-01', 'O+', 15, 10, { sick: 5, casual: 6, earned: 12, compOff: 2, eventLeave: 2, paidTotal: 27, lop: 0 }),
    makeEmp('EMP-120', 'Riya Kapoor', 'Presales & Demo Consultant', 'Product Solution Specialist', 'Sales Department', 'Presales & Demo Engineering', 'Full-Time', '2.9 Years', 'Rohit Verma', 'Office Wi-Fi (WFO)', 50000, 450000, 28800, { epf: true, esi: false, pt: true, tds: false }, 0, '+91 98204 55671', 'Andheri West, Mumbai', '1999-03-08', '', '2024-07-01', 'A+', 20, 5, { sick: 5, casual: 6, earned: 9, compOff: 1, eventLeave: 2, paidTotal: 23, lop: 0 }),

    // Field Operations / Client Visits (7 Total: Rohan, Siddharth + 5 Client Visit Staff)
    makeEmp('EMP-104', 'Rohan Kulkarni', 'Field Client Executive', 'Senior Enterprise Field Executive', 'Field Operations', 'MMR Client Visit Squad', 'Full-Time', '4.5 Years', 'Gaurav Sir', 'Field Client Visit (100m Geo-Fence)', 58000, 522000, 54900, { epf: true, esi: false, pt: true, tds: true }, 5250, '+91 98192 77310', 'Sector 18, Kopar Khairane, Navi Mumbai', '1995-12-08', '2021-12-11', '2023-12-08', 'B+', 10, 15, { sick: 5, casual: 6, earned: 12, compOff: 3, eventLeave: 2, paidTotal: 28, lop: 0 }),
    makeEmp('EMP-105', 'Siddharth Rao', 'Client Implementation Engineer', 'Lead On-Site Deployment Engineer', 'Field Operations', 'Enterprise Client Delivery', 'Full-Time', '5.2 Years', 'Gaurav Sir', 'Field Client Visit (100m Geo-Fence)', 64000, 576000, 57600, { epf: true, esi: false, pt: true, tds: true }, 5000, '+91 98209 55110', 'Regent Towers, Ghansoli, Navi Mumbai', '1994-07-22', '2022-05-14', '2024-03-10', 'O+', 14, 12, { sick: 6, casual: 7, earned: 14, compOff: 2, eventLeave: 2, paidTotal: 31, lop: 0 }),
    makeEmp('EMP-121', 'Manish Tiwari', 'Senior Field Visit Executive', 'BKC & South Mumbai Client Lead', 'Field Operations', 'MMR Client Visit Squad', 'Full-Time', '4.1 Years', 'Rohan Kulkarni', 'Field Client Visit (100m Geo-Fence)', 55000, 495000, 28800, { epf: true, esi: false, pt: true, tds: false }, 0, '+91 98331 90412', 'Mulund West, Mumbai', '1996-11-03', '2023-02-19', '2023-10-01', 'A+', 9, 16, { sick: 5, casual: 6, earned: 11, compOff: 2, eventLeave: 2, paidTotal: 26, lop: 0 }),
    makeEmp('EMP-122', 'Swati Gawde', 'Client Onboarding Coordinator', 'Field Training & Site Coordinator', 'Field Operations', 'Enterprise Client Delivery', 'Full-Time', '3.0 Years', 'Siddharth Rao', 'Field Client Visit (100m Geo-Fence)', 46000, 414000, 28800, { epf: true, esi: false, pt: true, tds: false }, 0, '+91 97695 44129', 'Sector 14, Kopar Khairane, Navi Mumbai', '1998-09-16', '', '2024-05-01', 'B+', 12, 13, { sick: 5, casual: 6, earned: 10, compOff: 2, eventLeave: 2, paidTotal: 25, lop: 0 }),
    makeEmp('EMP-123', 'Tejas Kadam', 'Field Implementation Specialist', 'Thane & Bhiwandi Logistics Site Lead', 'Field Operations', 'Enterprise Client Delivery', 'Full-Time', '3.7 Years', 'Siddharth Rao', 'Field Client Visit (100m Geo-Fence)', 50000, 450000, 28800, { epf: true, esi: false, pt: true, tds: false }, 0, '+91 98208 11904', 'Kalyan West, Thane', '1997-04-28', '2024-06-10', '2024-01-15', 'O-', 11, 14, { sick: 5, casual: 6, earned: 11, compOff: 2, eventLeave: 2, paidTotal: 26, lop: 0 }),
    makeEmp('EMP-124', 'Pallavi Bhosale', 'Key Account Client Visit Mgr', 'Enterprise Retention & Site Audits', 'Field Operations', 'MMR Client Visit Squad', 'Full-Time', '5.4 Years', 'Gaurav Sir', 'Field Client Visit (100m Geo-Fence)', 62000, 558000, 56700, { epf: true, esi: false, pt: true, tds: true }, 0, '+91 98194 77820', 'Sector 7, Vashi, Navi Mumbai', '1994-12-24', '2020-12-08', '2022-11-01', 'AB-', 13, 12, { sick: 6, casual: 7, earned: 14, compOff: 2, eventLeave: 2, paidTotal: 31, lop: 0 }),
    makeEmp('EMP-125', 'Akshay Pawar', 'Regional Field Executive', 'Nagpur & Pune Client Visit Lead', 'Field Operations', 'Vidarbha & Pune Field Ops', 'Full-Time', '3.4 Years', 'Rohan Kulkarni', 'Field Client Visit (100m Geo-Fence)', 48000, 432000, 28800, { epf: true, esi: false, pt: true, tds: false }, 0, '+91 98219 66402', 'Dharampeth, Nagpur', '1997-08-11', '', '2024-04-01', 'O+', 10, 15, { sick: 5, casual: 6, earned: 10, compOff: 2, eventLeave: 2, paidTotal: 25, lop: 0 }),
  ],

  employeeLoans: [
    { id: 'LN-2026-01', companyId: 'COMP-01', empId: 'EMP-104', employee: 'Rohan Kulkarni', dept: 'Field Operations', loanType: 'Two-Wheeler / Commute Loan', principalAmount: 60000, interestRatePct: 5, tenureMonths: 12, monthlyEmi: 5250, paidInstallments: 4, remainingBalance: 42000, reason: 'Two-wheeler purchase for daily client site visits across Navi Mumbai & Thane', appliedDate: '01 Aug 2026', autoPayrollDeduct: true, status: 'Active' },
    { id: 'LN-2026-02', companyId: 'COMP-01', empId: 'EMP-105', employee: 'Siddharth Rao', dept: 'Field Operations', loanType: 'Emergency Medical Loan', principalAmount: 45000, interestRatePct: 0, tenureMonths: 9, monthlyEmi: 5000, paidInstallments: 3, remainingBalance: 30000, reason: 'Family hospitalization support (0% interest policy)', appliedDate: '10 Sep 2026', autoPayrollDeduct: true, status: 'Active' },
    { id: 'LN-2026-03', companyId: 'COMP-01', empId: 'EMP-102', employee: 'Divya Devre', dept: 'IT Department', loanType: 'Short-Term Salary Advance', principalAmount: 15000, interestRatePct: 0, tenureMonths: 3, monthlyEmi: 5000, paidInstallments: 0, remainingBalance: 15000, reason: 'Laptop RAM & SSD upgrade for project development', appliedDate: '07 Dec 2026', autoPayrollDeduct: true, status: 'Pending Approval' },
  ],

  attendanceLogs: [
    { id: 'ATT-104', companyId: 'COMP-01', date: '07 Dec 2026 (Today)', empId: 'EMP-104', employee: 'Rohan Kulkarni', dept: 'Field Operations', workMode: 'Client Site Visit', clockIn: '09:30 AM', clockOut: 'Active Shift', hours: '6h 00m', status: 'Checked In' },
    { id: 'ATT-101', companyId: 'COMP-01', date: '07 Dec 2026 (Today)', empId: 'EMP-101', employee: 'Sumit Gopanwar', dept: 'IT Department', workMode: 'Work From Home (WFH)', clockIn: '09:30 AM', clockOut: 'Active Shift', hours: '6h 00m', status: 'Checked In' },
    { id: 'ATT-102', companyId: 'COMP-01', date: '07 Dec 2026 (Today)', empId: 'EMP-102', employee: 'Divya Devre', dept: 'IT Department', workMode: 'Work From Office (WFO)', clockIn: '09:32 AM', clockOut: 'Active Shift', hours: '5h 58m', status: 'Checked In' },
    { id: 'ATT-106', companyId: 'COMP-01', date: '07 Dec 2026 (Today)', empId: 'EMP-106', employee: 'Vikram Deshmukh', dept: 'IT Department', workMode: 'Work From Office (WFO)', clockIn: '09:25 AM', clockOut: 'Active Shift', hours: '6h 05m', status: 'Checked In' },
    { id: 'ATT-116', companyId: 'COMP-01', date: '07 Dec 2026 (Today)', empId: 'EMP-116', employee: 'Meera Joshi', dept: 'Sales Department', workMode: 'Work From Office (WFO)', clockIn: '09:29 AM', clockOut: 'Active Shift', hours: '6h 01m', status: 'Checked In' },
    { id: 'ATT-121', companyId: 'COMP-01', date: '07 Dec 2026 (Today)', empId: 'EMP-121', employee: 'Manish Tiwari', dept: 'Field Operations', workMode: 'Client Site Visit', clockIn: '09:35 AM', clockOut: 'Active Shift', hours: '5h 55m', status: 'Checked In' },
    { id: 'ATT-125', companyId: 'COMP-01', date: '07 Dec 2026 (Today)', empId: 'EMP-125', employee: 'Akshay Pawar', dept: 'Field Operations', workMode: 'Client Site Visit', clockIn: '09:30 AM', clockOut: 'Active Shift', hours: '6h 00m', status: 'Checked In' },
  ],

  timesheetEntries: [
    { id: 'TS-101', companyId: 'COMP-01', date: '07 Dec 2026', empId: 'EMP-101', employee: 'Sumit Gopanwar', dept: 'IT Department', workMode: 'Work From Home (WFH)', project: 'HRMS & Payroll Portal', hours: 8.5, tasks: 'Scaled employee directory to 29 staff across IT, Sales & Field Operations with department filters.', status: 'Submitted' },
    { id: 'TS-102', companyId: 'COMP-01', date: '07 Dec 2026', empId: 'EMP-106', employee: 'Vikram Deshmukh', dept: 'IT Department', workMode: 'Work From Office (WFO)', project: 'HRMS & Payroll Portal', hours: 8.5, tasks: 'Reviewed multi-tenant architecture, optional EPF/ESI/PT/TDS rules, and production build.', status: 'Approved' },
    { id: 'TS-103', companyId: 'COMP-01', date: '07 Dec 2026', empId: 'EMP-116', employee: 'Meera Joshi', dept: 'Sales Department', workMode: 'Work From Office (WFO)', project: 'Novatech ERP Portal', hours: 8.0, tasks: 'Prepared Nagpur Adhiveshan enterprise demo deck and enterprise client proposals.', status: 'Submitted' },
  ],

  weeklyReportSubmissions: [
    { id: 'WR-101', companyId: 'COMP-01', empId: 'EMP-101', employee: 'Sumit Gopanwar', dept: 'IT Department', weekRange: '01 Dec – 07 Dec 2026', totalHours: '42.5 hrs', wfoDays: 4, wfhDays: 1, summary: 'Completed full TIBE Allianz ERP prototype (HRM + CRM + Accounts) with 29 employee profiles.', submittedAt: '07 Dec 2026, 03:30 PM', status: 'Submitted to Gaurav Sir' },
  ],

  hrRequests: [
    { id: 1, companyId: 'COMP-01', expenseCategory: 'Client Meetings & Food', type: 'Client Visit Expense (Food > ₹500 Approval)', empId: 'EMP-104', employee: 'Rohan Kulkarni', detail: 'TIBE Client Hub Sec 18 (Room 471) • Petrol/Bike: 16 km (₹128) + Food ₹620 [EXCEEDS ₹500 LIMIT]', amount: '₹748', foodOverLimit: true, photoPreview: 'Receipt_EMP-104_KoparKhairane.jpg', status: 'Pending Approval' },
    { id: 2, companyId: 'COMP-01', expenseCategory: 'Petrol', type: 'Client Visit Expense (Bike + Food)', empId: 'EMP-105', employee: 'Siddharth Rao', detail: 'TechMatrix India (Thane) • Petrol/Bike: 18 km (₹144) + Food ₹420 (Within ₹500 Cap)', amount: '₹564', foodOverLimit: false, photoPreview: 'Sample_Receipt_TechMatrix.jpg', status: 'Approved' },
    { id: 3, companyId: 'COMP-01', expenseCategory: 'Client Meetings', type: 'Client Visit Expense (Train + Food)', empId: 'EMP-121', employee: 'Manish Tiwari', detail: 'Novatech Solutions (BKC) • Train: 32 km (₹64) + Food ₹380 (Within ₹500 Cap)', amount: '₹444', foodOverLimit: false, photoPreview: 'Receipt_BKC_Train.jpg', status: 'Approved' },
    { id: 4, companyId: 'COMP-01', expenseCategory: 'Leave', type: 'Casual Leave', empId: 'EMP-102', employee: 'Divya Devre', detail: '1 Day (11 Dec 2026) — College Exam Documentation', amount: '1 Day', foodOverLimit: false, status: 'Pending Approval' },
  ],

  payrollWizardSteps: [
    { step: 1, title: 'Leave, Attendance & Payable Units', subtitle: '94/100 present today • Office, WFH & Client Visits synced', completed: true },
    { step: 2, title: 'New Joinees & Exits', subtitle: '29 active profiles & exempt flags verified', completed: true },
    { step: 3, title: 'Bonus, Salary Revisions & Overtime', subtitle: 'Q4 salary & stipend revisions verified', completed: true },
    { step: 4, title: 'Reimbursements & Loan EMI Deductions', subtitle: 'Active employee loan EMIs & travel claims synced', completed: true },
    { step: 5, title: 'Salaries on Hold & Arrears', subtitle: '0 salaries on hold • ₹0 pending arrears', completed: true },
    { step: 6, title: 'Optional Statutory Deductions (EPF, ESI, PT, TDS)', subtitle: 'Per-employee tax/PF selection enabled (Any / All / None)', completed: true },
  ],

  deals: [
    { id: 1, companyId: 'COMP-01', company: 'Novatech Solutions Pvt Ltd', contactPerson: 'Rajeshwari Menon (CTO)', gstin: '27AABCN1234F1Z5', title: 'Enterprise ERP & Web Portal', pipeline: 'IT Services', stage: 'Proposal', value: 650000, owner: 'Rohit Verma', winProb: '82%', timeline: ['07 Dec: Manish Tiwari completed BKC client walkthrough'] },
    { id: 2, companyId: 'COMP-01', company: 'TechMatrix India Pvt Ltd', contactPerson: 'Siddharth Joshi (VP Ops)', gstin: '27AABCT5521L1Z9', title: 'Mobile Field App v2.0', pipeline: 'IT Services', stage: 'Negotiation', value: 480000, owner: 'Meera Joshi', winProb: '91%', timeline: ['07 Dec: UAT signed off by Siddharth Rao'] },
    { id: 3, companyId: 'COMP-01', company: 'DataPro Retail Systems', contactPerson: 'Neha Kulkarni (HR Head)', gstin: '27AABCD9012M1Z1', title: 'PeopleOS HRMS SaaS License (150 Seats)', pipeline: 'Software Products', stage: 'Qualified', value: 360000, owner: 'Aditya Chavan', winProb: '74%', timeline: ['05 Dec: 14-day sandbox trial activated'] },
    { id: 4, companyId: 'COMP-01', company: 'Vidarbha Agro & Infra Corp (Nagpur)', contactPerson: 'Deshmukh Group Director', gstin: '27AABCV8810K1Z3', title: 'Multi-Branch ERP & Attendance Rollout', pipeline: 'IT Services', stage: 'New', value: 950000, owner: 'Gaurav Sir', winProb: '68%', timeline: ['07 Dec: Scheduled live demo at Nagpur Adhiveshan'] },
  ],

  estimates: [
    { id: 'EST-2026-041', companyId: 'COMP-01', client: 'Novatech Solutions Pvt Ltd', title: 'Enterprise ERP & Web Portal (Phase 1)', amount: 650000, gst: 117000, validUntil: '20 Dec 2026', status: 'Sent to Client' },
    { id: 'EST-2026-042', companyId: 'COMP-01', client: 'Vidarbha Agro & Infra Corp (Nagpur)', title: 'Multi-Branch HRMS + CRM + Accounts Suite', amount: 950000, gst: 171000, validUntil: '25 Dec 2026', status: 'Ready for Adhiveshan' },
  ],

  projects: [
    { id: 101, companyId: 'COMP-01', name: 'Enterprise ERP & Web Portal', client: 'Novatech Solutions Pvt Ltd', progress: 70, loggedHours: 224, estimatedHours: 320, milestone: 'Milestone 2: Multi-Company HRMS & API', team: 'Vikram D., Sneha I., Sumit G., Divya D.', deadline: '18 Dec 2026' },
    { id: 102, companyId: 'COMP-01', name: 'Mobile Field App v2.0', client: 'TechMatrix India Pvt Ltd', progress: 85, loggedHours: 170, estimatedHours: 200, milestone: 'Milestone 3: Production Go-Live', team: 'Pranav J., Siddharth R., Rohan K.', deadline: '14 Dec 2026' },
  ],

  supportTickets: [
    { id: 'TKT-108', companyId: 'COMP-01', client: 'Novatech Solutions Pvt Ltd', subject: 'Optional EPF/ESI/PT/TDS Configuration & 360° Employee Stationery', priority: 'High', assignedTo: 'Sumit Gopanwar', status: 'In Progress' },
  ],

  amcRenewals: [
    { id: 'AMC-01', companyId: 'COMP-01', client: 'Novatech Solutions Pvt Ltd', service: 'Annual ERP Support & Wildcard SSL', renewalDate: '18 Dec 2026', amount: 145000, alert: 'Due in 11 Days' },
  ],

  complianceStatus: [
    { code: 'EPF', name: 'Employees Provident Fund (12% on ₹25k Cap — Opt-In Staff)', dueDate: '15 Dec 2026', amount: '₹1,48,500', status: 'Ready to File' },
    { code: 'ESIC', name: 'Employees State Insurance (0.75% + 3.25% — Opt-In Staff)', dueDate: '15 Dec 2026', amount: '₹18,200', status: 'Needs Review' },
    { code: 'PT-MH', name: 'Maharashtra Professional Tax (₹200/emp)', dueDate: '15 Dec 2026', amount: '₹19,400', status: 'Compliant' },
    { code: 'TDS', name: 'Income Tax TDS (Sec 192 / 194J)', dueDate: '07 Dec 2026', amount: '₹64,000', status: 'Due Today' },
  ],

  invoices: [
    { id: 'INV-2026-104', companyId: 'COMP-01', client: 'Novatech Solutions Pvt Ltd', project: 'Enterprise ERP — Milestone 1 Sign-Off', base: 250000, gst: 45000, total: 295000, status: 'Paid' },
    { id: 'INV-2026-105', companyId: 'COMP-01', client: 'TechMatrix India Pvt Ltd', project: 'Mobile Field App v2.0 — Milestone 2', base: 200000, gst: 36000, total: 236000, status: 'Sent' },
    { id: 'INV-2026-106', companyId: 'COMP-01', client: 'DataPro Retail Systems', project: 'PeopleOS HRMS Implementation Advance', base: 150000, gst: 27000, total: 177000, status: 'Overdue' },
  ],

  expenses: [
    { id: 1, companyId: 'COMP-01', category: 'HRMS Client Visit Claim', desc: 'Siddharth Rao — TechMatrix Thane (Bike 18km + Food ₹420)', amount: 564, status: 'Paid' },
    { id: 2, companyId: 'COMP-01', category: 'HRMS Client Visit Claim', desc: 'Manish Tiwari — Novatech BKC (Train 32km + Food ₹380)', amount: 444, status: 'Paid' },
    { id: 3, companyId: 'COMP-01', category: 'HRMS Client Visit Claim (Pending Approval)', desc: 'Rohan Kulkarni — Kopar Khairane Sec 18 (Bike 16km + Food ₹620)', amount: 748, status: 'Pending Payout' },
    { id: 4, companyId: 'COMP-01', category: 'Employee Loan Disbursement', desc: 'Divya Devre — Short-Term Salary Advance (LN-2026-03)', amount: 15000, status: 'Pending Payout' },
  ],
};