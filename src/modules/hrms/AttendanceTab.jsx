import React, { useState } from 'react';
import {
  Clock,
  LogIn,
  LogOut,
  PlusCircle,
  AlertTriangle,
  CheckCircle2,
  UserCheck,
  CalendarOff,
  FileSpreadsheet,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function AttendanceTab() {
  const {
    currentUser,
    employees,
    attendanceRecords,
    currentUserAttendance,
    handleCheckIn,
    handleCheckOut,
    toggleEmployeeLateMark,
    hrRequests,
    deals,
    timesheetEntries,
    logDailyWork,
    setSubTab,
  } = usePortal();

  const isLeadership = Boolean(currentUser?.isAdminOrHr || currentUser?.canManageProfiles);
  const isDirector = Boolean(currentUser?.isDirector);

  const [projectId, setProjectId] = useState(deals[0]?.id || 'PRJ-101');
  const [customSpecialProject, setCustomSpecialProject] = useState('');
  const [clientName, setClientName] = useState('');
  const [hours, setHours] = useState('4.5');
  const [tasks, setTasks] = useState('');
  const [taskStatus, setTaskStatus] = useState('Completed');

  const handleTaskSubmit = (e) => {
    e.preventDefault();
    if (!tasks.trim()) return;
    logDailyWork({
      projectId,
      customSpecialProject,
      clientName,
      hours,
      tasks: `[${taskStatus}] ${tasks.trim()}`,
    });
    setCustomSpecialProject('');
    setClientName('');
    setTasks('');
  };

  // Identify employees on approved leave today
  const approvedLeavesToday = hrRequests.filter(
    (r) => r.category === 'Leave' && r.status === 'Approved'
  );
  const onLeaveEmpIds = new Set(approvedLeavesToday.map((r) => r.empId));

  const staffListForAttendance = employees.filter((e) => !e.isDirector);

  return (
    <div className="space-y-6">
      {/* 1. PERSONAL CHECK-IN / CHECK-OUT CARD (Hidden for Director Gaurav Tibe) */}
      {!isDirector && (
        <div className="bg-gradient-to-r from-white via-blue-50/40 to-indigo-50/40 p-5 rounded-2xl border border-blue-200/80 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-blue-600 text-white px-2.5 py-0.5 rounded-full">
                My Shift Clock • {currentUser.name} ({currentUser.empId})
              </span>
              <h2 className="text-base font-extrabold text-slate-900 mt-1.5">
                {onLeaveEmpIds.has(currentUser.empId)
                  ? 'You are on Approved Leave Today'
                  : currentUserAttendance.isCheckedIn
                  ? `Checked In at ${currentUserAttendance.checkInTime}`
                  : currentUserAttendance.checkOutTime
                  ? `Checked Out at ${currentUserAttendance.checkOutTime}`
                  : 'Not Checked In Yet (Shift Cutoff: 09:30 AM)'}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={handleCheckIn}
                disabled={currentUserAttendance.isCheckedIn}
                className="px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 flex items-center gap-1.5 shadow-xs"
              >
                <LogIn className="w-4 h-4" /> Check In
              </button>
              <button
                onClick={handleCheckOut}
                disabled={!currentUserAttendance.isCheckedIn}
                className="px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-40 flex items-center gap-1.5 shadow-xs"
              >
                <LogOut className="w-4 h-4" /> Check Out
              </button>
            </div>
          </div>

          {currentUserAttendance.isLate && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Late Mark Alert: {currentUserAttendance.lateReason || 'Checked in after 09:30 AM'}</span>
            </div>
          )}
        </div>
      )}

      {/* 2. LEADERSHIP TEAM ATTENDANCE, ON-LEAVE BANNER & LATE MARK MONITOR */}
      {isLeadership && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-blue-700" />
                <span>Team Shift Check-In, On-Leave & Late Mark Monitor</span>
              </h2>
              <p className="text-xs text-slate-500">
                See exact punch-in times, who is on leave today, issue Late Mark alerts, or open the Daily Work & Timesheet module
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubTab('timesheet')}
              className="px-3.5 py-2 bg-indigo-700 hover:bg-indigo-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" /> Open Daily Work & Excel Export →
            </button>
          </div>

          {/* Highlight Strip: Who is On Leave Today */}
          {approvedLeavesToday.length > 0 && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-amber-950 font-bold">
                <CalendarOff className="w-4 h-4 text-amber-700 shrink-0" />
                <span>
                  On Approved Leave Today ({approvedLeavesToday.length}):{' '}
                  {approvedLeavesToday.map((lv) => `${lv.employee} (${lv.detail})`).join(' • ')}
                </span>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <th className="p-3">Employee</th>
                  <th className="p-3">Punch-In Time</th>
                  <th className="p-3">Attendance / Leave Status</th>
                  <th className="p-3">Current Project & Task</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {staffListForAttendance.map((emp) => {
                  const rec = attendanceRecords[emp.empId] || {};
                  const isOnLeave = onLeaveEmpIds.has(emp.empId);
                  const latestLog = timesheetEntries.find((t) => t.empId === emp.empId);

                  return (
                    <tr key={emp.empId} className="hover:bg-slate-50">
                      <td className="p-3">
                        <div className="font-extrabold text-slate-900">
                          {emp.name} <span className="font-mono text-slate-400">({emp.empId})</span>
                        </div>
                        <div className="text-[11px] text-slate-500">{emp.title}</div>
                      </td>
                      <td className="p-3 font-mono font-bold whitespace-nowrap">
                        {isOnLeave ? (
                          <span className="text-amber-700">On Leave</span>
                        ) : rec.checkInTime ? (
                          <span className="text-emerald-700 inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {rec.checkInTime}
                          </span>
                        ) : (
                          <span className="text-slate-400">Not Punched In</span>
                        )}
                      </td>
                      <td className="p-3">
                        {isOnLeave ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] inline-flex items-center gap-1">
                            <CalendarOff className="w-3 h-3" /> On Leave Today
                          </span>
                        ) : rec.isLate ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-[10px] inline-flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> Late Marked
                          </span>
                        ) : rec.checkInTime ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Present • On-Time
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px]">
                            Pending Check-In
                          </span>
                        )}
                      </td>
                      <td className="p-3">
                        {isOnLeave ? (
                          <span className="text-slate-400 italic">No active task (Leave)</span>
                        ) : (
                          <>
                            <div className="font-bold text-blue-800">{latestLog?.project || 'Assigned Sprint'}</div>
                            <div className="text-[11px] text-slate-500 truncate max-w-xs">
                              {latestLog?.tasks || 'Awaiting daily worksheet update'}
                            </div>
                          </>
                        )}
                      </td>
                      <td className="p-3 text-right whitespace-nowrap space-x-1.5">
                        {!isOnLeave && (
                          <button
                            type="button"
                            onClick={() => toggleEmployeeLateMark(emp.empId)}
                            className={`px-2.5 py-1 rounded-lg font-bold text-[11px] ${
                              rec.isLate
                                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                            }`}
                          >
                            {rec.isLate ? 'Clear Late' : 'Mark Late'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setSubTab('timesheet')}
                          className="px-3 py-1 bg-blue-700 text-white rounded-lg font-bold text-[11px] hover:bg-blue-800"
                        >
                          Timesheet →
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. QUICK DAILY TASK LOGGER FOR EMPLOYEES (Syncs straight to Module 03) */}
      {!isDirector && (
        <form onSubmit={handleTaskSubmit} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-blue-700" />
              <span>Submit Daily Work Entry (Syncs to Daily Work & Timesheet)</span>
            </h3>
            <button
              type="button"
              onClick={() => setSubTab('timesheet')}
              className="text-xs font-bold text-indigo-700 hover:underline"
            >
              View My Full Timesheet & Excel →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div className="md:col-span-2">
              <label className="font-bold text-slate-700 block mb-1">Ongoing Project</label>
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-semibold"
              >
                {deals.map((d) => (
                  <option key={d.id} value={d.id}>
                    [{d.stage}] {d.title} — {d.company}
                  </option>
                ))}
                <option value="__NEW_SPECIAL__">+ New Special Project</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Hours Spent</label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                max="16"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-xl font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Task Status</label>
              <select
                value={taskStatus}
                onChange={(e) => setTaskStatus(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-bold"
              >
                <option value="Completed">✓ Completed</option>
                <option value="Pending">⏳ Pending / In Progress</option>
              </select>
            </div>
          </div>

          {projectId === '__NEW_SPECIAL__' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs">
              <div>
                <label className="font-bold text-indigo-950 block mb-1">Special Project Name *</label>
                <input
                  required
                  type="text"
                  value={customSpecialProject}
                  onChange={(e) => setCustomSpecialProject(e.target.value)}
                  className="w-full p-2 border border-indigo-200 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="font-bold text-indigo-950 block mb-1">Client Name</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full p-2 border border-indigo-200 rounded-lg bg-white"
                />
              </div>
            </div>
          )}

          <div className="text-xs">
            <label className="font-bold text-slate-700 block mb-1">Work Description *</label>
            <textarea
              required
              rows={2}
              placeholder="Describe tasks completed or pending..."
              value={tasks}
              onChange={(e) => setTasks(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded-xl"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold shadow-xs"
          >
            Save to Daily Work & Timesheet
          </button>
        </form>
      )}
    </div>
  );
}