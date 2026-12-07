import {
  CheckSquare,
  FilePlus,
  PlayCircle,
} from 'lucide-react';
import { calculateDynamicPayslip } from '../../utils/payslip';
import DepartmentFilterBar from '../../components/DepartmentFilterBar';
import { usePortal } from '../../context/PortalContext';

export default function PayrollTab() {
  const {
    payrollSteps,
    setPayrollSteps,
    payrollRun,
    setPayrollRun,
    triggerToast,
    companyEmployees,
    filteredRosterEmployees,
    deptCounts,
    openPayslipCustomizer,
    toggleInlineEmployeeFlag,
    setInlineEmployeeAllOrNone,
  } = usePortal();

  return (
    <>
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded-full">
                            Step 6 Flexible Statutory Control • EPF, ESI, PT, TDS, Any or None
                          </span>
                          <h2 className="text-base font-extrabold text-slate-900 mt-1">
                            6-Step Payroll Run & Per-Employee Tax / PF Configurator ({deptCounts.total} Employees)
                          </h2>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => openPayslipCustomizer(filteredRosterEmployees[0] || companyEmployees[0])}
                            className="px-3.5 py-2 bg-purple-700 text-white rounded-xl text-xs font-bold hover:bg-purple-800 flex items-center gap-1.5"
                          >
                            <FilePlus className="w-3.5 h-3.5" /> + Create Payroll Slip
                          </button>
                          <button
                            onClick={() => {
                              setPayrollRun(true);
                              triggerToast('December 2026 Payroll executed across all 29 profiles!');
                            }}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                          >
                            <PlayCircle className="w-3.5 h-3.5" /> {payrollRun ? 'Payroll Processed ✓' : 'Execute Monthly Payroll'}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                        {payrollSteps.map((st) => (
                          <button
                            key={st.step}
                            onClick={() => setPayrollSteps((prev) => prev.map((s) => (s.step === st.step ? { ...s, completed: !s.completed } : s)))}
                            className={`p-3 rounded-xl border text-left flex items-start gap-2 ${
                              st.step === 6 ? 'bg-purple-50/70 border-purple-300 ring-1 ring-purple-300/40' : 'bg-emerald-50/40 border-emerald-200'
                            }`}
                          >
                            <CheckSquare className={`w-4 h-4 shrink-0 ${st.step === 6 ? 'text-purple-700' : 'text-emerald-600'}`} />
                            <div>
                              <div className="font-bold text-slate-900">Step {st.step}: {st.title}</div>
                              <div className="text-slate-600">{st.subtitle}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                      <DepartmentFilterBar />
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 border-b">
                            <th className="p-2.5">Employee & Dept</th>
                            <th className="p-2.5">Gross Salary</th>
                            <th className="p-2.5 text-center">EPF (12%)</th>
                            <th className="p-2.5 text-center">ESI (0.75%)</th>
                            <th className="p-2.5 text-center">PT (₹200)</th>
                            <th className="p-2.5 text-center">TDS (5%)</th>
                            <th className="p-2.5 text-center">Quick Presets</th>
                            <th className="p-2.5">Net Payable</th>
                            <th className="p-2.5">Payroll Slip</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredRosterEmployees.map((emp) => {
                            const f = emp.statutoryFlags || { epf: false, esi: false, pt: false, tds: false };
                            const slip = calculateDynamicPayslip(emp);
                            const isExempt = !f.epf && !f.esi && !f.pt && !f.tds;
                            return (
                              <tr key={emp.id} className="hover:bg-slate-50">
                                <td className="p-2.5">
                                  <div className="font-bold text-slate-900">{emp.name} ({emp.id})</div>
                                  <div className="text-[11px] text-slate-500">{emp.dept} • {emp.role}</div>
                                </td>
                                <td className="p-2.5 font-bold">₹{slip.earnings.gross.toLocaleString('en-IN')}</td>
                                {['epf', 'esi', 'pt', 'tds'].map((key) => (
                                  <td key={key} className="p-2.5 text-center">
                                    <input
                                      type="checkbox"
                                      checked={Boolean(f[key])}
                                      onChange={() => toggleInlineEmployeeFlag(emp.id, key)}
                                      className="w-4 h-4 accent-blue-700 cursor-pointer"
                                    />
                                  </td>
                                ))}
                                <td className="p-2.5 text-center">
                                  <div className="inline-flex gap-1">
                                    <button
                                      type="button"
                                      onClick={() => setInlineEmployeeAllOrNone(emp.id, true)}
                                      className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-bold text-[10px] hover:bg-blue-100"
                                    >
                                      All
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setInlineEmployeeAllOrNone(emp.id, false)}
                                      className={`px-2 py-0.5 rounded font-bold text-[10px] border ${
                                        isExempt
                                          ? 'bg-emerald-600 text-white border-emerald-600'
                                          : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-emerald-50'
                                      }`}
                                    >
                                      None
                                    </button>
                                  </div>
                                </td>
                                <td className="p-2.5 font-extrabold text-emerald-700">₹{slip.netPay.toLocaleString('en-IN')}</td>
                                <td className="p-2.5">
                                  <button
                                    onClick={() => openPayslipCustomizer(emp)}
                                    className="px-3 py-1 bg-purple-700 text-white rounded-lg font-bold hover:bg-purple-800"
                                  >
                                    Create / Print Slip
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
}
