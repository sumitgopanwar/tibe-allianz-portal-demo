import React, { useState, useMemo } from 'react';
import { Wallet, Plus, X, ArrowDownRight } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function AccountExpensesTab() {
  const {
    employees,
    deals,
    timesheetEntries,
    pettyCashAdvances,
    issuePettyCashAdvance,
    accountPayouts,
    disburseAccountPayout,
    settlePayoutFromAdvance,
  } = usePortal();

  const [advModalOpen, setAdvModalOpen] = useState(false);
  const [advForm, setAdvForm] = useState({
    empId: 'EMP-104',
    projectId: deals[0]?.id || 'PRJ-101',
    advanceAmount: 5000,
    paymentMode: 'UPI Transfer',
    purpose: 'Client site travel, printing & operational float',
  });

  const employeeLaborBreakdown = useMemo(() => {
    return employees
      .map((emp) => {
        const logs = timesheetEntries.filter((t) => t.empId === emp.empId);
        const hours = logs.reduce((s, t) => s + Number(t.hours || 0), 0);
        return {
          ...emp,
          hours,
          totalCost: hours * (emp.hourlyRate || 400),
        };
      })
      .filter((e) => e.hours > 0);
  }, [employees, timesheetEntries]);

  const handleIssueAdvance = (e) => {
    e.preventDefault();
    issuePettyCashAdvance(advForm);
    setAdvModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* NEW: Petty Cash & Employee Project Advance Ledger */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-indigo-700" />
              Petty Cash & Employee Project Advance Ledger
            </h2>
            <p className="text-xs text-slate-500">
              Track upfront cash/UPI advances given for client work and adjust approved travel claims against remaining balance
            </p>
          </div>
          <button
            onClick={() => setAdvModalOpen(true)}
            className="px-4 py-2 bg-indigo-700 hover:bg-indigo-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Issue Project Advance
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <th className="p-3">Advance ID & Date</th>
                <th className="p-3">Employee & Linked Project</th>
                <th className="p-3">Advance Given</th>
                <th className="p-3">Expenses Adjusted</th>
                <th className="p-3">Remaining Cash Balance</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pettyCashAdvances.map((adv) => (
                <tr key={adv.id} className="hover:bg-slate-50">
                  <td className="p-3">
                    <div className="font-bold text-indigo-700">{adv.id}</div>
                    <div className="text-[11px] text-slate-500">{adv.date} • {adv.paymentMode}</div>
                  </td>
                  <td className="p-3">
                    <div className="font-bold text-slate-900">{adv.employee}</div>
                    <div className="text-[11px] text-slate-500">{adv.projectName}</div>
                  </td>
                  <td className="p-3 font-bold">₹{Number(adv.advanceGiven).toLocaleString('en-IN')}</td>
                  <td className="p-3 font-semibold text-amber-700">₹{Number(adv.settledAmount).toLocaleString('en-IN')}</td>
                  <td className="p-3 font-extrabold text-emerald-700">
                    ₹{Number(adv.remainingBalance).toLocaleString('en-IN')}
                  </td>
                  <td className="p-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 font-bold">
                      {adv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approved HRMS Claims & Loan Disbursement Queue */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900">
          HRMS Claims, Loan Disbursals & Advance Adjustments
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b">
                <th className="p-3">Category</th>
                <th className="p-3">Description</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Settlement Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {accountPayouts.map((pay) => (
                <tr key={pay.id}>
                  <td className="p-3 font-bold">{pay.category}</td>
                  <td className="p-3 text-slate-600">{pay.desc}</td>
                  <td className="p-3 font-extrabold">₹{Number(pay.amount).toLocaleString('en-IN')}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold ${
                        pay.status === 'Paid' || pay.status.startsWith('Adjusted')
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {pay.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {pay.status === 'Pending Payout' ? (
                      <div className="inline-flex flex-wrap justify-end gap-1.5">
                        <button
                          onClick={() => settlePayoutFromAdvance(pay.id)}
                          className="px-2.5 py-1 bg-indigo-50 text-indigo-800 border border-indigo-200 rounded-lg font-bold hover:bg-indigo-100 inline-flex items-center gap-1"
                        >
                          <ArrowDownRight className="w-3 h-3" /> Adjust vs Advance
                        </button>
                        <button
                          onClick={() => disburseAccountPayout(pay.id)}
                          className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700"
                        >
                          Disburse Bank/UPI
                        </button>
                      </div>
                    ) : (
                      <span className="text-emerald-700 font-bold">✓ Settled</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Existing Employee Hours & Cost Breakdown */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900">HRMS Employee Hours & Labor Cost Ledger</h3>
          <p className="text-xs text-slate-500">Calculated automatically from hours logged on CRM projects in HRMS</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b">
                <th className="p-3">Employee</th>
                <th className="p-3">Department</th>
                <th className="p-3">Hourly Rate</th>
                <th className="p-3">Logged Hours</th>
                <th className="p-3 text-right">Total Labor Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employeeLaborBreakdown.map((row) => (
                <tr key={row.empId}>
                  <td className="p-3 font-bold">{row.name} ({row.empId})</td>
                  <td className="p-3">{row.department}</td>
                  <td className="p-3">₹{row.hourlyRate}/hr</td>
                  <td className="p-3 font-bold text-blue-700">{row.hours.toFixed(1)} hrs</td>
                  <td className="p-3 text-right font-extrabold text-rose-700">₹{row.totalCost.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Issue Project Advance Modal */}
      {advModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleIssueAdvance} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-xl">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold text-sm">Issue Employee Project Advance</h3>
              <button type="button" onClick={() => setAdvModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <div>
              <label className="font-bold block mb-1">Employee</label>
              <select
                value={advForm.empId}
                onChange={(e) => setAdvForm({ ...advForm, empId: e.target.value })}
                className="w-full p-2 border rounded-xl"
              >
                {employees.map((emp) => (
                  <option key={emp.empId} value={emp.empId}>{emp.name} ({emp.department})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">Linked CRM Project</label>
              <select
                value={advForm.projectId}
                onChange={(e) => setAdvForm({ ...advForm, projectId: e.target.value })}
                className="w-full p-2 border rounded-xl"
              >
                {deals.map((d) => (
                  <option key={d.id} value={d.id}>{d.title} — {d.company}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="font-bold block mb-1">Advance Amount (₹)</label>
                <input
                  type="number"
                  value={advForm.advanceAmount}
                  onChange={(e) => setAdvForm({ ...advForm, advanceAmount: e.target.value })}
                  className="w-full p-2 border rounded-xl font-bold"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">Mode</label>
                <select
                  value={advForm.paymentMode}
                  onChange={(e) => setAdvForm({ ...advForm, paymentMode: e.target.value })}
                  className="w-full p-2 border rounded-xl"
                >
                  <option value="UPI Transfer">UPI Transfer</option>
                  <option value="Cash Float">Cash Float</option>
                </select>
              </div>
            </div>
            <div>
              <label className="font-bold block mb-1">Purpose</label>
              <input
                type="text"
                value={advForm.purpose}
                onChange={(e) => setAdvForm({ ...advForm, purpose: e.target.value })}
                className="w-full p-2 border rounded-xl"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setAdvModalOpen(false)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
              <button type="submit" className="px-4 py-1.5 bg-indigo-700 text-white rounded-xl font-bold">Issue Advance</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}