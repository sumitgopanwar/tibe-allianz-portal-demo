import React, { useState, useMemo } from 'react';
import {
  Wallet,
  Printer,
  Download,
  FileText,
  X,
  CheckCircle2,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function PayrollTab() {
  const {
    employees,
    loansList,
    updateEmployeeStatutoryFlags,
    triggerToast,
  } = usePortal();

  const [selectedSlipEmp, setSelectedSlipEmp] = useState(null);

  const payrollRows = useMemo(() => {
    return employees.map((emp) => {
      const gross = Number(emp.monthlySalary || 25000);
      const basic = Math.round(gross * 0.5);
      const hra = Math.round(gross * 0.3);
      const special = gross - basic - hra;

      const f = emp.statutoryFlags || {};
      const epf = f.epf ? Math.min(3000, Math.round(basic * 0.12)) : 0;
      const esi = f.esi ? Math.round(gross * 0.0075) : 0;
      const pt = f.pt ? 200 : 0;
      const tds = f.tds ? Math.round(gross * 0.05) : 0;

      // Automatic Monthly Loan EMI Deduction
      const activeLoans = loansList.filter(
        (l) => l.empId === emp.empId && l.status === 'Active'
      );
      const loanEmi = activeLoans.reduce(
        (sum, l) => sum + Number(l.monthlyEmi || 0),
        0
      );

      const totalDeductions = epf + esi + pt + tds + loanEmi;
      const netPay = Math.max(0, gross - totalDeductions);

      return {
        ...emp,
        gross,
        basic,
        hra,
        special,
        epf,
        esi,
        pt,
        tds,
        loanEmi,
        activeLoans,
        totalDeductions,
        netPay,
      };
    });
  }, [employees, loansList]);

  const totalGrossPayroll = payrollRows.reduce((s, r) => s + r.gross, 0);
  const totalEmiDeducted = payrollRows.reduce((s, r) => s + r.loanEmi, 0);
  const totalStatutory = payrollRows.reduce(
    (s, r) => s + r.epf + r.esi + r.pt + r.tds,
    0
  );
  const totalNetDisbursal = payrollRows.reduce((s, r) => s + r.netPay, 0);

  const toggleFlag = (emp, key) => {
    const curr = emp.statutoryFlags || {};
    updateEmployeeStatutoryFlags(emp.empId, { ...curr, [key]: !curr[key] });
  };

  const handleExportPayroll = () => {
    const headers = [
      'Emp ID',
      'Name',
      'Department',
      'Gross Salary',
      'EPF',
      'ESI',
      'PT',
      'TDS',
      'Loan EMI',
      'Net Payable',
    ];
    const rows = payrollRows.map((r) => [
      r.empId,
      `"${r.name}"`,
      `"${r.department}"`,
      r.gross,
      r.epf,
      r.esi,
      r.pt,
      r.tds,
      r.loanEmi,
      r.netPay,
    ]);
    const csv = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', 'TIBE_Allianz_Monthly_Payroll_Dec2026.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    triggerToast('✓ Exported Payroll sheet (.csv)!');
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Clean Minimalist Header */}
      <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Wallet className="w-5 h-5 text-blue-700" />
          <h2 className="text-base font-extrabold text-slate-900">
            Monthly Payroll & Loan EMI Sync
          </h2>
        </div>

        <button
          onClick={handleExportPayroll}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-extrabold flex items-center gap-1.5 shadow-2xs"
        >
          <Download className="w-3.5 h-3.5" /> Export Payroll
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
          <div className="text-[10px] font-bold uppercase text-slate-400">Gross Payroll</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1">
            ₹{totalGrossPayroll.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-indigo-200/80">
          <div className="text-[10px] font-bold uppercase text-indigo-700">Statutory (PF/PT/TDS)</div>
          <div className="text-xl font-extrabold text-indigo-900 mt-1">
            − ₹{totalStatutory.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-rose-200/80">
          <div className="text-[10px] font-bold uppercase text-rose-700">Loan EMI Deducted</div>
          <div className="text-xl font-extrabold text-rose-700 mt-1">
            − ₹{totalEmiDeducted.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-700 to-indigo-800 text-white p-5 rounded-2xl shadow-xs">
          <div className="text-[10px] font-bold uppercase text-sky-200">Net Salary Payable</div>
          <div className="text-xl font-extrabold mt-1">
            ₹{totalNetDisbursal.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {/* Payroll Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <th className="p-3">Employee</th>
              <th className="p-3">Gross</th>
              <th className="p-3">Tax / PF Toggles</th>
              <th className="p-3">Statutory</th>
              <th className="p-3">Loan EMI</th>
              <th className="p-3">Net Pay</th>
              <th className="p-3 text-right">Payslip</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {payrollRows.map((row) => {
              const f = row.statutoryFlags || {};
              return (
                <tr key={row.empId} className="hover:bg-slate-50">
                  <td className="p-3">
                    <div className="font-bold text-slate-900">
                      {row.name} <span className="font-mono text-slate-400">({row.empId})</span>
                    </div>
                    <div className="text-[11px] text-slate-400">{row.title}</div>
                  </td>
                  <td className="p-3 font-bold">₹{row.gross.toLocaleString('en-IN')}</td>
                  <td className="p-3 whitespace-nowrap space-x-1">
                    {['epf', 'esi', 'pt', 'tds'].map((flag) => (
                      <button
                        key={flag}
                        type="button"
                        onClick={() => toggleFlag(row, flag)}
                        className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${
                          f[flag]
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-slate-50 text-slate-400 border-slate-200'
                        }`}
                      >
                        {flag}
                      </button>
                    ))}
                  </td>
                  <td className="p-3 font-semibold text-slate-600">
                    − ₹{(row.epf + row.esi + row.pt + row.tds).toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 font-extrabold text-rose-700 whitespace-nowrap">
                    {row.loanEmi > 0 ? `− ₹${row.loanEmi.toLocaleString('en-IN')}` : '—'}
                  </td>
                  <td className="p-3 font-extrabold text-emerald-700 whitespace-nowrap">
                    ₹{row.netPay.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setSelectedSlipEmp(row)}
                      className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold inline-flex items-center gap-1"
                    >
                      <FileText className="w-3 h-3" /> Slip
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Printable Payslip Modal */}
      {selectedSlipEmp && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <div className="font-extrabold text-sm text-slate-900">TIBE ALLIANZ PVT LTD</div>
                <div className="text-[11px] text-slate-500">Salary Slip • December 2026</div>
              </div>
              <button onClick={() => setSelectedSlipEmp(null)}>
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl">
              <div><span className="text-slate-400 block">Employee:</span><b>{selectedSlipEmp.name} ({selectedSlipEmp.empId})</b></div>
              <div><span className="text-slate-400 block">Designation:</span><b>{selectedSlipEmp.title}</b></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="font-extrabold text-slate-800 border-b pb-1">Earnings</div>
                <div className="flex justify-between"><span>Basic (50%):</span><b>₹{selectedSlipEmp.basic.toLocaleString('en-IN')}</b></div>
                <div className="flex justify-between"><span>HRA (30%):</span><b>₹{selectedSlipEmp.hra.toLocaleString('en-IN')}</b></div>
                <div className="flex justify-between"><span>Special Allow.:</span><b>₹{selectedSlipEmp.special.toLocaleString('en-IN')}</b></div>
              </div>

              <div className="space-y-1.5">
                <div className="font-extrabold text-slate-800 border-b pb-1">Deductions</div>
                <div className="flex justify-between"><span>EPF + ESI:</span><b>₹{(selectedSlipEmp.epf + selectedSlipEmp.esi).toLocaleString('en-IN')}</b></div>
                <div className="flex justify-between"><span>PT + TDS:</span><b>₹{(selectedSlipEmp.pt + selectedSlipEmp.tds).toLocaleString('en-IN')}</b></div>
                <div className="flex justify-between text-rose-700"><span>Loan EMI:</span><b>₹{selectedSlipEmp.loanEmi.toLocaleString('en-IN')}</b></div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
              <span className="font-extrabold text-emerald-950 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Net Salary Payable
              </span>
              <span className="text-base font-extrabold text-emerald-800">
                ₹{selectedSlipEmp.netPay.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex justify-end gap-2">
              <button onClick={() => setSelectedSlipEmp(null)} className="px-4 py-2 border rounded-xl font-bold">
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-blue-700 text-white rounded-xl font-bold flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Print Payslip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}