import {
  Wand2,
  Send,
  MessageSquare,
} from 'lucide-react';
import { AI_SUGGESTIONS } from '../../data/mockData';
import { usePortal } from '../../context/PortalContext';

export default function TimesheetTab() {
  const {
    currentUser,
    isEmployeeMode,
    employees,
    setTimesheetEntries,
    tsForm,
    setTsForm,
    triggerToast,
    sendAutomatedSmsAlert,
    companyTimesheets,
    pendingTaskEmployeesList,
  } = usePortal();

  return (
    <>
                  <div className="space-y-6">
                    {!isEmployeeMode && pendingTaskEmployeesList.length > 0 && (
                      <div className="bg-blue-50/80 border border-blue-200 p-4 rounded-2xl space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="font-extrabold text-blue-950 text-sm">Employees With Pending Daily Task Log (07 Dec)</div>
                            <div className="text-blue-800">Send automated SMS/WhatsApp reminders to employees who have not submitted today's task report</div>
                          </div>
                          <button
                            onClick={() =>
                              sendAutomatedSmsAlert(
                                'Daily Task SMS Reminder',
                                `${pendingTaskEmployeesList.length} Pending Employees`,
                                'TIBE HRMS Alert: Your daily task report for 07 Dec is still pending. Please log your tasks now.'
                              )
                            }
                            className="px-3.5 py-2 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800 flex items-center gap-1.5"
                          >
                            <MessageSquare className="w-3.5 h-3.5" /> Remind All Pending Staff via SMS
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {pendingTaskEmployeesList.map((emp) => (
                            <div key={emp.id} className="bg-white p-3 rounded-xl border border-blue-200 flex items-center justify-between gap-2">
                              <div>
                                <div className="font-bold text-slate-900">{emp.name} ({emp.id})</div>
                                <div className="text-[11px] text-slate-500">{emp.dept}</div>
                              </div>
                              <button
                                onClick={() =>
                                  sendAutomatedSmsAlert(
                                    'Task Reminder SMS',
                                    `${emp.name} (${emp.phone})`,
                                    `Hi ${emp.name}, reminder to update your Daily Task Report for 07 Dec on TIBE HRMS.`
                                  )
                                }
                                className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-lg font-bold hover:bg-blue-200 shrink-0"
                              >
                                Send SMS
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4 text-xs">
                      <div className="flex justify-between items-center">
                        <h2 className="text-sm font-bold text-slate-900">Daily & Weekly Task Report — {currentUser.name}</h2>
                        <button type="button" onClick={() => setTsForm((p) => ({ ...p, tasks: AI_SUGGESTIONS.timesheetDrafts[p.project] || 'Completed daily tasks.' }))} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-xl font-bold flex items-center gap-1">
                          <Wand2 className="w-3.5 h-3.5" /> AI Draft
                        </button>
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!tsForm.tasks.trim()) return;
                          setTimesheetEntries((p) => [{ id: `TS-${Date.now()}`, companyId: 'COMP-01', date: tsForm.date, empId: currentUser.empId, employee: currentUser.name, dept: currentUser.department, workMode: tsForm.workMode, project: tsForm.project, hours: Number(tsForm.hours) || 8, tasks: tsForm.tasks, status: 'Submitted' }, ...(Array.isArray(p) ? p : [])]);
                          setTsForm((p) => ({ ...p, tasks: '' }));
                          triggerToast('Saved Daily Task Log!');
                        }}
                        className="space-y-3"
                      >
                        <textarea rows={2} required placeholder="Tasks completed today..." value={tsForm.tasks} onChange={(e) => setTsForm({ ...tsForm, tasks: e.target.value })} className="w-full p-2.5 border rounded-xl" />
                        <button type="submit" className="px-4 py-2 bg-blue-700 text-white rounded-xl font-bold">Save Daily Task</button>
                      </form>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                      <h3 className="text-sm font-bold text-slate-900 mb-3">Team Daily Task Logs ({companyTimesheets.length})</h3>
                      <table className="w-full text-left text-xs">
                        <thead><tr className="bg-slate-100"><th className="p-2.5">Date</th><th className="p-2.5">Employee</th><th className="p-2.5">Dept</th><th className="p-2.5">Hours</th><th className="p-2.5">Tasks</th></tr></thead>
                        <tbody className="divide-y divide-slate-100">
                          {companyTimesheets.map((t) => (
                            <tr key={t.id}><td className="p-2.5 font-bold">{t.date}</td><td className="p-2.5 font-bold">{t.employee}</td><td className="p-2.5">{t.dept}</td><td className="p-2.5 text-emerald-700 font-bold">{t.hours}h</td><td className="p-2.5">{t.tasks}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
}
