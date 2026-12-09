import React, { useState } from 'react';
import { Wallet, Plus } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function CashBookTab() {
  const { cashBookEntries, addCashBookEntry, deals } = usePortal();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    date: '09 Dec 2026',
    projectId: deals[0]?.id || 'PRJ-101',
    particular: '',
    debit: 2500,
    credit: 0,
    transferredAmount: 0,
    receivable: 0,
    personalUse: 0,
    note: '',
  });

  const latestBalance =
    cashBookEntries && cashBookEntries.length > 0
      ? cashBookEntries[0].balAvailable
      : 80000;

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.particular.trim()) return;
    addCashBookEntry(form);
    setForm({
      date: '09 Dec 2026',
      projectId: deals[0]?.id || 'PRJ-101',
      particular: '',
      debit: 2500,
      credit: 0,
      transferredAmount: 0,
      receivable: 0,
      personalUse: 0,
      note: '',
    });
    setShowAdd(false);
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Wallet className="w-4 h-4 text-emerald-700" />
            <span>Cash Book Ledger — Synced with Work Orders</span>
          </h2>
          <p className="text-xs text-slate-500">
            Every project debit/expense automatically updates that Work Order’s Profit & Loss margin
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-emerald-900">
            Cash Balance Available: ₹{Number(latestBalance).toLocaleString('en-IN')}
          </div>
          <button
            onClick={() => setShowAdd((p) => !p)}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-extrabold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> + Add Cash Book Entry
          </button>
        </div>
      </div>

      {showAdd && (
        <form onSubmit={handleCreate} className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="font-bold block mb-1">Linked Work Order (Dropdown)</label>
            <select
              value={form.projectId}
              onChange={(e) => setForm({ ...form, projectId: e.target.value })}
              className="w-full p-2 border rounded-lg bg-white font-semibold"
            >
              {deals.map((d) => (
                <option key={d.id} value={d.id}>{d.company} — {d.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-bold block mb-1">Particulars / Staff *</label>
            <input
              required
              type="text"
              placeholder="e.g., Field Travel & Certificate Printing"
              value={form.particular}
              onChange={(e) => setForm({ ...form, particular: e.target.value })}
              className="w-full p-2 border rounded-lg bg-white"
            />
          </div>
          <div>
            <label className="font-bold block mb-1">Debit / Cash Spent (₹)</label>
            <input
              type="number"
              value={form.debit}
              onChange={(e) => setForm({ ...form, debit: e.target.value })}
              className="w-full p-2 border rounded-lg bg-white font-bold text-rose-700"
            />
          </div>
          <div>
            <label className="font-bold block mb-1">Credit / Cash Received (₹)</label>
            <input
              type="number"
              value={form.credit}
              onChange={(e) => setForm({ ...form, credit: e.target.value })}
              className="w-full p-2 border rounded-lg bg-white font-bold text-emerald-700"
            />
          </div>
          <div>
            <label className="font-bold block mb-1">Transferred Amount (₹)</label>
            <input
              type="number"
              value={form.transferredAmount}
              onChange={(e) => setForm({ ...form, transferredAmount: e.target.value })}
              className="w-full p-2 border rounded-lg bg-white"
            />
          </div>
          <div>
            <label className="font-bold block mb-1">Receivable / Advance Return (₹)</label>
            <input
              type="number"
              value={form.receivable}
              onChange={(e) => setForm({ ...form, receivable: e.target.value })}
              className="w-full p-2 border rounded-lg bg-white"
            />
          </div>
          <div className="sm:col-span-2">
            <input
              type="text"
              placeholder="Audit Note (e.g., Approved float against Work Order)"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="w-full p-2 border rounded-lg bg-white"
            />
          </div>
          <button type="submit" className="py-2 bg-blue-700 text-white rounded-lg font-bold">
            Save Entry & Sync Work Order
          </button>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <th className="p-3">Date</th>
              <th className="p-3">Work Order / Project</th>
              <th className="p-3">Particulars</th>
              <th className="p-3">Debit (−)</th>
              <th className="p-3">Credit (+)</th>
              <th className="p-3">Transferred</th>
              <th className="p-3">Receivable</th>
              <th className="p-3">Bal Available</th>
              <th className="p-3">Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(cashBookEntries || []).map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="p-3 whitespace-nowrap font-semibold">{row.date}</td>
                <td className="p-3 font-bold text-blue-800">{row.projectName}</td>
                <td className="p-3 font-semibold text-slate-900">{row.particular}</td>
                <td className="p-3 font-bold text-rose-700">
                  {row.debit > 0 ? `₹${Number(row.debit).toLocaleString('en-IN')}` : '—'}
                </td>
                <td className="p-3 font-bold text-emerald-700">
                  {row.credit > 0 ? `₹${Number(row.credit).toLocaleString('en-IN')}` : '—'}
                </td>
                <td className="p-3">{row.transferredAmount > 0 ? `₹${Number(row.transferredAmount).toLocaleString('en-IN')}` : '—'}</td>
                <td className="p-3 font-bold text-indigo-700">{row.receivable > 0 ? `₹${Number(row.receivable).toLocaleString('en-IN')}` : '—'}</td>
                <td className="p-3 font-extrabold text-slate-900">₹{Number(row.balAvailable).toLocaleString('en-IN')}</td>
                <td className="p-3 text-slate-500 max-w-xs truncate" title={row.note}>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}