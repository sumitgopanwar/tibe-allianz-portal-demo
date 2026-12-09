import React, { useState } from 'react';
import { Landmark, ArrowDownLeft, ArrowUpRight, AlertCircle } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function BankStatementTab() {
  const { invoices, purchaseBills, recordFullPayment, markPurchasePaid } = usePortal();
  const [filterType, setFilterType] = useState('ALL'); // 'ALL' | 'CREDIT' | 'DEBIT'

  // Build real-time bank transactions from paid invoices & paid vendor bills
  const bankTransactions = [
    ...invoices
      .filter((i) => Number(i.paidAmount || 0) > 0)
      .map((i) => ({
        id: `BNK-${i.id}`,
        date: i.date,
        party: i.client,
        ref: i.utrRef || 'NEFT-HDFC-884120',
        desc: `Client Payment — ${i.projectName}`,
        type: 'CREDIT',
        amount: Number(i.paidAmount),
      })),
    ...(purchaseBills || [])
      .filter((p) => p.status === 'Paid')
      .map((p) => ({
        id: `BNK-${p.id}`,
        date: p.date || '08 Dec 2026',
        party: p.vendor,
        ref: 'IMPS-ICICI-559102',
        desc: `Vendor Payout — ${p.category}`,
        type: 'DEBIT',
        amount: Number(p.totalAmount),
      })),
  ].filter((tx) => (filterType === 'ALL' ? true : tx.type === filterType));

  const totalCredits = bankTransactions
    .filter((t) => t.type === 'CREDIT')
    .reduce((s, t) => s + t.amount, 0);
  const totalDebits = bankTransactions
    .filter((t) => t.type === 'DEBIT')
    .reduce((s, t) => s + t.amount, 0);

  const pendingClientDues = invoices.filter((i) => i.status !== 'Paid');
  const pendingVendorDues = (purchaseBills || []).filter((p) => p.status !== 'Paid');

  return (
    <div className="space-y-6">
      {/* Bank Account Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-sm">
          <div className="text-[10px] font-bold uppercase text-sky-300 flex items-center justify-between">
            <span>HDFC Corporate Current A/C</span>
            <Landmark className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold mt-1">
            ₹{(450000 + totalCredits - totalDebits).toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-300 mt-0.5">Live Closing Bank Balance</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-200">
          <div className="text-[10px] font-bold uppercase text-emerald-700 flex items-center justify-between">
            <span>Total Bank Credits (Inflow)</span>
            <ArrowDownLeft className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-emerald-800 mt-1">
            + ₹{totalCredits.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-rose-200">
          <div className="text-[10px] font-bold uppercase text-rose-700 flex items-center justify-between">
            <span>Total Bank Debits (Outflow)</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-rose-800 mt-1">
            − ₹{totalDebits.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {/* Bank Statement Ledger */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-slate-900">Corporate Bank Statement</h3>
          <div className="flex gap-1.5 text-xs">
            {['ALL', 'CREDIT', 'DEBIT'].map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-3 py-1 rounded-lg font-bold border ${
                  filterType === t ? 'bg-blue-700 text-white border-blue-700' : 'bg-slate-50 text-slate-600'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b">
                <th className="p-3">Date</th>
                <th className="p-3">UTR / Ref No.</th>
                <th className="p-3">Party & Narration</th>
                <th className="p-3">Type</th>
                <th className="p-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bankTransactions.map((tx) => (
                <tr key={tx.id}>
                  <td className="p-3">{tx.date}</td>
                  <td className="p-3 font-mono font-bold text-slate-600">{tx.ref}</td>
                  <td className="p-3"><b>{tx.party}</b> • {tx.desc}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${tx.type === 'CREDIT' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className={`p-3 text-right font-extrabold ${tx.type === 'CREDIT' ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {tx.type === 'CREDIT' ? '+' : '−'}₹{tx.amount.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending Dues Tracker (Client Receivables + Vendor Payables) */}
      <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-xs space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
          <AlertCircle className="w-4 h-4 text-amber-600" /> Pending Dues Tracker (Receivable & Payable)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2">
            <div className="font-extrabold text-emerald-950">Pending Client Receivables ({pendingClientDues.length})</div>
            {pendingClientDues.map((inv) => {
              const due = Math.max(0, Number(inv.netReceivable ?? inv.total) - Number(inv.paidAmount || 0));
              return (
                <div key={inv.id} className="flex items-center justify-between bg-white p-2.5 rounded-lg border">
                  <div>
                    <div className="font-bold">{inv.client}</div>
                    <div className="text-[11px] text-slate-500">{inv.id} • Due: ₹{due.toLocaleString('en-IN')}</div>
                  </div>
                  <button
                    onClick={() => recordFullPayment(inv.id)}
                    className="px-2.5 py-1 bg-emerald-600 text-white rounded font-bold"
                  >
                    Settle Bank
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-3.5 rounded-xl bg-rose-50/50 border border-rose-200 space-y-2">
            <div className="font-extrabold text-rose-950">Pending Vendor Payables ({pendingVendorDues.length})</div>
            {pendingVendorDues.map((pb) => (
              <div key={pb.id} className="flex items-center justify-between bg-white p-2.5 rounded-lg border">
                <div>
                  <div className="font-bold">{pb.vendor}</div>
                  <div className="text-[11px] text-slate-500">{pb.category} • ₹{Number(pb.totalAmount).toLocaleString('en-IN')}</div>
                </div>
                <button
                  onClick={() => markPurchasePaid(pb.id)}
                  className="px-2.5 py-1 bg-slate-900 text-white rounded font-bold"
                >
                  Pay Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}