import React, { useState, useMemo } from 'react';
import { Calculator, X } from 'lucide-react';
import { LOAN_POLICIES } from '../../constants/tabs';
import { usePortal } from '../../context/PortalContext';

export default function LoanTab() {
  const { currentUser, loansList, applyForLoan, approveLoan, deductLoanEmi } = usePortal();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    loanType: 'Emergency Medical Loan',
    principalAmount: 30000,
    tenureMonths: 6,
    reason: 'Medical checkup & treatment expenses',
  });

  const calc = useMemo(() => {
    const pol = LOAN_POLICIES.find((p) => p.type === form.loanType) || LOAN_POLICIES[0];
    const P = Math.max(1000, Number(form.principalAmount) || 10000);
    const months = Math.max(1, Number(form.tenureMonths) || 6);
    const totalRepayable = P + Math.round(P * (pol.annualInterestPct / 100) * (months / 12));
    return { pol, monthlyEmi: Math.round(totalRepayable / months), totalRepayable };
  }, [form]);

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">Employee Loans & Salary Advances</h2>
          <p className="text-xs text-slate-500">Monthly EMIs automatically deduct in Payroll & disbursals sync to Accounts</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
        >
          <Calculator className="w-3.5 h-3.5" /> {currentUser.isAdminOrHr ? '+ Sanction Loan' : 'Apply Loan / Advance'}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b">
              <th className="p-3">Loan ID & Employee</th>
              <th className="p-3">Category</th>
              <th className="p-3">Principal</th>
              <th className="p-3">Monthly EMI</th>
              <th className="p-3">Remaining</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loansList.map((ln) => (
              <tr key={ln.id} className="hover:bg-slate-50">
                <td className="p-3 font-bold">{ln.id} • {ln.employee}</td>
                <td className="p-3">{ln.loanType} ({ln.interestRatePct}%)</td>
                <td className="p-3 font-bold">₹{Number(ln.principalAmount).toLocaleString('en-IN')}</td>
                <td className="p-3 font-extrabold text-indigo-700">₹{Number(ln.monthlyEmi).toLocaleString('en-IN')}/mo</td>
                <td className="p-3 font-extrabold">₹{Number(ln.remainingBalance).toLocaleString('en-IN')}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full font-bold ${ln.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : ln.status === 'Closed (Paid)' ? 'bg-slate-200 text-slate-700' : 'bg-amber-100 text-amber-800'}`}>
                    {ln.status}
                  </span>
                </td>
                <td className="p-3 text-right">
                  {ln.status === 'Pending Approval' ? (
                    <button onClick={() => approveLoan(ln.id)} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                      Approve Loan
                    </button>
                  ) : ln.status === 'Active' ? (
                    <button onClick={() => deductLoanEmi(ln.id)} className="px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg font-bold">
                      Deduct EMI
                    </button>
                  ) : (
                    '✓ Closed'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              applyForLoan(form);
              setModalOpen(false);
            }}
            className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-xl"
          >
            <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Employee Loan / Advance</h3><button type="button" onClick={() => setModalOpen(false)}><X className="w-4 h-4" /></button></div>
            <select value={form.loanType} onChange={(e) => setForm({ ...form, loanType: e.target.value })} className="w-full p-2 border rounded-xl font-semibold">
              {LOAN_POLICIES.map((p) => <option key={p.type} value={p.type}>{p.type} ({p.annualInterestPct}% Interest)</option>)}
            </select>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="font-bold block mb-1">Amount (₹)</label>
                <input type="number" value={form.principalAmount} onChange={(e) => setForm({ ...form, principalAmount: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
              </div>
              <div>
                <label className="font-bold block mb-1">Tenure (Months)</label>
                <select value={form.tenureMonths} onChange={(e) => setForm({ ...form, tenureMonths: Number(e.target.value) })} className="w-full p-2 border rounded-xl">
                  {[3, 6, 9, 12, 18, 24].map((m) => <option key={m} value={m}>{m} Months</option>)}
                </select>
              </div>
            </div>
            <div className="p-3 bg-indigo-50 rounded-xl font-bold text-indigo-900 flex justify-between">
              <span>Monthly Salary EMI:</span>
              <span>₹{calc.monthlyEmi.toLocaleString('en-IN')} / mo</span>
            </div>
            <input required type="text" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="w-full p-2 border rounded-xl" />
            <div className="flex justify-end gap-2"><button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Submit</button></div>
          </form>
        </div>
      )}
    </div>
  );
}