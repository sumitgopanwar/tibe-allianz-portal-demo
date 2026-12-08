import React, { useState } from 'react';
import { UserPlus, CreditCard, BadgeCheck, Printer, X, Search } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function OnboardingTab() {
  const { employees, createEmployeeProfile } = usePortal();
  const [search, setSearch] = useState('');
  const [inspectEmp, setInspectEmp] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    title: 'Software Developer',
    department: 'IT Department',
    team: 'Core HRMS & ERP Squad',
    employmentType: 'Full-Time',
    monthlySalary: 45000,
    phone: '+91 98200 11223',
    address: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai 400709',
    dob: '1999-12-09',
    joiningDate: '2026-12-08',
    statutoryFlags: { epf: false, esi: false, pt: false, tds: false },
  });

  const filtered = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.empId.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    createEmployeeProfile(form);
    setCreateOpen(false);
    setForm((prev) => ({ ...prev, name: '' }));
  };

  return (
    <div className="space-y-5">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              360° Employee Profiles & Stationery ({employees.length} Staff)
            </h2>
            <p className="text-xs text-slate-500">
              Inspect ID Cards, Corporate Visiting Cards, Leave Balances, or create new profiles with optional tax/PF settings
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, ID or dept..."
                className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl bg-slate-50"
              />
            </div>
            <button
              onClick={() => setCreateOpen(true)}
              className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" /> + Create Profile
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <th className="p-3">Employee & ID</th>
                <th className="p-3">Department & Team</th>
                <th className="p-3">Role & Type</th>
                <th className="p-3">Statutory Deductions</th>
                <th className="p-3">Monthly Salary</th>
                <th className="p-3 text-right">Stationery</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((emp) => {
                const f = emp.statutoryFlags || {};
                const tags = [f.epf && 'EPF', f.esi && 'ESI', f.pt && 'PT', f.tds && 'TDS'].filter(Boolean);
                return (
                  <tr key={emp.empId} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">
                      {emp.name} <span className="font-mono text-slate-500">({emp.empId})</span>
                    </td>
                    <td className="p-3">
                      <span className="font-semibold text-slate-800">{emp.department}</span>
                      <div className="text-[11px] text-slate-500">{emp.team}</div>
                    </td>
                    <td className="p-3">
                      <div>{emp.title}</div>
                      <div className="text-[11px] text-slate-500">{emp.employmentType} • DOJ: {emp.joiningDate}</div>
                    </td>
                    <td className="p-3">
                      {tags.length > 0 ? (
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold text-[10px]">
                          {tags.join(', ')}
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[10px]">
                          None (Exempt)
                        </span>
                      )}
                    </td>
                    <td className="p-3 font-extrabold">₹{Number(emp.monthlySalary).toLocaleString('en-IN')}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => setInspectEmp(emp)}
                        className="px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg font-bold hover:bg-indigo-100"
                      >
                        360° Profile & Cards
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 360° Profile & Stationery Modal */}
      {inspectEmp && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl text-xs">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">{inspectEmp.name} ({inspectEmp.empId})</h3>
                <p className="text-slate-500">{inspectEmp.title} • {inspectEmp.department} • {inspectEmp.team}</p>
              </div>
              <button onClick={() => setInspectEmp(null)} className="p-1.5 rounded-lg hover:bg-slate-100"><X className="w-4 h-4" /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* ID Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                <div className="flex justify-between items-center font-bold text-slate-800">
                  <span className="flex items-center gap-1.5"><CreditCard className="w-4 h-4 text-blue-700" /> Employee ID Card</span>
                  <button onClick={() => window.print()} className="text-blue-700 underline flex items-center gap-1"><Printer className="w-3 h-3" /> Print</button>
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-300 bg-white shadow-xs">
                  <div className="bg-blue-900 text-white p-3 text-center">
                    <div className="font-extrabold tracking-wide">TIBE ALLIANZ PVT LTD</div>
                    <div className="text-[10px] text-sky-200">Sector 18, Kopar Khairane, Navi Mumbai</div>
                  </div>
                  <div className="p-4 text-center space-y-1.5">
                    <div className="w-12 h-12 mx-auto rounded-full bg-blue-100 text-blue-900 font-extrabold flex items-center justify-center text-sm">
                      {inspectEmp.initials}
                    </div>
                    <div className="font-extrabold text-sm">{inspectEmp.name}</div>
                    <div className="text-blue-700 font-bold">{inspectEmp.title}</div>
                    <div className="text-[11px] text-slate-600 pt-2 border-t text-left space-y-0.5">
                      <div><b>ID:</b> {inspectEmp.empId} • <b>Blood:</b> {inspectEmp.bloodGroup || 'O+'}</div>
                      <div><b>Phone:</b> {inspectEmp.phone}</div>
                      <div><b>Work Week:</b> {inspectEmp.workingDays} (Off: {inspectEmp.weeklyOff})</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visiting Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                <div className="flex justify-between items-center font-bold text-slate-800">
                  <span className="flex items-center gap-1.5"><BadgeCheck className="w-4 h-4 text-emerald-700" /> Corporate Visiting Card</span>
                  <button onClick={() => window.print()} className="text-emerald-700 underline flex items-center gap-1"><Printer className="w-3 h-3" /> Print</button>
                </div>
                <div className="rounded-xl bg-slate-900 text-white p-5 space-y-3 shadow-md">
                  <div className="flex justify-between items-center border-b border-white/15 pb-2">
                    <span className="font-extrabold text-sky-300">TIBE ALLIANZ PVT LTD</span>
                    <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded">Enterprise ERP</span>
                  </div>
                  <div>
                    <div className="text-sm font-extrabold">{inspectEmp.name}</div>
                    <div className="text-amber-300 font-semibold">{inspectEmp.title} • {inspectEmp.department}</div>
                  </div>
                  <div className="text-[11px] text-slate-300 space-y-0.5 pt-1">
                    <div>Phone: {inspectEmp.phone}</div>
                    <div>Email: {inspectEmp.email}</div>
                    <div>Office: Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Leave Balances Strip */}
            <div className="p-3.5 rounded-xl bg-slate-50 border space-y-2">
              <div className="font-bold text-slate-800">Leave Balances (Days):</div>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 text-center">
                {[
                  { label: 'Sick', val: inspectEmp.leaveBalances?.sick ?? 5 },
                  { label: 'Casual', val: inspectEmp.leaveBalances?.casual ?? 6 },
                  { label: 'Earned', val: inspectEmp.leaveBalances?.earned ?? 12 },
                  { label: 'Comp-Off', val: inspectEmp.leaveBalances?.compOff ?? 1 },
                  { label: 'Event', val: inspectEmp.leaveBalances?.event ?? 2 },
                  { label: 'Paid Total', val: inspectEmp.leaveBalances?.paid ?? 26 },
                  { label: 'LOP', val: inspectEmp.leaveBalances?.lop ?? 0 },
                ].map((lv) => (
                  <div key={lv.label} className="p-2 rounded-lg bg-white border">
                    <div className="text-[10px] text-slate-400 font-bold">{lv.label}</div>
                    <div className="font-extrabold text-slate-900">{lv.val}d</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create New Profile Modal */}
      {createOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-xl">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-extrabold">Create New Employee Profile</h3>
              <button type="button" onClick={() => setCreateOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="font-bold block mb-1">Full Name</label>
                <input required type="text" placeholder="e.g., Pranav Joshi" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full p-2 border rounded-xl" />
              </div>
              <div>
                <label className="font-bold block mb-1">Designation</label>
                <input required type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full p-2 border rounded-xl" />
              </div>
              <div>
                <label className="font-bold block mb-1">Department</label>
                <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="w-full p-2 border rounded-xl">
                  <option value="IT Department">IT Department</option>
                  <option value="Sales Department">Sales Department</option>
                  <option value="Field Operations">Field Operations</option>
                  <option value="HR Department">HR Department</option>
                  <option value="Accounts Department">Accounts Department</option>
                </select>
              </div>
              <div>
                <label className="font-bold block mb-1">Monthly Salary (₹)</label>
                <input type="number" value={form.monthlySalary} onChange={(e) => setForm({ ...form, monthlySalary: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border space-y-2">
              <div className="font-bold text-slate-800">Optional Salary Deductions (EPF, ESI, PT, TDS or None):</div>
              <div className="flex flex-wrap gap-2">
                {['epf', 'esi', 'pt', 'tds'].map((k) => (
                  <label key={k} className="px-2.5 py-1 rounded border bg-white font-bold uppercase flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.statutoryFlags[k]}
                      onChange={(e) => setForm((p) => ({ ...p, statutoryFlags: { ...p.statutoryFlags, [k]: e.target.checked } }))}
                    />
                    {k}
                  </label>
                ))}
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, statutoryFlags: { epf: false, esi: false, pt: false, tds: false } }))}
                  className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 font-bold"
                >
                  None (Exempt)
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setCreateOpen(false)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
              <button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Save Profile</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}