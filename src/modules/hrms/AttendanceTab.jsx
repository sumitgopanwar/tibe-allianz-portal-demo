import {
  Home,
  Send,
  MessageSquare,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function AttendanceTab() {
  const {
    currentUser,
    isEmployeeMode,
    employees,
    setAttendanceLogs,
    setPunchedInMap,
    todayWorkMode,
    setTodayWorkMode,
    isCurrentUserPunchedIn,
    triggerToast,
    sendAutomatedSmsAlert,
    companyAttendance,
    lateEmployeesList,
    presentTodayMetrics,
  } = usePortal();

  return (
    <>
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-xs space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                            Live Attendance Summary — 07 Dec 2026
                          </span>
                          <h2 className="text-base font-extrabold text-slate-900 mt-1">
                            Total Present Today: {presentTodayMetrics.totalPresent} / {presentTodayMetrics.totalStrength} Employees (94%)
                          </h2>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <select value={todayWorkMode} onChange={(e) => setTodayWorkMode(e.target.value)} className="text-xs font-semibold bg-slate-50 border rounded-xl px-3 py-2">
                            <option value="Work From Office (WFO)">Work From Office (WFO)</option>
                            <option value="Work From Home (WFH)">Work From Home (WFH)</option>
                          </select>
                          <button
                            onClick={() => {
                              const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                              if (!isCurrentUserPunchedIn) {
                                setPunchedInMap((prev) => ({ ...(prev || {}), [currentUser.empId]: true }));
                                setAttendanceLogs((prev) => [
                                  { id: `ATT-${Date.now()}`, companyId: 'COMP-01', date: '07 Dec 2026 (Today)', empId: currentUser.empId, employee: currentUser.name, dept: currentUser.department, workMode: todayWorkMode, clockIn: now, clockOut: 'Active Shift', hours: '0h 05m', status: 'Checked In' },
                                  ...(Array.isArray(prev) ? prev : []),
                                ]);
                                triggerToast(`${currentUser.name} Checked In (${todayWorkMode}) at ${now}`);
                              } else {
                                setPunchedInMap((prev) => ({ ...(prev || {}), [currentUser.empId]: false }));
                                triggerToast(`${currentUser.name} Checked Out at ${now}`);
                              }
                            }}
                            className={`px-4 py-2 rounded-xl text-xs font-bold text-white ${isCurrentUserPunchedIn ? 'bg-rose-600' : 'bg-emerald-600'}`}
                          >
                            {isCurrentUserPunchedIn ? 'Punch Out' : 'Punch In'}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div className="text-slate-500">Total Present Today</div><div className="text-xl font-extrabold text-emerald-700">{presentTodayMetrics.totalPresent}</div></div>
                        <div className="p-3 rounded-xl bg-blue-50 border border-blue-200"><div className="text-slate-500">Work From Office (WFO)</div><div className="text-xl font-extrabold text-blue-700">{presentTodayMetrics.presentWfo}</div></div>
                        <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div className="text-slate-500">Work From Home (WFH)</div><div className="text-xl font-extrabold text-indigo-700">{presentTodayMetrics.presentWfh}</div></div>
                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200"><div className="text-slate-500">On Client Visit</div><div className="text-xl font-extrabold text-amber-700">{presentTodayMetrics.onClientVisit}</div></div>
                        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200"><div className="text-slate-500">On Leave / Absent</div><div className="text-xl font-extrabold text-rose-700">{presentTodayMetrics.onLeave} / {presentTodayMetrics.absent}</div></div>
                      </div>
                    </div>

                    {/* Automated Late Arrival SMS Alert Panel (Admin / HR) */}
                    {!isEmployeeMode && (
                      <div className="bg-amber-50/70 border border-amber-200 p-4 rounded-2xl space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="font-extrabold text-amber-950 text-sm">Late Arrival & Shift Compliance SMS Reminders</div>
                            <div className="text-amber-800">Send automated SMS/WhatsApp alerts to employees arriving after 09:45 AM</div>
                          </div>
                          <button
                            onClick={() =>
                              sendAutomatedSmsAlert(
                                'Bulk Late Arrival SMS',
                                `${lateEmployeesList.length} Flagged Staff`,
                                'TIBE HR Alert: Please adhere to the 09:30 AM shift start or submit an attendance regularization request.'
                              )
                            }
                            className="px-3.5 py-2 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 flex items-center gap-1.5"
                          >
                            <MessageSquare className="w-3.5 h-3.5" /> Send SMS Alert to All Late Staff
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {lateEmployeesList.map((emp) => (
                            <div key={emp.id} className="bg-white p-3 rounded-xl border border-amber-200 flex items-center justify-between gap-2">
                              <div>
                                <div className="font-bold text-slate-900">{emp.name} ({emp.id})</div>
                                <div className="text-[11px] text-slate-500">{emp.dept} • {emp.phone}</div>
                              </div>
                              <button
                                onClick={() =>
                                  sendAutomatedSmsAlert(
                                    'Late Arrival SMS',
                                    `${emp.name} (${emp.phone})`,
                                    `Hi ${emp.name}, you were marked late today. Please update your shift log on TIBE HRMS.`
                                  )
                                }
                                className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg font-bold hover:bg-amber-200 shrink-0"
                              >
                                Send SMS
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                      <h3 className="text-sm font-bold text-slate-900 mb-3">Daily Attendance Logs</h3>
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 border-b">
                            <th className="p-2.5">Date</th>
                            <th className="p-2.5">Employee</th>
                            <th className="p-2.5">Department</th>
                            <th className="p-2.5">Work Mode</th>
                            <th className="p-2.5">Check-In → Out</th>
                            <th className="p-2.5">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {companyAttendance.map((log) => (
                            <tr key={log.id} className="hover:bg-slate-50">
                              <td className="p-2.5 font-bold">{log.date}</td>
                              <td className="p-2.5 font-bold text-blue-700">{log.employee} ({log.empId})</td>
                              <td className="p-2.5">{log.dept}</td>
                              <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold">{log.workMode}</span></td>
                              <td className="p-2.5">{log.clockIn} → {log.clockOut}</td>
                              <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">{log.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
}
