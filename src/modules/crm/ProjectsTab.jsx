import React from 'react';
import { FolderKanban, CheckCircle2, Users, FileCheck2, Circle } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

const DOC_ITEMS = [
  { key: 'workOrder', label: 'Work Order PDF' },
  { key: 'agreement', label: 'Signed Agreement' },
  { key: 'uatReport', label: 'UAT / Tech Report' },
  { key: 'completionCert', label: 'Completion Cert.' },
];

export default function ProjectsTab() {
  const {
    linkedProjectLedger,
    signOffProjectMilestone,
    toggleProjectDocument,
  } = usePortal();

  const activeProjects = linkedProjectLedger.filter((p) =>
    ['Won', 'Ongoing Project', 'Delivery', 'Closed'].includes(p.stage)
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-extrabold text-slate-900">
          Ongoing Projects, Team & Work Order Compliance ({activeProjects.length})
        </h2>
        <p className="text-xs text-slate-500">
          Click any document badge to toggle contract compliance — signing off a milestone auto-generates an 18% GST invoice in Accounts
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {activeProjects.map((proj) => {
          const docs = proj.docs || {
            workOrder: true,
            agreement: true,
            uatReport: proj.stage === 'Delivery' || proj.stage === 'Closed',
            completionCert: proj.stage === 'Closed',
          };

          return (
            <div
              key={proj.id}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                    {proj.company} • {proj.stage}
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 mt-1.5 flex items-center gap-1.5">
                    <FolderKanban className="w-4 h-4 text-blue-700" />
                    <span>{proj.title}</span>
                  </h3>
                </div>
                <span className="text-sm font-extrabold text-blue-700">{proj.progress || 65}%</span>
              </div>

              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full rounded-full transition-all"
                  style={{ width: `${proj.progress || 65}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div>
                  <div className="text-[10px] text-slate-400 font-bold">HRMS LOGGED</div>
                  <div className="font-extrabold text-slate-900">
                    {proj.totalHours.toFixed(1)} / {proj.estimatedHours || 60}h
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold">LABOR COST</div>
                  <div className="font-extrabold text-rose-700">
                    ₹{proj.hrmsEmployeeCost.toLocaleString('en-IN')}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold">CONTRACT VALUE</div>
                  <div className="font-extrabold text-emerald-700">
                    ₹{Number(proj.value).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* NEW: 4-Document Work Order & Handover Compliance Checklist */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold uppercase text-slate-400">
                  Contract & Work Order Compliance Checklist (Click to Toggle):
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {DOC_ITEMS.map((item) => {
                    const done = Boolean(docs[item.key]);
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => toggleProjectDocument(proj.id, item.key)}
                        className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 transition text-left ${
                          done
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-amber-50 hover:text-amber-800'
                        }`}
                      >
                        {done ? (
                          <FileCheck2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-bold uppercase text-slate-400 mb-1 flex items-center gap-1">
                  <Users className="w-3 h-3" /> Assigned Team (From HRMS):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(proj.assignedEmployees || []).length > 0 ? (
                    proj.assignedEmployees.map((emp) => (
                      <span
                        key={emp}
                        className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold"
                      >
                        {emp}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-400 italic">No employees logged work yet</span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-slate-500">
                  Next: <b>{proj.nextFollowUpDate || '10 Dec 2026'}</b>
                </span>
                <button
                  onClick={() => signOffProjectMilestone(proj.id)}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Sign Off Milestone & Bill
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}