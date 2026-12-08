import React, { useState } from 'react';
import { Printer, X, SlidersHorizontal, CheckCircle2, BadgeIndianRupee } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

function computeProRataSlip(emp, loansList, hrRequests, adj = {}) {
  const baseSalary = Number(emp.monthlySalary || 25000);
  const workingDays = 26;
  const absentDays = Math.max(0, Number(adj.absentDays ?? 0));
  const extraDays = Math.max(0, Number(adj.extraDays ?? 0));
  const paidDays = Math.max(0, workingDays - absentDays + extraDays);

  const earnedGross = Math.round((baseSalary / workingDays) * paidDays);
  const basic = Math.round(earnedGross * 0.5);
  const hra = Math.round(earnedGross * 0.25);
  const allowance = earnedGross - basic - hra;

  // Auto-sum approved TA / travel reimbursements from HRMS requests unless overridden
  const autoApprovedTa = (hrRequests || [])
    .filter(
      (r) =>
        r.empId === emp.empId &&
        r.status === 'Approved' &&
        r.category !== 'Leave' &&
        Number(r.amount || 0) > 0
    )
    .reduce((sum, r) => sum + Number(r.amount || 0), 0);

  const taReimbursement =
    adj.taReimbursement !== undefined ? Number(adj.taReimbursement) : autoApprovedTa;

  const f = emp.statutoryFlags || { epf: false, esi: false, pt: false, tds: false };
  const epf = f.epf ? Math.min(3000, Math.round(basic * 0.12)) : 0;
  const esi = f.esi ? Math.round(earnedGross * 0.0075) : 0;
  const pt = f.pt ? 200 : 0;
  const tds = f.tds ? Math.round(earnedGross * 0.05) : 0;

  const loanEmi = (loansList || [])
    .filter((l) => l.empId === emp.empId && l.status === 'Active')
    .reduce((sum, l) => sum + Number(l.monthlyEmi || 0), 0);

  const totalDeductions = epf + esi + pt + tds + loanEmi;
  const netPay = Math.max(0, earnedGross + taReimbursement - totalDeductions);

  return {
    baseSalary,
    workingDays,
    absentDays,
    extraDays,
    paidDays,
    earnedGross,
    basic,
    hra,
    allowance,
    taReimbursement,
    flags: f,
    epf,
    esi,
    pt,
    tds,
    loanEmi,
    totalDeductions,
    netPay,
    utrRef: adj.utrRef || '',
    paidDate: adj.paidDate || '',
  };
}

export default function PayrollTab() {
  const {
    employees,
    loansList,
    hrRequests,
    updateEmployeeStatutoryFlags,
    triggerToast,
  } = usePortal();

  // Per-employee adjustments: { [empId]: { absentDays, extraDays, taReimbursement, utrRef, paidDate } }
  const [adjustmentsMap, setAdjustmentsMap] = useState({
    'EMP-103': { absentDays: 1, extraDays: 0 },
    'EMP-104': { absentDays: 0, extraDays: 1 },
  });

  const [activeEmpId, setActiveEmpId] = useState(null);
  const [drawerForm, setDrawerForm] = useState({
    absentDays: 0,
    extraDays: 0,
    taReimbursement: 0,
    utrRef: 'HDFC00098412771 • UPI',
  });

  const toggleFlag = (emp, key) => {
    const curr = emp.statutoryFlags || { epf: false, esi: false, pt: false, tds: false };
    updateEmployeeStatutoryFlags(emp.empId, { ...curr, [key]: !curr[key] });
  };

  const openAdjustDrawer = (emp) => {
    const existingAdj = adjustmentsMap[emp.empId] || {};
    const currentSlip = computeProRataSlip(emp, loansList, hrRequests, existingAdj);
    setActiveEmpId(emp.empId);
    setDrawerForm({
      absentDays: currentSlip.absentDays,
      extraDays: currentSlip.extraDays,
      taReimbursement: currentSlip.taReimbursement,
      utrRef: currentSlip.utrRef || `HDFC00098${Math.floor(1000 + Math.random() * 9000)} • UPI`,
    });
  };

  const handleSaveAdjustment = (markAsPaid = false) => {
    if (!activeEmpId) return;
    const emp = employees.find((e) => e.empId === activeEmpId);
    setAdjustmentsMap((prev) => ({
      ...prev,
      [activeEmpId]: {
        absentDays: Math.max(0, Number(drawerForm.absentDays) || 0),
        extraDays: Math.max(0, Number(drawerForm.extraDays) || 0),
        taReimbursement: Math.max(0, Number(drawerForm.taReimbursement) || 0),
        utrRef: markAsPaid ? drawerForm.utrRef.trim() || 'UPI-SETTLED' : prev[activeEmpId]?.utrRef || '',
        paidDate: markAsPaid ? '08 Dec 2026' : prev[activeEmpId]?.paidDate || '',
      },
    }));
    if (markAsPaid) {
      triggerToast(`Salary marked Paid for ${emp?.name} (Ref: ${drawerForm.utrRef})!`);
    } else {
      triggerToast(`Saved attendance & TA adjustments for ${emp?.name}!`);
    }
    setActiveEmpId(null);
  };

  const activeEmp = employees.find((e) => e.empId === activeEmpId) || null;

  return (
    <div className="space-y-5">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Pro-Rata Payroll, TA Reimbursement & Bank UTR Ledger
            </h2>
            <p className="text-xs text-slate-500">
              Calculates pro-rata Absent/Extra Days, optional EPF/ESI/PT/TDS (or None), Loan EMIs, and approved TA claims
            </p>
          </div>
          <span className="text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-xl">
            Pay Cycle: Dec 2026 (26 Base Days)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <th className="p-3">Employee</th>
                <th className="p-3">Paid Days</th>
                <th className="p-3">Earned Gross</th>
                <th className="p-3 text-center">EPF</th>
                <th className="p-3 text-center">ESI</th>
                <th className="p-3 text-center">PT</th>
                <th className="p-3 text-center">TDS</th>
                <th className="p-3 text-center">Exempt</th>
                <th className="p-3">+ TA / − EMI</th>
                <th className="p-3">Net Payable</th>
                <th className="p-3">Payout / UTR</th>
                <th className="p-3 text-right">Payslip & Pay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.map((emp) => {
                const slip = computeProRataSlip(
                  emp,
                  loansList,
                  hrRequests,
                  adjustmentsMap[emp.empId]
                );
                const isExempt =
                  !slip.flags.epf && !slip.flags.esi && !slip.flags.pt && !slip.flags.tds;

                return (
                  <tr key={emp.empId} className="hover:bg-slate-50">
                    <td className="p-3">
                      <div className="font-bold text-slate-900">{emp.name}</div>
                      <div className="text-[11px] text-slate-500">
                        {emp.empId} • Base ₹{slip.baseSalary.toLocaleString('en-IN')}
                      </div>
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <span className="font-bold text-slate-800">{slip.paidDays}d</span>
                      {(slip.absentDays > 0 || slip.extraDays > 0) && (
                        <div className="text-[10px] text-slate-500">
                          {slip.absentDays > 0 && <span className="text-rose-600">−{slip.absentDays}A </span>}
                          {slip.extraDays > 0 && <span className="text-emerald-600">+{slip.extraDays}E</span>}
                        </div>
                      )}
                    </td>
                    <td className="p-3 font-bold">₹{slip.earnedGross.toLocaleString('en-IN')}</td>
                    {['epf', 'esi', 'pt', 'tds'].map((k) => (
                      <td key={k} className="p-3 text-center">
                        <input
                          type="checkbox"
                          checked={Boolean(slip.flags[k])}
                          onChange={() => toggleFlag(emp, k)}
                          className="w-4 h-4 accent-blue-700 cursor-pointer"
                        />
                      </td>
                    ))}
                    <td className="p-3 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          updateEmployeeStatutoryFlags(emp.empId, {
                            epf: false,
                            esi: false,
                            pt: false,
                            tds: false,
                          })
                        }
                        className={`px-2 py-0.5 rounded font-bold text-[10px] border ${
                          isExempt
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-slate-50 text-slate-600 border-slate-300 hover:bg-emerald-50'
                        }`}
                      >
                        None
                      </button>
                    </td>
                    <td className="p-3 whitespace-nowrap text-[11px]">
                      <div className="text-emerald-700 font-semibold">
                        +₹{slip.taReimbursement.toLocaleString('en-IN')} TA
                      </div>
                      <div className="text-rose-600 font-semibold">
                        −₹{slip.loanEmi.toLocaleString('en-IN')} EMI
                      </div>
                    </td>
                    <td className="p-3 font-extrabold text-blue-900">
                      ₹{slip.netPay.toLocaleString('en-IN')}
                    </td>
                    <td className="p-3">
                      {slip.utrRef ? (
                        <div>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Paid
                          </span>
                          <div className="text-[10px] font-mono text-slate-500 mt-0.5">{slip.utrRef}</div>
                        </div>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => openAdjustDrawer(emp)}
                        className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-bold inline-flex items-center gap-1"
                      >
                        <SlidersHorizontal className="w-3 h-3" /> Slip & Pay
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Adjust Pro-Rata Days, TA Reimbursement, Printable Slip & Bank UTR Modal */}
      {activeEmp && (() => {
        const previewSlip = computeProRataSlip(activeEmp, loansList, hrRequests, {
          absentDays: drawerForm.absentDays,
          extraDays: drawerForm.extraDays,
          taReimbursement: drawerForm.taReimbursement,
        });

        return (
          <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl text-xs max-h-[92vh] overflow-y-auto">
              <div className="flex justify-between items-start border-b pb-3">
                <div>
                  <div className="text-base font-extrabold text-blue-900">TIBE ALLIANZ PVT LTD</div>
                  <div className="text-slate-500">
                    Salary Calculation & Payslip • {activeEmp.name} ({activeEmp.empId})
                  </div>
                </div>
                <button onClick={() => setActiveEmpId(null)}><X className="w-4 h-4" /></button>
              </div>

              {/* Attendance & TA Adjustment Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Absent Days (LOP)</label>
                  <input
                    type="number"
                    min="0"
                    max="26"
                    value={drawerForm.absentDays}
                    onChange={(e) => setDrawerForm({ ...drawerForm, absentDays: e.target.value })}
                    className="w-full p-2 border rounded-lg bg-white font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Holiday / Extra Days</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={drawerForm.extraDays}
                    onChange={(e) => setDrawerForm({ ...drawerForm, extraDays: e.target.value })}
                    className="w-full p-2 border rounded-lg bg-white font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">TA Reimbursement (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={drawerForm.taReimbursement}
                    onChange={(e) =>
                      setDrawerForm({ ...drawerForm, taReimbursement: e.target.value })
                    }
                    className="w-full p-2 border rounded-lg bg-white font-bold text-emerald-700"
                  />
                </div>
              </div>

              {/* Payslip Breakdown */}
              <div className="space-y-1.5 border p-4 rounded-xl bg-white">
                <div className="flex justify-between text-slate-600">
                  <span>Base Salary ({previewSlip.workingDays} days):</span>
                  <span>₹{previewSlip.baseSalary.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Pro-Rata Earned Gross ({previewSlip.paidDays} paid days):</span>
                  <b>₹{previewSlip.earnedGross.toLocaleString('en-IN')}</b>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>+ Travelling & Field Expense Reimbursement (TA):</span>
                  <b>+ ₹{previewSlip.taReimbursement.toLocaleString('en-IN')}</b>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>− Statutory Deductions (EPF / ESI / PT / TDS):</span>
                  <span>
                    − ₹{(previewSlip.epf + previewSlip.esi + previewSlip.pt + previewSlip.tds).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>− Active Loan EMI Deduction:</span>
                  <span>− ₹{previewSlip.loanEmi.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between font-extrabold text-sm text-blue-900 pt-2 border-t">
                  <span>Net Take-Home Salary:</span>
                  <span>₹{previewSlip.netPay.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Bank UTR / UPI Reference Input */}
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                <label className="font-extrabold text-emerald-950 flex items-center gap-1.5">
                  <BadgeIndianRupee className="w-4 h-4 text-emerald-700" />
                  Bank UTR / UPI Transaction Reference
                </label>
                <input
                  type="text"
                  value={drawerForm.utrRef}
                  onChange={(e) => setDrawerForm({ ...drawerForm, utrRef: e.target.value })}
                  placeholder="e.g., HDFC00098412771 • UPI"
                  className="w-full p-2 border border-emerald-300 rounded-lg bg-white font-mono font-bold"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-2 border border-slate-300 rounded-xl font-bold flex items-center gap-1.5 hover:bg-slate-50"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Payslip PDF
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleSaveAdjustment(false)}
                    className="px-3.5 py-2 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-900"
                  >
                    Save Adjustments
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveAdjustment(true)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Mark Paid & Save UTR
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}