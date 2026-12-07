
import { usePortal } from '../../context/PortalContext';

export default function ExpensesLeavesTab() {
  const {
    isEmployeeMode,
    setHrRequests,
    setActiveModal,
    triggerToast,
    companyRequests,
  } = usePortal();

  return (
    <>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">Expense Claims (Client Meetings, Petrol, Food, Other) & Leaves</h3>
                      <div className="flex gap-2">
                        <button onClick={() => setActiveModal('generalExpense')} className="px-3 py-1.5 bg-amber-600 text-white rounded-xl text-xs font-bold">
                          + Submit Expense Claim
                        </button>
                        <button onClick={() => setActiveModal('applyLeave')} className="px-3 py-1.5 bg-blue-700 text-white rounded-xl text-xs font-bold">
                          + Apply Leave
                        </button>
                      </div>
                    </div>
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 border-b">
                          <th className="p-2.5">Category & Type</th>
                          <th className="p-2.5">Employee</th>
                          <th className="p-2.5">Details</th>
                          <th className="p-2.5">Amount</th>
                          <th className="p-2.5">Status</th>
                          {!isEmployeeMode && <th className="p-2.5">Action</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {companyRequests.map((r) => (
                          <tr key={r.id}>
                            <td className="p-2.5 font-bold">{r.expenseCategory || r.type}</td>
                            <td className="p-2.5 font-semibold">{r.employee} ({r.empId})</td>
                            <td className="p-2.5">{r.detail}</td>
                            <td className="p-2.5 font-extrabold">{r.amount}</td>
                            <td className="p-2.5"><span className={`px-2 py-0.5 rounded-full font-bold ${r.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{r.status}</span></td>
                            {!isEmployeeMode && (
                              <td className="p-2.5">
                                {r.status === 'Pending Approval' ? (
                                  <button onClick={() => { setHrRequests((p) => p.map((x) => (x.id === r.id ? { ...x, status: 'Approved' } : x))); triggerToast('Approved!'); }} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                                    Approve
                                  </button>
                                ) : (
                                  '✓ Approved'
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
