import React, { useState } from 'react';
import {
  IndianRupee,
  Plus,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Printer,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function InvoicesTab() {
  const {
    deals,
    invoices,
    linkedProjectLedger,
    createProjectInvoice,
    recordFullPayment,
  } = usePortal();

  const [showNewInv, setShowNewInv] = useState(false);
  const [projectId, setProjectId] = useState(deals[0]?.id || 'PRJ-101');
  const [baseAmount, setBaseAmount] = useState('100000');
  const [paidAmount, setPaidAmount] = useState('0');
  const [tdsApplicable, setTdsApplicable] = useState(true);

  const selectedDeal = deals.find((d) => d.id === projectId) || deals[0];
  const isIntraState = (selectedDeal?.state || 'Maharashtra') === 'Maharashtra';
  const baseNum = Number(baseAmount) || 0;
  const gstNum = Math.round(baseNum * 0.18);
  const tdsNum = tdsApplicable ? Math.round(baseNum * 0.02) : 0;
  const totalNum = baseNum + gstNum;

  const handleCreate = (e) => {
    e.preventDefault();
    createProjectInvoice({
      projectId,
      baseAmount: baseNum,
      paidAmount: Number(paidAmount) || 0,
      tdsApplicable,
    });
    setBaseAmount('100000');
    setPaidAmount('0');
    setShowNewInv(false);
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Clean Header */}
      <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <IndianRupee className="w-5 h-5 text-emerald-700" />
          <h2 className="text-base font-extrabold text-slate-900">Work Order Profit & GST Billing</h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-xl font-bold flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" /> Print Ledger
          </button>
          <button
            onClick={() => setShowNewInv((p) => !p)}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-extrabold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> New GST Invoice
          </button>
        </div>
      </div>

      {/* Create 18% GST Invoice Form with Live CGST/SGST vs. IGST Preview */}
      {showNewInv && (
        <form onSubmit={handleCreate} className="bg-white p-5 rounded-2xl border-2 border-blue-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">Raise Client Tax Invoice</h3>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 font-bold text-[10px]">
              {selectedDeal?.state || 'Maharashtra'} • {isIntraState ? '9% CGST + 9% SGST' : '18% IGST'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2">
              <label className="font-bold block mb-1">Work Order / Client</label>
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full p-2.5 border rounded-xl bg-slate-50 font-semibold"
              >
                {deals.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.company} — {d.title} ({d.state || 'Maharashtra'})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">Taxable Amount (₹)</label>
              <input
                required
                type="number"
                value={baseAmount}
                onChange={(e) => setBaseAmount(e.target.value)}
                className="w-full p-2.5 border rounded-xl font-extrabold text-blue-900"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Advance Received (₹)</label>
              <input
                type="number"
                value={paidAmount}
                onChange={(e) => setPaidAmount(e.target.value)}
                className="w-full p-2.5 border rounded-xl font-bold text-emerald-700"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t">
            <label className="font-bold text-slate-700 flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={tdsApplicable}
                onChange={(e) => setTdsApplicable(e.target.checked)}
              />
              Deduct 2% Client TDS (₹{tdsNum.toLocaleString('en-IN')})
            </label>

            <div className="flex items-center gap-4">
              <span className="font-extrabold text-slate-800">
                Gross Total: ₹{totalNum.toLocaleString('en-IN')}
              </span>
              <button type="submit" className="px-5 py-2 bg-blue-700 text-white rounded-xl font-extrabold">
                Generate Invoice
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Reconciled Work Order Profit & Loss Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {linkedProjectLedger.map((proj) => {
          const isProfit = proj.netProjectMargin >= 0;
          return (
            <div key={proj.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    {proj.sector || 'Private'} • {proj.state || 'Maharashtra'}
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 mt-0.5">{proj.company}</h3>
                  <div className="text-[11px] text-slate-500 truncate">{proj.title}</div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-xl font-extrabold inline-flex items-center gap-1 ${
                    isProfit ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
                  }`}
                >
                  {isProfit ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  ₹{Math.abs(proj.netProjectMargin).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl text-center">
                <div>
                  <div className="text-[10px] text-slate-400 font-bold">Collected</div>
                  <div className="font-extrabold text-emerald-700">₹{proj.paymentsReceived.toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold">Labor + OT</div>
                  <div className="font-extrabold text-slate-800">₹{proj.hrmsEmployeeCost.toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold">Cash Spend</div>
                  <div className="font-extrabold text-rose-700">₹{(proj.cashBookSpend || 0).toLocaleString('en-IN')}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tax Invoices Register */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <h3 className="text-sm font-extrabold text-slate-900">Tax Invoices & UTR Settlements ({invoices.length})</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <th className="p-3">Invoice #</th>
                <th className="p-3">Client & Project</th>
                <th className="p-3">Taxable + GST</th>
                <th className="p-3">TDS</th>
                <th className="p-3">Net Receivable</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50">
                  <td className="p-3 font-mono font-bold text-blue-700">{inv.id}</td>
                  <td className="p-3">
                    <div className="font-bold text-slate-900">{inv.client}</div>
                    <div className="text-[11px] text-slate-400">{inv.projectName}</div>
                  </td>
                  <td className="p-3">
                    <b>₹{Number(inv.total).toLocaleString('en-IN')}</b>
                    <span className="text-[10px] text-slate-400 block">
                      (GST: ₹{Number(inv.gst).toLocaleString('en-IN')})
                    </span>
                  </td>
                  <td className="p-3 font-bold text-indigo-700">
                    ₹{Number(inv.tdsDeducted || 0).toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 font-extrabold text-slate-900">
                    ₹{Number(inv.netReceivable ?? inv.total).toLocaleString('en-IN')}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                        inv.status === 'Paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {inv.status !== 'Paid' ? (
                      <button
                        onClick={() => recordFullPayment(inv.id)}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold inline-flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Settle UTR
                      </button>
                    ) : (
                      <span className="font-mono text-[11px] text-emerald-700 font-bold">
                        {inv.utrRef || '✓ Paid'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}