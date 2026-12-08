import React, { useState } from 'react';
import { Plus, ArrowRight, History, X, CalendarClock, Compass } from 'lucide-react';
import { CRM_PIPELINE_STAGES, STAGE_DEPARTMENT_MAP } from '../../constants/tabs';
import { usePortal } from '../../context/PortalContext';

export default function PipelineTab() {
  const {
    deals,
    timesheetEntries,
    advanceDealStage,
    updateDealFollowUp,
    createNewDeal,
    selectedDealDrawer,
    setSelectedDealDrawer,
  } = usePortal();

  const [newLeadOpen, setNewLeadOpen] = useState(false);
  const [form, setForm] = useState({
    company: '',
    title: '',
    value: 450000,
    stage: 'Lead',
    nextFollowUpDate: '10 Dec 2026, 11:30 AM',
    followUpTask: 'Initial requirement discovery call',
    processAhead: 'Conduct product demo → Send 18% GST quotation',
  });

  const [followUpEdit, setFollowUpEdit] = useState({
    nextFollowUpDate: '',
    followUpTask: '',
    processAhead: '',
  });

  const openDrawer = (deal) => {
    setSelectedDealDrawer(deal);
    setFollowUpEdit({
      nextFollowUpDate: deal.nextFollowUpDate || '10 Dec 2026, 11:30 AM',
      followUpTask: deal.followUpTask || '',
      processAhead: deal.processAhead || '',
    });
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.title.trim()) return;
    createNewDeal(form);
    setForm({
      company: '',
      title: '',
      value: 450000,
      stage: 'Lead',
      nextFollowUpDate: '10 Dec 2026, 11:30 AM',
      followUpTask: 'Initial requirement discovery call',
      processAhead: 'Conduct product demo → Send 18% GST quotation',
    });
    setNewLeadOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">
            5-Client CRM Lifecycle Pipeline (Lead → Pre-Sales → Proposal → Won → Ongoing Project → Delivery → Closed)
          </h2>
          <p className="text-xs text-slate-500">
            Displays next follow-up date, follow-up task, process ahead & active interns/employees from HRMS
          </p>
        </div>
        <button
          onClick={() => setNewLeadOpen(true)}
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Client Opportunity
        </button>
      </div>

      <div className="overflow-x-auto pb-3">
        <div className="grid grid-flow-col auto-cols-[290px] gap-3.5">
          {CRM_PIPELINE_STAGES.map((stage) => {
            const items = deals.filter((d) => d.stage === stage);
            return (
              <div
                key={stage}
                className="bg-slate-200/70 p-3 rounded-2xl border border-slate-200 flex flex-col gap-3 min-h-[430px]"
              >
                <div className="flex items-center justify-between px-1">
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">{stage}</div>
                    <div className="text-[10px] text-slate-500">{STAGE_DEPARTMENT_MAP[stage]}</div>
                  </div>
                  <span className="text-xs font-bold bg-white px-2 py-0.5 rounded-full text-slate-700 border">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {items.map((deal) => {
                    const totalHours = timesheetEntries
                      .filter((t) => t.projectId === deal.id || t.project === deal.title)
                      .reduce((sum, t) => sum + Number(t.hours || 0), 0);

                    return (
                      <div
                        key={deal.id}
                        className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs hover:border-blue-400 transition space-y-2.5 text-xs"
                      >
                        <div onClick={() => openDrawer(deal)} className="cursor-pointer space-y-1">
                          <div className="font-extrabold text-blue-800 hover:underline">{deal.company}</div>
                          <div className="font-semibold text-slate-800">{deal.title}</div>
                          <div className="text-[11px] font-bold text-slate-500">
                            ₹{Number(deal.value).toLocaleString('en-IN')} • {totalHours.toFixed(1)}h logged
                          </div>
                        </div>

                        {/* Follow-Up Schedule & Process Ahead Box */}
                        <div className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80 space-y-1 text-[11px]">
                          <div className="font-bold text-amber-950 flex items-center gap-1">
                            <CalendarClock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                            <span>Follow-Up: {deal.nextFollowUpDate || '10 Dec 2026'}</span>
                          </div>
                          <div className="text-slate-700"><b>Task:</b> {deal.followUpTask || 'Client review call'}</div>
                          <div className="text-blue-900 flex items-start gap-1 pt-0.5">
                            <Compass className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                            <span><b>Next:</b> {deal.processAhead || 'Advance stage'}</span>
                          </div>
                        </div>

                        {/* Assigned Team from HRMS */}
                        <div className="pt-1 border-t border-slate-100">
                          <div className="text-[10px] font-bold uppercase text-slate-400 mb-1">
                            Working Team (HRMS Sync):
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {(deal.assignedEmployees || []).length > 0 ? (
                              deal.assignedEmployees.map((emp) => (
                                <span
                                  key={emp}
                                  className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold text-[10px]"
                                >
                                  {emp}
                                </span>
                              ))
                            ) : (
                              <span className="text-[10px] text-slate-400 italic">No task logs yet</span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                          <button
                            onClick={() => openDrawer(deal)}
                            className="text-[11px] font-bold text-slate-600 hover:text-blue-700"
                          >
                            History & Follow-Up ({(deal.history || []).length})
                          </button>
                          {stage !== 'Closed' && (
                            <button
                              onClick={() => advanceDealStage(deal.id, 1)}
                              className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-700 hover:text-white font-bold flex items-center gap-1 transition"
                            >
                              Next <ArrowRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Department History & Follow-Up Updater Drawer */}
      {selectedDealDrawer && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full p-6 overflow-y-auto shadow-2xl space-y-5 text-xs">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                  {selectedDealDrawer.stage} • {STAGE_DEPARTMENT_MAP[selectedDealDrawer.stage]}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mt-1">{selectedDealDrawer.title}</h3>
                <p className="text-slate-500">{selectedDealDrawer.company}</p>
              </div>
              <button onClick={() => setSelectedDealDrawer(null)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Update Follow-Up & Next Process Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateDealFollowUp(selectedDealDrawer.id, followUpEdit);
              }}
              className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5"
            >
              <div className="font-extrabold text-amber-950">Update Follow-Up Schedule & Process Ahead</div>
              <div>
                <label className="font-bold text-slate-700 block mb-0.5">When to Follow Up</label>
                <input
                  type="text"
                  value={followUpEdit.nextFollowUpDate}
                  onChange={(e) => setFollowUpEdit({ ...followUpEdit, nextFollowUpDate: e.target.value })}
                  className="w-full p-2 border rounded-lg bg-white font-semibold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-0.5">Follow-Up Task</label>
                <input
                  type="text"
                  value={followUpEdit.followUpTask}
                  onChange={(e) => setFollowUpEdit({ ...followUpEdit, followUpTask: e.target.value })}
                  className="w-full p-2 border rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-0.5">Process Going Ahead</label>
                <input
                  type="text"
                  value={followUpEdit.processAhead}
                  onChange={(e) => setFollowUpEdit({ ...followUpEdit, processAhead: e.target.value })}
                  className="w-full p-2 border rounded-lg bg-white"
                />
              </div>
              <button type="submit" className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-bold">
                Save Follow-Up & Log to History
              </button>
            </form>

            <div className="space-y-2.5">
              <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
                <History className="w-4 h-4 text-blue-700" /> Complete Department & Task History
              </div>
              <div className="space-y-2 border-l-2 border-blue-200 pl-3 ml-1">
                {(selectedDealDrawer.history || []).map((h, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex justify-between font-bold">
                      <span className="text-blue-700">{h.stage} ({h.dept})</span>
                      <span className="text-slate-400">{h.time}</span>
                    </div>
                    <p className="text-slate-700">{h.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Client Opportunity Modal */}
      {newLeadOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-xl">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-extrabold">Add New Client Opportunity</h3>
              <button type="button" onClick={() => setNewLeadOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <div><label className="font-bold block mb-1">Client Company</label><input required type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full p-2 border rounded-xl" /></div>
            <div><label className="font-bold block mb-1">Project / Deal Name</label><input required type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full p-2 border rounded-xl" /></div>
            <div className="grid grid-cols-2 gap-2.5">
              <div><label className="font-bold block mb-1">Value (₹)</label><input type="number" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} className="w-full p-2 border rounded-xl font-bold" /></div>
              <div>
                <label className="font-bold block mb-1">Stage</label>
                <select value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })} className="w-full p-2 border rounded-xl">
                  {CRM_PIPELINE_STAGES.map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
              </div>
            </div>
            <div><label className="font-bold block mb-1">Next Follow-Up Date</label><input type="text" value={form.nextFollowUpDate} onChange={(e) => setForm({ ...form, nextFollowUpDate: e.target.value })} className="w-full p-2 border rounded-xl" /></div>
            <div><label className="font-bold block mb-1">Follow-Up Task</label><input type="text" value={form.followUpTask} onChange={(e) => setForm({ ...form, followUpTask: e.target.value })} className="w-full p-2 border rounded-xl" /></div>
            <div><label className="font-bold block mb-1">Process Ahead</label><input type="text" value={form.processAhead} onChange={(e) => setForm({ ...form, processAhead: e.target.value })} className="w-full p-2 border rounded-xl" /></div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setNewLeadOpen(false)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
              <button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Add Client</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}