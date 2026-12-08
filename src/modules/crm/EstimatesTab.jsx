import React, { useState } from 'react';
import { Plus, ArrowRight, X } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function EstimatesTab() {
  const { estimates, createEstimate, convertEstimateToDeal } = usePortal();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ client: '', title: '', baseAmount: 450000, validUntil: '30 Dec 2026' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.client.trim() || !form.title.trim()) return;
    createEstimate(form);
    setForm({ client: '', title: '', baseAmount: 450000, validUntil: '30 Dec 2026' });
    setModalOpen(false);
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">Quotations & Commercial Proposals</h2>
          <p className="text-xs text-slate-500">Create 18% GST quotes and convert approved proposals directly into the CRM pipeline</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Create Quotation
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b">
              <th className="p-3">Quote #</th>
              <th className="p-3">Client & Scope</th>
              <th className="p-3">Base Amount</th>
              <th className="p-3">GST (18%)</th>
              <th className="p-3">Total Quote</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {estimates.map((est) => (
              <tr key={est.id} className="hover:bg-slate-50">
                <td className="p-3 font-bold text-blue-700">{est.id}</td>
                <td className="p-3"><b>{est.client}</b><div className="text-[11px] text-slate-500">{est.title}</div></td>
                <td className="p-3 font-semibold">₹{Number(est.baseAmount).toLocaleString('en-IN')}</td>
                <td className="p-3 text-slate-600">₹{Number(est.gstAmount).toLocaleString('en-IN')}</td>
                <td className="p-3 font-extrabold">₹{Number(est.totalAmount).toLocaleString('en-IN')}</td>
                <td className="p-3">
                  <span className={`px-2.5 py-0.5 rounded-full font-bold ${est.status === 'Converted to Deal' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-50 text-blue-700'}`}>
                    {est.status}
                  </span>
                </td>
                <td className="p-3 text-right">
                  {est.status !== 'Converted to Deal' ? (
                    <button
                      onClick={() => convertEstimateToDeal(est.id)}
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold inline-flex items-center gap-1"
                    >
                      Convert to Pipeline <ArrowRight className="w-3 h-3" />
                    </button>
                  ) : (
                    <span className="text-emerald-700 font-bold">✓ In Pipeline</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-xl">
            <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">New Commercial Quotation</h3><button type="button" onClick={() => setModalOpen(false)}><X className="w-4 h-4" /></button></div>
            <div><label className="font-bold block mb-1">Client Company</label><input required type="text" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} className="w-full p-2 border rounded-xl" /></div>
            <div><label className="font-bold block mb-1">Scope / Project Title</label><input required type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full p-2 border rounded-xl" /></div>
            <div><label className="font-bold block mb-1">Base Amount (₹ + 18% GST)</label><input required type="number" value={form.baseAmount} onChange={(e) => setForm({ ...form, baseAmount: e.target.value })} className="w-full p-2 border rounded-xl font-bold" /></div>
            <div className="flex justify-end gap-2 pt-2"><button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Create Quote</button></div>
          </form>
        </div>
      )}
    </div>
  );
}