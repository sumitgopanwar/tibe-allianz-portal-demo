import { motion } from 'framer-motion';
import {
  Clock,
  Printer,
  MapPin,
  CreditCard,
  BadgeCheck,
  Phone,
  Mail,
  Home,
} from 'lucide-react';
import { calculateDynamicPayslip } from '../utils/payslip';
import { usePortal } from '../context/PortalContext';

export default function EmployeeProfileView({ emp }) {
  const {
    currentCompany,
    setEmployees,
    loansList,
    attendanceLogs,
    hrRequests,
    profileSectionTab,
    setProfileSectionTab,
    setActiveModal,
    triggerToast,
    openPayslipCustomizer,
  } = usePortal();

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
}
