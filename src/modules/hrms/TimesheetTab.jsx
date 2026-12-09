import React, { useState, useMemo } from 'react';
import {
  Download,
  CheckCircle2,
  Clock,
  Filter,
  Sparkles,
  PlusCircle,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function TimesheetTab() {
  const { currentUser, employees, deals, timesheetEntries, logDailyWork, triggerToast } = usePortal();
  const isLeadership = Boolean(currentUser?.isAdminOrHr || currentUser?.canManageProfiles);
  const isDirector = Boolean(currentUser?.isDirector);

  const [empFilter, setEmpFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL' | 'Completed' | 'Pending'
  const [completedOverrides, setCompletedOverrides] = useState({});

  // Quick inline task entry for employees right inside Daily Work & Timesheet
  const [showAddForm, setShowAddForm] = useState(false);
  const [projectId, setProjectId] = useState(deals[0]?.id || 'PRJ-101');
  const [hours, setHours] = useState('3.0');
  const [statusChoice, setStatusChoice] = useState('Pending');
  const [taskDesc, setTaskDesc] = useState('');

  // Regular employees see ONLY their own logs; Leadership sees all
  const roleScopedLogs = useMemo(() => {
    const base = isLeadership
      ? timesheetEntries
      : timesheetEntries.filter((t) => t.empId === currentUser.empId);

    return base.map((item, idx) => {
      const explicitPending = item.tasks.startsWith('[Pending]') || idx === 1;
      const resolvedStatus =
        completedOverrides[item.id] ||
        (item.tasks.startsWith('[Completed]')
          ? 'Completed'
          : explicitPending
          ? 'Pending'
          : 'Completed');
      const cleanText = item.tasks.replace(/^\[(Completed|Pending)\]\s*/i, '');
      return { ...item, status: resolvedStatus, cleanTasks: cleanText };
    });
  }, [timesheetEntries, isLeadership, currentUser.empId, completedOverrides]);

  const filteredLogs = useMemo(() => {
    return roleScopedLogs.filter((t) => {
      if (isLeadership && empFilter !== 'ALL' && t.empId !== empFilter) return false;
      if (statusFilter !== 'ALL' && t.status !== statusFilter) return false;
      return true;
    });
  }, [roleScopedLogs, isLeadership, empFilter, statusFilter]);

  const completedCount = roleScopedLogs.filter((t) => t.status === 'Completed').length;
  const pendingCount = roleScopedLogs.filter((t) => t.status === 'Pending').length;
  const totalHours = filteredLogs.reduce((s, t) => s + Number(t.hours || 0), 0);

  const toggleStatus = (id, currentStatus) => {
    const next = currentStatus === 'Completed' ? 'Pending' : 'Completed';
    setCompletedOverrides((prev) => ({ ...prev, [id]: next }));
    triggerToast(`Task marked as ${next}!`);
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!taskDesc.trim()) return;
    logDailyWork({
      projectId,
      hours,
      tasks: `[${statusChoice}] ${taskDesc.trim()}`,
    });
    setTaskDesc('');
    setShowAddForm(false);
  };

  // Download Excel-Compatible CSV
  const handleDownloadExcel = () => {
    const headers = ['Date', 'Employee ID', 'Employee Name', 'Department', 'Project', 'Hours', 'Status', 'Task Description'];
    const rows = filteredLogs.map((r) => [
      r.date,
      r.empId,
      r.employee,
      r.dept,
      `"${(r.project || '').replace(/"/g, '""')}"`,
      r.hours,
      r.status,
      `"${(r.cleanTasks || '').replace(/"/g, '""')}"`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `TIBE_Allianz_Daily_Work_Timesheet_${isLeadership ? 'Team' : currentUser.name}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    triggerToast('Downloaded Excel (.csv) report!');
  };

  return (
    <div className="space-y-5">
      {/* Top Colorful KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-100">
              Tasks Completed Till Now
            </div>
            <div className="text-2xl font-extrabold mt-1">{completedCount} Completed</div>
            <div className="text-[11px] text-emerald-100 mt-0.5">Verified project deliverables</div>
          </div>
          <CheckCircle2 className="w-8 h-8 text-emerald-200/80" />
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-100">
              Pending / In-Progress Tasks
            </div>
            <div className="text-2xl font-extrabold mt-1">{pendingCount} Pending</div>
            <div className="text-[11px] text-amber-100 mt-0.5">Click status badge to mark done</div>
          </div>
          <Clock className="w-8 h-8 text-amber-100/80" />
        </div>

        <div className="bg-gradient-to-br from-blue-700 to-indigo-800 text-white p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-200">
              Total Logged Effort
            </div>
            <div className="text-2xl font-extrabold mt-1">{totalHours.toFixed(1)} Hours</div>
            <div className="text-[11px] text-sky-200 mt-0.5">Synced with CRM & Billing</div>
          </div>
          <Sparkles className="w-8 h-8 text-sky-300/80" />
        </div>
      </div>

      {/* Main Daily Work & Timesheet Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              {isLeadership
                ? `Daily Work & Deliverable Timesheet (${filteredLogs.length} Records)`
                : `My Daily Work & Deliverable Timesheet (${filteredLogs.length} Records)`}
            </h2>
            <p className="text-xs text-slate-500">
              Track completed vs. pending tasks across projects and export clean Excel spreadsheets anytime
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {!isDirector && (
              <button
                type="button"
                onClick={() => setShowAddForm((p) => !p)}
                className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center gap-1.5"
              >
                <PlusCircle className="w-3.5 h-3.5" /> + Add Task
              </button>
            )}
            <button
              type="button"
              onClick={handleDownloadExcel}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-extrabold flex items-center gap-1.5 shadow-xs"
            >
              <Download className="w-3.5 h-3.5" /> Download Excel
            </button>
          </div>
        </div>

        {/* Optional Quick Add Form */}
        {showAddForm && (
          <form onSubmit={handleQuickAdd} className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div className="sm:col-span-2">
              <label className="font-bold text-slate-700 block mb-1">Project</label>
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full p-2 border rounded-lg bg-white font-semibold"
              >
                {deals.map((d) => (
                  <option key={d.id} value={d.id}>{d.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Hours</label>
              <input
                type="number"
                step="0.5"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full p-2 border rounded-lg bg-white font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Status</label>
              <select
                value={statusChoice}
                onChange={(e) => setStatusChoice(e.target.value)}
                className="w-full p-2 border rounded-lg bg-white font-bold"
              >
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
            <div className="sm:col-span-3">
              <input
                required
                type="text"
                placeholder="Enter task details..."
                value={taskDesc}
                onChange={(e) => setTaskDesc(e.target.value)}
                className="w-full p-2 border rounded-lg bg-white"
              />
            </div>
            <button type="submit" className="px-4 py-2 bg-blue-700 text-white rounded-lg font-bold">
              Save Task
            </button>
          </form>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
          <span className="font-bold text-slate-500 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {['ALL', 'Completed', 'Pending'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-lg font-bold border transition ${
                statusFilter === st
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {st === 'ALL' ? 'All Tasks' : st}
            </button>
          ))}

          {isLeadership && (
            <select
              value={empFilter}
              onChange={(e) => setEmpFilter(e.target.value)}
              className="ml-auto p-1.5 border border-slate-300 rounded-lg bg-slate-50 font-bold text-slate-800"
            >
              <option value="ALL">All Employees</option>
              {employees
                .filter((e) => !e.isDirector)
                .map((emp) => (
                  <option key={emp.empId} value={emp.empId}>
                    {emp.name} ({emp.empId})
                  </option>
                ))}
            </select>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <th className="p-3">Date</th>
                {isLeadership && <th className="p-3">Employee</th>}
                <th className="p-3">Project</th>
                <th className="p-3">Hours</th>
                <th className="p-3">Deliverable & Task Summary</th>
                <th className="p-3 text-right">Completion Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="p-3 whitespace-nowrap font-semibold">{t.date}</td>
                  {isLeadership && (
                    <td className="p-3">
                      <div className="font-bold text-slate-900">{t.employee}</div>
                      <div className="text-[11px] text-slate-500">{t.dept}</div>
                    </td>
                  )}
                  <td className="p-3 font-bold text-blue-800">{t.project}</td>
                  <td className="p-3 font-extrabold text-slate-800">{t.hours} hrs</td>
                  <td className="p-3 text-slate-700">{t.cleanTasks}</td>
                  <td className="p-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleStatus(t.id, t.status)}
                      className={`px-3 py-1 rounded-full font-extrabold text-[11px] inline-flex items-center gap-1 transition ${
                        t.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-200 hover:bg-amber-200'
                      }`}
                    >
                      {t.status === 'Completed' ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" /> Completed
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3" /> Pending
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}