import React, { useState } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function AttendanceTab() {
  const {
    currentUser,
    currentUserAttendance,
    handleCheckIn,
    handleCheckOut,
    deals,
    timesheetEntries,
    logDailyWork,
    setActiveSuite,
    setSubTab,
  } = usePortal();

  const [viewMode, setViewMode] = useState('week'); // 'day' | 'week'
  const [form, setForm] = useState({
    projectId: deals[0]?.id || 'PRJ-101',
    customSpecialProject: '',
    clientName: '',
    hours: '4.0',
    tasks: '',
  });

  const isSpecialNew = form.projectId === '__NEW_SPECIAL__';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.tasks.trim()) return;
    if (isSpecialNew && !form.customSpecialProject.trim()) return;
    logDailyWork(form);
    setForm((prev) => ({ ...prev, customSpecialProject: '', clientName: '', tasks: '' }));
  };

  const visibleLogs = timesheetEntries.filter((t) =>
    viewMode === 'day' ? t.date === '08 Dec 2026' : true
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Clean Check-In / Check-Out Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col justify-between space-y-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
              Attendance • {currentUser.department}
            </span>
            <h2 className="text-base font-extrabold text-slate-900 mt-2">{currentUser.name}</h2>
            <p className="text-xs text-slate-500">Tuesday, 08 December 2026</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Current Status:</span>
              <span className={`font-bold ${currentUserAttendance.isCheckedIn ? 'text-emerald-700' : 'text-slate-600'}`}>
                {currentUserAttendance.isCheckedIn ? '● Checked In' : '○ Checked Out'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Check-In Time:</span>
              <span className="font-mono font-bold text-slate-900">{currentUserAttendance.checkInTime || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Check-Out Time:</span>
              <span className="font-mono font-bold text-slate-900">{currentUserAttendance.checkOutTime || '—'}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleCheckIn}
              disabled={currentUserAttendance.isCheckedIn}
              className={`py-2.5 rounded-xl text-xs font-bold text-white transition ${
                currentUserAttendance.isCheckedIn ? 'bg-slate-300 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              Check In
            </button>
            <button
              onClick={handleCheckOut}
              disabled={!currentUserAttendance.isCheckedIn}
              className={`py-2.5 rounded-xl text-xs font-bold text-white transition ${
                !currentUserAttendance.isCheckedIn ? 'bg-slate-300 cursor-not-allowed' : 'bg-rose-600 hover:bg-rose-700'
              }`}
            >
              Check Out
            </button>
          </div>
        </div>

        {/* Daily Task Sheet (Existing Project OR New Special Project -> Auto-Syncs to CRM) */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4 text-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Daily Task Sheet</h2>
              <p className="text-slate-500">
                Pick a CRM project (or add a <b>Special Project</b>) — your name & hours sync automatically to <b>CRM</b> and <b>Accounts</b>
              </p>
            </div>
            <span className="text-[11px] font-bold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-lg">
              HRMS ↔ CRM Linked
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="font-bold text-slate-700 block mb-1">Project</label>
              <select
                value={form.projectId}
                onChange={(e) => setForm({ ...form, projectId: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-semibold"
              >
                {deals.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title} — {d.company} ({d.stage})
                  </option>
                ))}
                <option value="__NEW_SPECIAL__">+ New Special Project (Auto-Add to CRM)</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Hours Worked</label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                max="16"
                value={form.hours}
                onChange={(e) => setForm({ ...form, hours: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-xl font-bold"
              />
            </div>
          </div>

          {isSpecialNew && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-indigo-50/70 border border-indigo-200">
              <div>
                <label className="font-bold text-indigo-950 block mb-1 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Special Project Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g., AI ScamShield Enterprise Pilot"
                  value={form.customSpecialProject}
                  onChange={(e) => setForm({ ...form, customSpecialProject: e.target.value })}
                  className="w-full p-2 border border-indigo-300 rounded-lg bg-white font-semibold"
                />
              </div>
              <div>
                <label className="font-bold text-indigo-950 block mb-1">Client / Department</label>
                <input
                  type="text"
                  placeholder="e.g., Internal R&D / Client Name"
                  value={form.clientName}
                  onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                  className="w-full p-2 border border-indigo-300 rounded-lg bg-white"
                />
              </div>
            </div>
          )}

          <div>
            <label className="font-bold text-slate-700 block mb-1">What did you work on today?</label>
            <textarea
              rows={2}
              required
              placeholder="Write clearly what you built, tested, or delivered..."
              value={form.tasks}
              onChange={(e) => setForm({ ...form, tasks: e.target.value })}
              className="w-full p-2.5 border border-slate-300 rounded-xl"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Save Daily Sheet & Sync CRM
            </button>
          </div>
        </form>
      </div>

      {/* Neat Daily / Weekly Timesheet View */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">Daily & Weekly Timesheet Sheet</h3>
            <p className="text-xs text-slate-500">
              Total Logged: <b>{visibleLogs.reduce((sum, t) => sum + Number(t.hours || 0), 0).toFixed(1)} hrs</b>
            </p>
          </div>

          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1 rounded-lg font-bold ${
                viewMode === 'day' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              By Day (08 Dec)
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1 rounded-lg font-bold ${
                viewMode === 'week' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              By Week
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <th className="p-3">Day</th>
                <th className="p-3">Employee</th>
                <th className="p-3">Linked CRM Project</th>
                <th className="p-3">Work Completed</th>
                <th className="p-3 text-right">Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleLogs.map((ts) => (
                <tr key={ts.id} className="hover:bg-slate-50">
                  <td className="p-3 font-semibold text-slate-600 whitespace-nowrap">{ts.dayGroup}</td>
                  <td className="p-3 font-bold text-slate-900 whitespace-nowrap">{ts.employee}</td>
                  <td className="p-3">
                    <button
                      onClick={() => {
                        setActiveSuite('crm');
                        setSubTab('pipeline');
                      }}
                      className="font-bold text-blue-700 hover:underline text-left"
                    >
                      {ts.project}
                    </button>
                  </td>
                  <td className="p-3 text-slate-600">{ts.tasks}</td>
                  <td className="p-3 text-right font-extrabold text-emerald-700 whitespace-nowrap">{ts.hours}h</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}