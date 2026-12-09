import React, { useState } from 'react';
import {
  UserPlus,
  CreditCard,
  BadgeCheck,
  Printer,
  ArrowLeft,
  Search,
  CheckCircle2,
  ShieldCheck,
  Phone,
  Mail,
  KeyRound,
  Copy,
  MessageCircle,
  Check,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { openWhatsAppMessage, openGmailCompose } from '../../utils/shareLinks';

export default function OnboardingTab() {
  const { currentUser, employees, createEmployeeProfile, triggerToast } = usePortal();
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('directory'); // 'directory' | 'create' | 'profile360'
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [credSent, setCredSent] = useState(false);

  const canManageProfiles = Boolean(currentUser?.isAdminOrHr || currentUser?.canManageProfiles);

  const [form, setForm] = useState({
    name: '',
    title: 'IT Developer Intern',
    department: 'IT Department',
    team: 'Core HRMS & ERP Web Squad',
    phone: '+91 98200 11223',
    email: '',
    loginId: '',
    password: '',
    employmentType: 'Full-Time',
    monthlySalary: 30000,
    address: 'Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai 400709',
    dob: '2000-06-15',
    joiningDate: '2026-12-09',
    bloodGroup: 'O+',
    statutoryFlags: { epf: false, esi: false, pt: false, tds: false },
  });

  const visibleEmployees = canManageProfiles
    ? employees
    : employees.filter((e) => e.empId === currentUser.empId);

  const filtered = visibleEmployees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.empId.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase()) ||
      e.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpen360 = (emp) => {
    setSelectedEmp(emp);
    setCredSent(false);
    setViewMode('profile360');
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const created = createEmployeeProfile(form);
    setForm((prev) => ({ ...prev, name: '', email: '', loginId: '', password: '' }));
    if (created) {
      setSelectedEmp(created);
      setCredSent(false);
      setViewMode('profile360');
    } else {
      setViewMode('directory');
    }
  };

  const copyCredentials = (emp) => {
    const text = `TIBE Allianz ERP Login\nName: ${emp.name}\nLogin ID: ${emp.loginId}\nPassword: ${emp.password}`;
    navigator.clipboard?.writeText(text);
    triggerToast(`✓ Copied Login ID & Password for ${emp.name}!`);
  };

  // ==================== VIEW A: FULL-PAGE NEW EMPLOYEE ONBOARDING FORM ====================
  if (viewMode === 'create' && canManageProfiles) {
    const suggestedId = `EMP-${101 + employees.length}`;
    return (
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setViewMode('directory')}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 font-bold flex items-center gap-1.5 text-slate-700"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <h2 className="text-base font-extrabold text-slate-900">
              New Employee Onboarding
            </h2>
          </div>
        </div>

        <form onSubmit={handleCreateSubmit} className="space-y-5 max-w-4xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="font-bold text-slate-800 block mb-1">Full Name *</label>
              <input
                required
                type="text"
                placeholder="e.g., Pranav Joshi"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 focus:bg-white font-semibold"
              />
            </div>

            <div>
              <label className="font-bold text-slate-800 block mb-1">Designation *</label>
              <input
                required
                type="text"
                placeholder="e.g., IT Developer Intern"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 focus:bg-white font-semibold"
              />
            </div>

            <div>
              <label className="font-bold text-slate-800 block mb-1">Department *</label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 focus:bg-white font-semibold"
              >
                <option value="IT Department">IT Department</option>
                <option value="Field Operations">Field Operations</option>
                <option value="HR Department">HR Department</option>
                <option value="Accounts Department">Accounts Department</option>
                <option value="Sales Department">Sales Department</option>
                <option value="Management">Management</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-800 block mb-1">Contact Number *</label>
              <input
                required
                type="text"
                placeholder="+91 98200 11223"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 focus:bg-white font-semibold"
              />
            </div>

            <div>
              <label className="font-bold text-slate-800 block mb-1">Email ID *</label>
              <input
                required
                type="email"
                placeholder="name@tibeallianz.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 focus:bg-white font-semibold"
              />
            </div>

            <div>
              <label className="font-bold text-slate-800 block mb-1">Monthly Salary (₹)</label>
              <input
                required
                type="number"
                value={form.monthlySalary}
                onChange={(e) => setForm({ ...form, monthlySalary: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 focus:bg-white font-extrabold text-blue-900"
              />
            </div>
          </div>

          {/* Portal Login ID & Password Assignment */}
          <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-3">
            <div className="font-extrabold text-indigo-950 flex items-center gap-1.5">
              <KeyRound className="w-4 h-4 text-indigo-700" />
              <span>Portal Login Credentials</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Login ID *</label>
                <input
                  required
                  type="text"
                  placeholder={suggestedId}
                  value={form.loginId}
                  onChange={(e) => setForm({ ...form, loginId: e.target.value })}
                  className="w-full p-2.5 border border-indigo-300 rounded-xl bg-white font-mono font-bold text-blue-900"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Password *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g., pranav@105"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full p-2.5 border border-indigo-300 rounded-xl bg-white font-mono font-bold text-blue-900"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-extrabold flex items-center gap-2 shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4" /> Save & Open 360° Card
            </button>
            <button
              type="button"
              onClick={() => setViewMode('directory')}
              className="px-4 py-3 border border-slate-300 rounded-xl font-bold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  // ==================== VIEW B: 360° EMPLOYEE PROFILE CARD PAGE ====================
  if (viewMode === 'profile360' && selectedEmp) {
    const f = selectedEmp.statutoryFlags || {};
    const tags = [f.epf && 'EPF', f.esi && 'ESI', f.pt && 'PT', f.tds && 'TDS'].filter(Boolean);

    return (
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setViewMode('directory')}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 font-bold flex items-center gap-1.5 text-slate-700"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                {selectedEmp.name} ({selectedEmp.empId})
              </h2>
              <p className="text-slate-500">
                {selectedEmp.title} • {selectedEmp.department}
              </p>
            </div>
          </div>

          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-1.5 hover:bg-slate-800"
          >
            <Printer className="w-3.5 h-3.5" /> Print Cards
          </button>
        </div>

        {/* Saved Portal Login Credentials + WhatsApp & Gmail Share */}
        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Portal Login Credentials</span>
              {credSent && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 inline-flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> Sent Successfully
                </span>
              )}
            </div>
            <div className="text-sm font-extrabold text-slate-900">
              ID: <span className="font-mono text-blue-800 bg-white px-2 py-0.5 rounded border">{selectedEmp.loginId}</span>
              <span className="mx-2 text-slate-400">|</span>
              Password: <span className="font-mono text-emerald-800 bg-white px-2 py-0.5 rounded border">{selectedEmp.password}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => copyCredentials(selectedEmp)}
              className="px-3 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl font-bold flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" /> Copy
            </button>

            <button
              type="button"
              onClick={() => {
                openWhatsAppMessage(
                  selectedEmp.phone,
                  `Welcome to TIBE Allianz Pvt Ltd, ${selectedEmp.name}!\n\nYour ERP Portal Login Credentials:\nLogin ID: ${selectedEmp.loginId}\nPassword: ${selectedEmp.password}`
                );
                setCredSent(true);
                triggerToast(`✓ Credentials sent to ${selectedEmp.name} on WhatsApp!`);
              }}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" /> Send WhatsApp
            </button>

            <button
              type="button"
              onClick={() => {
                openGmailCompose(
                  selectedEmp.email,
                  'Your TIBE Allianz ERP Portal Login Credentials',
                  `Hi ${selectedEmp.name},\n\nWelcome to TIBE Allianz Pvt Ltd!\n\nLogin ID: ${selectedEmp.loginId}\nPassword: ${selectedEmp.password}\n\nRegards,\nHR & IT Team`
                );
                setCredSent(true);
                triggerToast(`✓ Credentials sent to ${selectedEmp.name} via Gmail!`);
              }}
              className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" /> Send Gmail
            </button>
          </div>
        </div>

        {/* Contact & Compensation Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div>
            <span className="text-[10px] font-bold uppercase text-slate-400 block">Contact & Email</span>
            <div className="font-bold text-slate-900 mt-0.5 flex items-center gap-1">
              <Phone className="w-3 h-3 text-blue-700" /> {selectedEmp.phone}
            </div>
            <div className="text-slate-600 flex items-center gap-1 mt-0.5">
              <Mail className="w-3 h-3 text-blue-700" /> {selectedEmp.email}
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase text-slate-400 block">Joining & Schedule</span>
            <div className="font-bold text-slate-900 mt-0.5">DOJ: {selectedEmp.joiningDate}</div>
            <div className="text-slate-600">{selectedEmp.workingDays} (Off: {selectedEmp.weeklyOff})</div>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase text-slate-400 block">Salary & Tax</span>
            <div className="font-extrabold text-emerald-700 mt-0.5">
              ₹{Number(selectedEmp.monthlySalary).toLocaleString('en-IN')} / month
            </div>
            <div className="text-slate-600">
              Deductions: <b>{tags.length > 0 ? tags.join(', ') : 'Exempt'}</b>
            </div>
          </div>
        </div>

        {/* ID Card & Visiting Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
            <div className="font-extrabold text-slate-800 flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-blue-700" /> Employee ID Card
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-300 bg-white shadow-xs">
              <div className="bg-blue-950 text-white p-3 text-center">
                <div className="font-extrabold tracking-wide">TIBE ALLIANZ PVT LTD</div>
                <div className="text-[10px] text-sky-200">Sector 18, Kopar Khairane, Navi Mumbai</div>
              </div>
              <div className="p-4 text-center space-y-1.5">
                <div className="w-12 h-12 mx-auto rounded-full bg-blue-100 text-blue-900 font-extrabold flex items-center justify-center text-sm">
                  {selectedEmp.initials}
                </div>
                <div className="font-extrabold text-sm text-slate-900">{selectedEmp.name}</div>
                <div className="text-blue-700 font-bold">{selectedEmp.title}</div>
                <div className="text-[11px] text-slate-600 pt-2 border-t text-left space-y-0.5">
                  <div><b>Emp ID:</b> {selectedEmp.empId} • <b>Dept:</b> {selectedEmp.department}</div>
                  <div><b>Phone:</b> {selectedEmp.phone} • <b>Email:</b> {selectedEmp.email}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
            <div className="font-extrabold text-slate-800 flex items-center gap-1.5">
              <BadgeCheck className="w-4 h-4 text-emerald-700" /> Visiting Card
            </div>
            <div className="rounded-xl bg-slate-900 text-white p-5 space-y-3 shadow-md">
              <div className="flex justify-between items-center border-b border-white/15 pb-2">
                <span className="font-extrabold text-sky-300">TIBE ALLIANZ PVT LTD</span>
                <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded">Enterprise ERP</span>
              </div>
              <div>
                <div className="text-sm font-extrabold">{selectedEmp.name}</div>
                <div className="text-amber-300 font-semibold">
                  {selectedEmp.title} • {selectedEmp.department}
                </div>
              </div>
              <div className="text-[11px] text-slate-300 space-y-0.5 pt-1">
                <div>Phone: {selectedEmp.phone}</div>
                <div>Email: {selectedEmp.email}</div>
                <div>Office: Room No. 471, Sector 18, Kopar Khairane, Navi Mumbai</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== VIEW C: 360° EMPLOYEE DIRECTORY ====================
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-base font-extrabold text-slate-900">
            360° Employee Profiles ({visibleEmployees.length})
          </h2>
          {canManageProfiles && (
            <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Leadership
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl bg-slate-50"
            />
          </div>

          {canManageProfiles && (
            <button
              onClick={() => setViewMode('create')}
              className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-xs"
            >
              <UserPlus className="w-3.5 h-3.5" /> + New Employee
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <th className="p-3">Employee & Login ID</th>
              <th className="p-3">Role & Dept</th>
              <th className="p-3">Contact & Email</th>
              {canManageProfiles && <th className="p-3">Password</th>}
              <th className="p-3 text-right">Profile</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((emp) => (
              <tr key={emp.empId} className="hover:bg-slate-50">
                <td className="p-3 font-bold text-slate-900">
                  {emp.name} <span className="font-mono text-blue-700">({emp.loginId})</span>
                </td>
                <td className="p-3">
                  <div className="font-bold text-slate-800">{emp.title}</div>
                  <div className="text-[11px] text-slate-500">{emp.department}</div>
                </td>
                <td className="p-3">
                  <div className="font-semibold text-slate-700">{emp.phone}</div>
                  <div className="text-[11px] text-blue-700">{emp.email}</div>
                </td>
                {canManageProfiles && (
                  <td className="p-3 font-mono font-bold text-slate-600">{emp.password}</td>
                )}
                <td className="p-3 text-right">
                  <button
                    onClick={() => handleOpen360(emp)}
                    className="px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg font-bold hover:bg-indigo-100"
                  >
                    360° Card →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}