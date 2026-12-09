import React, { useState } from 'react';
import { Receipt, CalendarPlus, CheckCircle, AlertTriangle } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function ExpensesLeavesTab() {
  const { currentUser, hrRequests, submitExpenseOrLeave, approveHrRequest } = usePortal();
  const isLeadership = Boolean(currentUser?.isAdminOrHr || currentUser?.canManageProfiles);

  const [expCategory, setExpCategory] = useState('Travel');
  const [expDetail, setExpDetail] = useState('');
  const [expAmount, setExpAmount] = useState('');

  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [leaveDetail, setLeaveDetail] = useState('');

  const handleExpSubmit = (e) => {
    e.preventDefault();
    if (!expDetail.trim()) return;
    submitExpenseOrLeave({
      category: expCategory,
      type: `${expCategory} Claim`,
      empId: currentUser.empId,
      employee: currentUser.name,
      detail: expDetail.trim(),
      amount: Number(expAmount) || 0,
      foodOverLimit: false,
    });
    setExpDetail('');
    setExpAmount('');
  };

  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    if (!leaveDetail.trim()) return;
    submitExpenseOrLeave({
      category: 'Leave',
      type: leaveType,
      empId: currentUser.empId,
      employee: currentUser.name,
      detail: leaveDetail.trim(),
      amount: 0,
      foodOverLimit: false,
    });
    setLeaveDetail('');
  };

  // Regular employees see ONLY their own requests; Leadership sees the full approval queue
  const visibleRequests = isLeadership
    ? hrRequests
    : hrRequests.filter((r) => r.empId === currentUser.empId);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
        <form onSubmit={handleExpSubmit} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-blue-700" /> Submit Expense Reimbursement
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="font-bold block mb-1">Category</label>
              <select
                value={expCategory}
                onChange={(e) => setExpCategory(e.target.value)}
                className="w-full p-2 border rounded-xl bg-slate-50 font-semibold"
              >
                <option value="Travel">Travel / Commute</option>
                <option value="Client Meetings & Food">Client Food / Tea</option>
                <option value="Internet & Software">Internet & Printing</option>
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">Amount (₹)</label>
              <input
                required
                type="number"
                value={expAmount}
                onChange={(e) => setExpAmount(e.target.value)}
                placeholder="450"
                className="w-full p-2 border rounded-xl font-bold"
              />
            </div>
          </div>
          <div>
            <label className="font-bold block mb-1">Details & Receipt Reference</label>
            <input
              required
              type="text"
              value={expDetail}
              onChange={(e) => setExpDetail(e.target.value)}
              placeholder="e.g., Kopar Khairane to Thane Client Visit (UPI)"
              className="w-full p-2 border rounded-xl"
            />
          </div>
          <button type="submit" className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold">
            Submit Expense Claim
          </button>
        </form>

        <form onSubmit={handleLeaveSubmit} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <CalendarPlus className="w-4 h-4 text-emerald-700" /> Apply for Leave
          </h3>
          <div>
            <label className="font-bold block mb-1">Leave Type</label>
            <select
              value={leaveType}
              onChange={(e) => setLeaveType(e.target.value)}
              className="w-full p-2 border rounded-xl bg-slate-50 font-semibold"
            >
              <option value="Casual Leave">Casual Leave</option>
              <option value="Sick Leave">Sick Leave</option>
              <option value="Earned / Privilege Leave">Earned / Privilege Leave</option>
              <option value="Comp-Off Leave">Comp-Off Leave</option>
              <option value="Event / Celebration Leave">Event / Celebration Leave</option>
            </select>
          </div>
          <div>
            <label className="font-bold block mb-1">Dates & Reason</label>
            <input
              required
              type="text"
              value={leaveDetail}
              onChange={(e) => setLeaveDetail(e.target.value)}
              placeholder="e.g., 1 Day (12 Dec 2026) — Family Function"
              className="w-full p-2 border rounded-xl"
            />
          </div>
          <button type="submit" className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold">
            Submit Leave Request
          </button>
        </form>
      </div>

      {/* Approval Queue for Leadership; Personal Status Tracker for Regular Employees */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900">
          {isLeadership
            ? `HR & Leadership Approval Queue (${visibleRequests.length})`
            : `My Leave & Expense Request Status (${visibleRequests.length})`}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b">
                {isLeadership && <th className="p-3">Employee</th>}
                <th className="p-3">Request Type</th>
                <th className="p-3">Details</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                {isLeadership && <th className="p-3 text-right">Approval</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleRequests.map((req) => (
                <tr key={req.id}>
                  {isLeadership && <td className="p-3 font-bold">{req.employee}</td>}
                  <td className="p-3 font-semibold">{req.type}</td>
                  <td className="p-3">
                    {req.detail}
                    {req.foodOverLimit && (
                      <span className="ml-2 px-2 py-0.5 bg-rose-100 text-rose-800 rounded-full text-[10px] font-bold inline-flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Approval Flag
                      </span>
                    )}
                  </td>
                  <td className="p-3 font-extrabold">
                    {req.amount > 0 ? `₹${Number(req.amount).toLocaleString('en-IN')}` : '—'}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold ${
                        req.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {req.status}
                    </span>
                  </td>
                  {isLeadership && (
                    <td className="p-3 text-right">
                      {req.status === 'Pending Approval' ? (
                        <button
                          onClick={() => approveHrRequest(req.id)}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold inline-flex items-center gap-1"
                        >
                          <CheckCircle className="w-3 h-3" /> Approve
                        </button>
                      ) : (
                        <span className="text-emerald-700 font-bold">✓ Approved</span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}