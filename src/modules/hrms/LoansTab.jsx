import {
  Calculator,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function LoansTab() {
  const {
    isEmployeeMode,
    setLoansList,
    setActiveModal,
    triggerToast,
    companyLoans,
    myEmployeeProfile,
    openPayslipCustomizer,
  } = usePortal();

  return (
    <>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">Employee Loans & Salary Advances</h3>
                      <div className="flex gap-2">
                        {isEmployeeMode && myEmployeeProfile && (
                          <button onClick={() => openPayslipCustomizer(myEmployeeProfile)} className="px-3.5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold">
                            View My Salary Slip
                          </button>
                        )}
                        <button onClick={() => setActiveModal('applyLoan')} className="px-3.5 py-2 bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5">
                          <Calculator className="w-3.5 h-3.5" /> {isEmployeeMode ? 'Apply Loan / Advance' : '+ Sanction Loan'}
                        </button>
                      </div>
                    </div>
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 border-b">
                          <th className="p-2.5">Loan ID & Employee</th>
                          <th className="p-2.5">Category</th>
                          <th className="p-2.5">Principal</th>
                          <th className="p-2.5">Monthly EMI</th>
                          <th className="p-2.5">Remaining</th>
                          <th className="p-2.5">Status</th>
                          {!isEmployeeMode && <th className="p-2.5">Action</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {companyLoans.map((ln) => (
                          <tr key={ln.id}>
                            <td className="p-2.5 font-bold">{ln.id} • {ln.employee}</td>
                            <td className="p-2.5">{ln.loanType}</td>
                            <td className="p-2.5 font-bold">₹{ln.principalAmount.toLocaleString('en-IN')}</td>
                            <td className="p-2.5 font-extrabold text-indigo-700">₹{ln.monthlyEmi.toLocaleString('en-IN')}/mo</td>
                            <td className="p-2.5 font-extrabold">₹{ln.remainingBalance.toLocaleString('en-IN')}</td>
                            <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">{ln.status}</span></td>
                            {!isEmployeeMode && (
                              <td className="p-2.5">
                                {ln.status === 'Pending Approval' ? (
                                  <button onClick={() => { setLoansList((p) => p.map((x) => (x.id === ln.id ? { ...x, status: 'Active' } : x))); triggerToast('Loan Approved!'); }} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                                    Approve
                                  </button>
                                ) : (
                                  '✓ Active'
                                )}
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
    </>
  );
}
