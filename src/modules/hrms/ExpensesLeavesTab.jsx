import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function ExpensesLeavesTab() {
  const { currentUser, hrRequests, submitExpenseOrLeave, approveHrRequest } = usePortal();
  const [modalMode, setModalMode] = useState(null); // 'expense' | 'leave'
  const [expForm, setExpForm] = useState({ category: 'Client Meetings', detail: 'Client discussion & refreshments', amount: 450 });
  const [leaveForm, setLeaveForm] = useState({ type: 'Casual Leave', detail: '1 Day — Personal work' });

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">Expenses & Leave Approvals</h2>
          <p className="text-xs text-slate-500">Approved expense claims sync automatically to Accounts Payouts</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setModalMode('expense')} className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> Submit Expense
          </button>
          <button onClick={() => setModalMode('leave')} className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> Apply Leave
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b">
              <th className="p-3">Type</th>
              <th className="p-3">Employee</th>
              <th className="p-3">Details</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {hrRequests.map((r) => (
              <tr key={r.id} className={r.foodOverLimit ? 'bg-rose-50/40' : 'hover:bg-slate-50'}>
                <td className="p-3 font-bold">{r.type}</td>
                <td className="p-3 font-semibold">{r.employee}</td>
                <td className="p-3 text-slate-600">{r.detail}</td>
                <td className="p-3 font-extrabold">{r.amount > 0 ? `₹${r.amount}` : '1 Day'}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full font-bold ${r.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {r.status}
                  </span>
                </td>
                <td className="p-3 text-right">
                  {r.status === 'Pending Approval' ? (
                    <button onClick={() => approveHrRequest(r.id)} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700">
                      Approve
                    </button>
                  ) : (
                    <span className="text-emerald-700 font-bold">✓ Approved</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalMode === 'expense' && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const amt = Number(expForm.amount) || 250;
              submitExpenseOrLeave({
                category: expForm.category,
                type: `${expForm.category} Claim`,
                empId: currentUser.empId,
                employee: currentUser.name,
                detail: expForm.detail,
                amount: amt,
                foodOverLimit: expForm.category === 'Food' && amt > 500,
              });
              setModalMode(null);
            }}
            className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-xl"
          >
            <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Submit Expense Claim</h3><button type="button" onClick={() => setModalMode(null)}><X className="w-4 h-4" /></button></div>
            <select value={expForm.category} onChange={(e) => setExpForm({ ...expForm, category: e.target.value })} className="w-full p-2 border rounded-xl">
              <option value="Client Meetings">Client Meetings</option>
              <option value="Petrol">Petrol / Fuel</option>
              <option value="Food">Food (₹500 Limit)</option>
              <option value="Other">Other</option>
            </select>
            <input required type="text" value={expForm.detail} onChange={(e) => setExpForm({ ...expForm, detail: e.target.value })} className="w-full p-2 border rounded-xl" />
            <input required type="number" value={expForm.amount} onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
            <div className="flex justify-end gap-2"><button type="button" onClick={() => setModalMode(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-amber-600 text-white rounded-xl font-bold">Submit</button></div>
          </form>
        </div>
      )}

      {modalMode === 'leave' && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitExpenseOrLeave({
                category: 'Leave',
                type: leaveForm.type,
                empId: currentUser.empId,
                employee: currentUser.name,
                detail: leaveForm.detail,
                amount: 0,
                foodOverLimit: false,
              });
              setModalMode(null);
            }}
            className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-xl"
          >
            <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Apply Leave</h3><button type="button" onClick={() => setModalMode(null)}><X className="w-4 h-4" /></button></div>
            <select value={leaveForm.type} onChange={(e) => setLeaveForm({ ...leaveForm, type: e.target.value })} className="w-full p-2 border rounded-xl">
              <option value="Sick Leave">Sick Leave</option>
              <option value="Casual Leave">Casual Leave</option>
              <option value="Earned Leave">Earned Leave</option>
              <option value="Comp-Off Leave">Comp-Off Leave</option>
              <option value="Event Leave">Event Leave</option>
              <option value="Loss of Pay (LOP)">Loss of Pay (LOP)</option>
            </select>
            <input required type="text" value={leaveForm.detail} onChange={(e) => setLeaveForm({ ...leaveForm, detail: e.target.value })} className="w-full p-2 border rounded-xl" />
            <div className="flex justify-end gap-2"><button type="button" onClick={() => setModalMode(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Submit</button></div>
          </form>
        </div>
      )}
    </div>
  );
}