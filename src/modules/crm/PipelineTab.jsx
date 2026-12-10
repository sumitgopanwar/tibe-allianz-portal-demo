import React, { useState } from 'react';
import {
  Briefcase,
  Plus,
  ArrowRight,
  MessageCircle,
  Mail,
  Check,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { CRM_PIPELINE_STAGES, INDIAN_STATES } from '../../constants/tabs';
import { openWhatsAppMessage, openGmailCompose } from '../../utils/shareLinks';

export default function PipelineTab() {
  const { deals, advanceDealStage, createNewDeal, triggerToast } = usePortal();

  const [sectorFilter, setSectorFilter] = useState('ALL');
  const [stateFilter, setStateFilter] = useState('ALL');
  const [showAdd, setShowAdd] = useState(false);
  const [sentIds, setSentIds] = useState({});

  const [form, setForm] = useState({
    company: '',
    title: '',
    sector: 'Private',
    state: 'Maharashtra',
    value: 350000,
    stage: 'Lead',
    followUpTask: 'Initial discovery & product demo',
  });

  const filtered = deals.filter((d) => {
    if (sectorFilter !== 'ALL' && (d.sector || 'Private') !== sectorFilter) return false;
    if (stateFilter !== 'ALL' && (d.state || 'Maharashtra') !== stateFilter) return false;
    return true;
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.title.trim()) return;
    createNewDeal(form);
    setForm({
      company: '',
      title: '',
      sector: 'Private',
      state: 'Maharashtra',
      value: 350000,
      stage: 'Lead',
      followUpTask: 'Initial discovery & product demo',
    });
    setShowAdd(false);
  };

  const sendClientFollowUp = (deal, channel) => {
    const msg = `Hello ${deal.company},\n\nFollow-up from TIBE Allianz Pvt Ltd regarding "${deal.title}" (${deal.followUpTask || 'Project Discussion'}).\n\nRegards,\nTIBE Allianz Team`;
    if (channel === 'whatsapp') {
      openWhatsAppMessage('919820011223', msg);
    } else {
      openGmailCompose('client@enterprise.in', `Follow-Up: ${deal.title}`, msg);
    }
    setSentIds((prev) => ({ ...prev, [deal.id]: true }));
    triggerToast(`✓ Follow-up sent to ${deal.company} via ${channel === 'whatsapp' ? 'WhatsApp' : 'Gmail'}!`);
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Clean Header & Sector / State Filters */}
      <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Briefcase className="w-5 h-5 text-blue-700" />
          <h2 className="text-base font-extrabold text-slate-900">
            Govt & Private Leads ({filtered.length})
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl">
            {['ALL', 'Government', 'Private'].map((sec) => (
              <button
                key={sec}
                onClick={() => setSectorFilter(sec)}
                className={`px-3 py-1 rounded-lg font-bold transition ${
                  sectorFilter === sec ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                {sec === 'ALL' ? 'All Sectors' : sec}
              </button>
            ))}
          </div>

          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="p-2 border border-slate-300 rounded-xl bg-slate-50 font-bold text-slate-800"
          >
            <option value="ALL">All States</option>
            {INDIAN_STATES.map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>

          <button
            onClick={() => setShowAdd((p) => !p)}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-extrabold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> New Lead
          </button>
        </div>
      </div>

      {/* Add Lead Form */}
      {showAdd && (
        <form onSubmit={handleCreate} className="bg-white p-5 rounded-2xl border-2 border-blue-200 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="font-bold block mb-1">Client / Department *</label>
            <input
              required
              type="text"
              placeholder="e.g., Maharashtra Maritime Board"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="w-full p-2 border rounded-xl bg-slate-50"
            />
          </div>
          <div>
            <label className="font-bold block mb-1">Project / Requirement *</label>
            <input
              required
              type="text"
              placeholder="e.g., Smart ID & Biometric Portal"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full p-2 border rounded-xl bg-slate-50"
            />
          </div>
          <div>
            <label className="font-bold block mb-1">Sector & State</label>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={form.sector}
                onChange={(e) => setForm({ ...form, sector: e.target.value })}
                className="p-2 border rounded-xl bg-slate-50 font-bold"
              >
                <option value="Government">Government</option>
                <option value="Private">Private</option>
              </select>
              <select
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="p-2 border rounded-xl bg-slate-50 font-semibold"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="font-bold block mb-1">Deal Value (₹)</label>
            <input
              type="number"
              value={form.value}
              onChange={(e) => setForm({ ...form, value: e.target.value })}
              className="w-full p-2 border rounded-xl font-extrabold text-blue-900"
            />
          </div>
          <div>
            <label className="font-bold block mb-1">Initial Stage</label>
            <select
              value={form.stage}
              onChange={(e) => setForm({ ...form, stage: e.target.value })}
              className="w-full p-2 border rounded-xl bg-slate-50 font-bold"
            >
              {CRM_PIPELINE_STAGES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button type="submit" className="w-full py-2 bg-blue-700 text-white rounded-xl font-extrabold">
              Save Lead
            </button>
          </div>
        </form>
      )}

      {/* Clean Pipeline Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <th className="p-3">Client & Project</th>
              <th className="p-3">Sector & State</th>
              <th className="p-3">Stage</th>
              <th className="p-3">Value</th>
              <th className="p-3">Next Follow-Up</th>
              <th className="p-3 text-right">Follow-Up & Stage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((d) => {
              const isSent = Boolean(sentIds[d.id]);
              return (
                <tr key={d.id} className="hover:bg-slate-50">
                  <td className="p-3">
                    <div className="font-bold text-slate-900">{d.company}</div>
                    <div className="text-[11px] text-slate-500">{d.title}</div>
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-extrabold text-[10px] ${
                        d.sector === 'Government'
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {d.sector || 'Private'}
                    </span>
                    <span className="ml-1.5 font-semibold text-slate-600">{d.state || 'Maharashtra'}</span>
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 font-extrabold text-[10px]">
                      {d.stage}
                    </span>
                  </td>
                  <td className="p-3 font-extrabold whitespace-nowrap">
                    ₹{Number(d.value).toLocaleString('en-IN')}
                  </td>
                  <td className="p-3">
                    <div className="font-semibold text-slate-700">{d.followUpTask}</div>
                    <div className="text-[10px] text-slate-400">{d.nextFollowUpDate}</div>
                  </td>
                  <td className="p-3 text-right whitespace-nowrap space-x-1.5">
                    {isSent && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] inline-flex items-center gap-0.5">
                        <Check className="w-3 h-3" /> Sent
                      </span>
                    )}
                    <button
                      onClick={() => sendClientFollowUp(d, 'whatsapp')}
                      className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg font-bold inline-flex items-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </button>
                    <button
                      onClick={() => sendClientFollowUp(d, 'gmail')}
                      className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-lg font-bold inline-flex items-center gap-1"
                    >
                      <Mail className="w-3.5 h-3.5" /> Gmail
                    </button>
                    {d.stage !== 'Closed' && (
                      <button
                        onClick={() => advanceDealStage(d.id, 1)}
                        className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold inline-flex items-center gap-1"
                      >
                        Next <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}