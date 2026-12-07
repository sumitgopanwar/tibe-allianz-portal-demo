import {
  UserPlus,
} from 'lucide-react';
import DepartmentFilterBar from '../../components/DepartmentFilterBar';
import { usePortal } from '../../context/PortalContext';

export default function OnboardingTab() {
  const {
    setInspectEmployeeProfile,
    setProfileSectionTab,
    newOnboard,
    setActiveModal,
    filteredRosterEmployees,
    deptCounts,
    openPayslipCustomizer,
  } = usePortal();

  return (
    <>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          360° Employee Profiles & Stationery Directory ({filteredRosterEmployees.length} of {deptCounts.total} Shown)
                        </h3>
                        <p className="text-xs text-slate-500">
                          Filter by IT Software, Sales Team, or Client Visits—click <b>360° Profile & Cards</b> or <b>Create Payslip</b>
                        </p>
                      </div>
                      <button onClick={() => setActiveModal('newOnboard')} className="px-3.5 py-2 bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5">
                        <UserPlus className="w-3.5 h-3.5" /> + Create Employee Profile
                      </button>
                    </div>

                    <DepartmentFilterBar />

                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 border-b">
                          <th className="p-2.5">Employee & ID</th>
                          <th className="p-2.5">Department & Team</th>
                          <th className="p-2.5">Designation & Type</th>
                          <th className="p-2.5">Statutory Deductions</th>
                          <th className="p-2.5">Monthly CTC</th>
                          <th className="p-2.5">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredRosterEmployees.map((e) => {
                          const f = e.statutoryFlags || { epf: false, esi: false, pt: false, tds: false };
                          const activeLabels = [f.epf && 'EPF', f.esi && 'ESI', f.pt && 'PT', f.tds && 'TDS'].filter(Boolean);
                          const deptBadge =
                            e.dept === 'IT Department'
                              ? 'bg-blue-50 text-blue-700'
                              : e.dept === 'Sales Department'
                              ? 'bg-amber-50 text-amber-800'
                              : e.dept === 'Field Operations'
                              ? 'bg-rose-50 text-rose-700'
                              : 'bg-purple-50 text-purple-700';

                          return (
                            <tr key={e.id} className="hover:bg-slate-50">
                              <td className="p-2.5">
                                <div className="font-bold text-slate-900">{e.name} <span className="font-mono text-slate-500">({e.id})</span></div>
                                <div className="text-[11px] text-slate-500">{e.phone}</div>
                              </td>
                              <td className="p-2.5">
                                <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${deptBadge}`}>{e.dept}</span>
                                <div className="text-[11px] text-slate-500 mt-0.5">{e.team}</div>
                              </td>
                              <td className="p-2.5">
                                <b>{e.jobTitle || e.role}</b>
                                <div className="text-[11px] text-slate-500">{e.employmentType || 'Full-Time'} • DOJ: {e.joiningDate}</div>
                              </td>
                              <td className="p-2.5">
                                {activeLabels.length > 0 ? (
                                  <div className="flex flex-wrap gap-1">
                                    {activeLabels.map((lbl) => (
                                      <span key={lbl} className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[10px]">
                                        {lbl}
                                      </span>
                                    ))}
                                  </div>
                                ) : (
                                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                    None (Exempt)
                                  </span>
                                )}
                              </td>
                              <td className="p-2.5 font-extrabold">₹{(e.monthlySalary || 25000).toLocaleString('en-IN')}</td>
                              <td className="p-2.5 flex flex-wrap gap-1.5">
                                <button
                                  onClick={() => {
                                    setProfileSectionTab('stationery');
                                    setInspectEmployeeProfile(e);
                                  }}
                                  className="px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg font-bold hover:bg-indigo-100"
                                >
                                  360° Profile & Cards
                                </button>
                                <button
                                  onClick={() => openPayslipCustomizer(e)}
                                  className="px-2.5 py-1 bg-purple-700 text-white rounded-lg font-bold hover:bg-purple-800"
                                >
                                  Create Payslip
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
    </>
  );
}
