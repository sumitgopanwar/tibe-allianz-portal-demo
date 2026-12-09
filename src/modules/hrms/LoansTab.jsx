import React, { useState } from 'react';
import { Landmark, CheckCircle, Calculator } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { LOAN_POLICIES } from '../../constants/tabs';

export default function LoansTab() {
  const { currentUser, loansList, applyForLoan, approveLoan, deductLoanEmi } = usePortal();
  const isLeadership = Boolean(currentUser?.isAdminOrHr || currentUser?.canManageProfiles);

  const [loanType, setLoanType] = useState(LOAN_POLICIES[0].type);
  const [principalAmount, setPrincipalAmount] = useState('30000');
  const [tenureMonths, setTenureMonths] = useState('6');
  const [reason, setReason] = useState('');

  const policy = LOAN_POLICIES.find((p) => p.type === loanType) || LOAN_POLICIES[0];
  const P = Number(principalAmount) || 0;
  const m = Math.max(1, Number(tenureMonths) || 6);
  const totalRepayable = P + Math.round(P * (policy.annualInterestPct / 100) * (m / 12));
  const estEmi = Math.round(totalRepayable / m);

  const handleSubmit = (e) => {
    e.preventDefault();
    applyForLoan({ loanType, principalAmount: P, tenureMonths: m, reason });
    setReason('');
  };

  // Employees see ONLY their own loans; Leadership sees all company loans
  const visibleLoans = isLeadership
    ? loansList
    : loansList.filter((l) => l.empId === currentUser.empId);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 text-xs">
        <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Landmark className="w-4 h-4 text-blue-700" />
            {isLeadership
              ? 'Sanction or Apply for Employee Loan (Auto-Deducted via Salary EMI)'
              : 'Apply for Employee Loan / Salary Advance (Auto-Deducted via Monthly Salary EMI)'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-bold block mb-1">Loan Category</label>
              <select
                value={loanType}
                onChange={(e) => setLoanType(e.target.value)}
                className="w-full p-2 border rounded-xl bg-slate-50 font-semibold"
              >
                {LOAN_POLICIES.map((lp) => (
                  <option key={lp.type} value={lp.type}>
                    {lp.type} ({lp.annualInterestPct}% p.a.)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">Amount (₹)</label>
              <input
                type="number"
                value={principalAmount}
                onChange={(e) => setPrincipalAmount(e.target.value)}
                className="w-full p-2 border rounded-xl font-bold"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Tenure (Months)</label>
              <input
                type="number"
                min="1"
                max={policy.maxMonths}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(e.target.value)}
                className="w-full p-2 border rounded-xl font-bold"
              />
            </div>
          </div>
          <div>
            <label className="font-bold block mb-1">Purpose / Reason</label>
            <input
              required
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Medical emergency / Laptop upgrade"
              className="w-full p-2 border rounded-xl"
            />
          </div>
          <button type="submit" className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold">
            Submit Loan Request
          </button>
        </form>

        <div className="bg-slate-900 text-white p-5 rounded-2xl flex flex-col justify-between space-y-3">
          <div className="flex items-center gap-2 text-sky-300 font-extrabold text-sm">
            <Calculator className="w-4 h-4" /> Monthly Salary EMI Preview
          </div>
          <div className="space-y-1.5 text-slate-300">
            <div className="flex justify-between">
              <span>Principal Amount:</span>
              <b>₹{P.toLocaleString('en-IN')}</b>
            </div>
            <div className="flex justify-between">
              <span>Interest Rate:</span>
              <b>{policy.annualInterestPct}% p.a.</b>
            </div>
            <div className="flex justify-between">
              <span>Total Repayable:</span>
              <b>₹{totalRepayable.toLocaleString('en-IN')}</b>
            </div>
          </div>
          <div className="pt-3 border-t border-white/15 flex justify-between items-baseline">
            <span className="text-sky-300 font-bold">Auto Salary EMI:</span>
            <span className="text-xl font-extrabold text-emerald-400">
              ₹{estEmi.toLocaleString('en-IN')}/mo
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs overflow-x-auto">
        <h3 className="text-sm font-extrabold text-slate-900 mb-3">
          {isLeadership
            ? `Active & Pending Employee Loans (${visibleLoans.length})`
            : `My Loan & Monthly Salary EMI Deduction Tracker (${visibleLoans.length})`}
        </h3>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b">
              <th className="p-3">Loan ID</th>
              {isLeadership && <th className="p-3">Employee</th>}
              <th className="p-3">Type</th>
              <th className="p-3">Principal</th>
              <th className="p-3">Salary EMI / Mo</th>
              <th className="p-3">Remaining</th>
              <th className="p-3">Status</th>
              {isLeadership && <th className="p-3 text-right">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleLoans.map((ln) => (
              <tr key={ln.id}>
                <td className="p-3 font-bold text-blue-700">{ln.id}</td>
                {isLeadership && (
                  <td className="p-3 font-bold">
                    {ln.employee} ({ln.department})
                  </td>
                )}
                <td className="p-3">{ln.loanType}</td>
                <td className="p-3 font-bold">₹{Number(ln.principalAmount).toLocaleString('en-IN')}</td>
                <td className="p-3 font-extrabold text-rose-700">
                  − ₹{Number(ln.monthlyEmi).toLocaleString('en-IN')}/mo
                </td>
                <td className="p-3 font-bold">₹{Number(ln.remainingBalance).toLocaleString('en-IN')}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-0.5 rounded-full font-bold ${
                      ln.status === 'Active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {ln.status}
                  </span>
                </td>
                {isLeadership && (
                  <td className="p-3 text-right">
                    {ln.status === 'Pending Approval' ? (
                      <button
                        onClick={() => approveLoan(ln.id)}
                        className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold inline-flex items-center gap-1"
                      >
                        <CheckCircle className="w-3 h-3" /> Approve
                      </button>
                    ) : ln.status === 'Active' ? (
                      <button
                        onClick={() => deductLoanEmi(ln.id)}
                        className="px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg font-bold hover:bg-indigo-100"
                      >
                        Deduct EMI ({ln.paidInstallments}/{ln.tenureMonths})
                      </button>
                    ) : (
                      <span className="text-slate-500 font-bold">Closed</span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}