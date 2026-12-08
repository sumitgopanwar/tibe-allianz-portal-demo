import React, { useState } from 'react';
import { Sparkles, Users, ArrowRight, Plus, X } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function PreSalesTab() {
  const {
    preSalesProducts,
    deals,
    createNewDeal,
    setSubTab,
  } = usePortal();

  const [pitchModalProduct, setPitchModalProduct] = useState(null);
  const [pitchForm, setPitchForm] = useState({
    company: '',
    nextFollowUpDate: '10 Dec 2026, 11:30 AM',
    followUpTask: 'Live product demo & requirement mapping',
    processAhead: 'Deliver demo → Send 18% GST Proposal → Close deal',
  });

  const handleCreatePitchDeal = (e) => {
    e.preventDefault();
    if (!pitchModalProduct || !pitchForm.company.trim()) return;
    createNewDeal({
      company: pitchForm.company,
      title: `${pitchModalProduct.name} Rollout`,
      productName: pitchModalProduct.name,
      value: pitchModalProduct.startingPrice,
      stage: 'Pre-Sales',
      nextFollowUpDate: pitchForm.nextFollowUpDate,
      followUpTask: pitchForm.followUpTask,
      processAhead: pitchForm.processAhead,
    });
    setPitchModalProduct(null);
    setPitchForm((p) => ({ ...p, company: '' }));
    setSubTab('pipeline');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full">
            Pre-Sales Product Portfolio • Active Sales & Marketing Campaigns
          </span>
          <h2 className="text-base font-extrabold text-slate-900 mt-1.5">
            Ready-to-Sell Products & Assigned Sales Team ({preSalesProducts.length} Flagship Products)
          </h2>
          <p className="text-xs text-slate-500">
            Track which Sales & Field team members are pitching each product, linked client deals, and launch a new client pitch in 1 click
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          {preSalesProducts.map((prod) => {
            const linkedClients = deals.filter((d) => d.productName === prod.name);
            return (
              <div
                key={prod.id}
                className="p-5 rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50/70 to-white flex flex-col justify-between gap-4 shadow-2xs hover:border-blue-400 transition"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                      {prod.category}
                    </span>
                    <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {prod.pitchStatus}
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-900 flex items-start gap-1.5">
                    <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{prod.name}</span>
                  </h3>

                  <p className="text-slate-600 leading-relaxed">{prod.highlights}</p>

                  <div className="p-2.5 rounded-xl bg-slate-100/80 border border-slate-200 flex justify-between items-center">
                    <span className="text-slate-500 font-semibold">Base License Price:</span>
                    <span className="font-extrabold text-slate-900 text-sm">
                      ₹{Number(prod.startingPrice).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1">
                      <Users className="w-3 h-3" /> Sales & Marketing Team Pitching:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {prod.salesLeads.map((person) => (
                        <span
                          key={person}
                          className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold text-[11px]"
                        >
                          {person}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="text-[10px] font-bold uppercase text-slate-400">
                      Synced CRM Clients ({linkedClients.length}):
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {linkedClients.length > 0 ? (
                        linkedClients.map((c) => (
                          <span key={c.id} className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-semibold text-[10px] border border-emerald-200">
                            {c.company} ({c.stage})
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-400 italic">Ready for new client pitch</span>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setPitchModalProduct(prod)}
                  className="w-full py-2.5 px-3 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 transition"
                >
                  <Plus className="w-3.5 h-3.5" /> Pitch Product to New Client <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pitch Product to Client Modal */}
      {pitchModalProduct && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreatePitchDeal} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3.5 text-xs shadow-xl">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-extrabold text-slate-900">Start Pre-Sales Pitch</h3>
              <button type="button" onClick={() => setPitchModalProduct(null)}><X className="w-4 h-4" /></button>
            </div>
            <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 font-bold text-indigo-950">
              Product: {pitchModalProduct.name}
            </div>
            <div>
              <label className="font-bold block mb-1">Target Client Company</label>
              <input
                required
                type="text"
                placeholder="e.g., Metro Pharma Distributors"
                value={pitchForm.company}
                onChange={(e) => setPitchForm({ ...pitchForm, company: e.target.value })}
                className="w-full p-2 border rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Next Follow-Up Date & Time</label>
              <input
                required
                type="text"
                value={pitchForm.nextFollowUpDate}
                onChange={(e) => setPitchForm({ ...pitchForm, nextFollowUpDate: e.target.value })}
                className="w-full p-2 border rounded-xl font-semibold"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Follow-Up Task</label>
              <input
                required
                type="text"
                value={pitchForm.followUpTask}
                onChange={(e) => setPitchForm({ ...pitchForm, followUpTask: e.target.value })}
                className="w-full p-2 border rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Process Ahead</label>
              <input
                required
                type="text"
                value={pitchForm.processAhead}
                onChange={(e) => setPitchForm({ ...pitchForm, processAhead: e.target.value })}
                className="w-full p-2 border rounded-xl"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setPitchModalProduct(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
              <button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Add to Pre-Sales Pipeline</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}