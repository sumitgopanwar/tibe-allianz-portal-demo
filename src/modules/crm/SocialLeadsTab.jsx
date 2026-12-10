import React, { useState } from 'react';
import {
  Share2,
  MessageCircle,
  Mail,
  CheckCircle2,
  PlusCircle,
  Globe,
  Sparkles,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { INDIAN_STATES } from '../../constants/tabs';
import { openWhatsAppMessage, openGmailCompose } from '../../utils/shareLinks';

export default function SocialLeadsTab() {
  const { createNewDeal, triggerToast } = usePortal();
  const [recentWebhooks, setRecentWebhooks] = useState([
    {
      id: 'WH-01',
      channel: 'Facebook Lead Ads',
      client: 'Sahyadri Infra & Builders',
      requirement: 'TIBE 360° ERP + HRMS for 80 Staff',
      state: 'Maharashtra',
      sector: 'Private',
      phone: '919820199441',
      email: 'projects@sahyadriinfra.in',
      value: 450000,
      time: '10 mins ago',
      imported: true,
    },
    {
      id: 'WH-02',
      channel: 'Instagram Lead Ads',
      client: 'Narmada Agro Exports',
      requirement: 'FieldPulse 100m Geo-Fence & Expense App',
      state: 'Gujarat',
      sector: 'Private',
      phone: '919825044112',
      email: 'ops@narmadaexports.in',
      value: 220000,
      time: '32 mins ago',
      imported: true,
    },
    {
      id: 'WH-03',
      channel: 'WhatsApp Cloud API',
      client: 'Konkan Port Logistics',
      requirement: 'Biometric Attendance & Smart ID Cards',
      state: 'Maharashtra',
      sector: 'Government',
      phone: '919819288310',
      email: 'tender@konkanport.gov.in',
      value: 310000,
      time: '1 hr ago',
      imported: true,
    },
  ]);

  const [simForm, setSimForm] = useState({
    channel: 'Facebook Lead Ads',
    client: '',
    requirement: 'Enterprise ERP & GST Portal Demo',
    state: 'Maharashtra',
    sector: 'Private',
    phone: '919820011223',
    email: 'lead@client.in',
    value: 350000,
  });

  const handleSimulateWebhook = (e) => {
    e.preventDefault();
    if (!simForm.client.trim()) return;
    createNewDeal({
      company: simForm.client.trim(),
      title: `${simForm.requirement} [${simForm.channel}]`,
      sector: simForm.sector,
      state: simForm.state,
      value: simForm.value,
      stage: 'Lead',
      followUpTask: `Respond to ${simForm.channel} inquiry`,
    });
    setRecentWebhooks((prev) => [
      {
        id: `WH-${Date.now()}`,
        ...simForm,
        time: 'Just now',
        imported: true,
      },
      ...prev,
    ]);
    setSimForm((p) => ({ ...p, client: '' }));
  };

  return (
    <div className="space-y-6">
      {/* 4 Connected Lead Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        {[
          { name: 'Facebook Lead Ads', status: 'Webhook Ready', tag: 'Meta Graph API (Free)', color: 'border-blue-300 bg-blue-50/50 text-blue-900' },
          { name: 'Instagram Lead Ads', status: 'Webhook Ready', tag: 'Meta Graph API (Free)', color: 'border-pink-300 bg-pink-50/50 text-pink-900' },
          { name: 'WhatsApp Cloud API', status: 'Connected (wa.me)', tag: '₹0.145 / Utility Msg', color: 'border-emerald-300 bg-emerald-50/50 text-emerald-900' },
          { name: 'Gmail Client Sync', status: 'Connected (Compose)', tag: 'Google Workspace Free', color: 'border-indigo-300 bg-indigo-50/50 text-indigo-900' },
        ].map((ch) => (
          <div key={ch.name} className={`p-4 rounded-2xl border ${ch.color} space-y-1.5`}>
            <div className="font-extrabold text-sm flex items-center justify-between">
              <span>{ch.name}</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="font-bold text-[11px]">{ch.status}</div>
            <div className="text-[10px] opacity-80">{ch.tag}</div>
          </div>
        ))}
      </div>

      {/* Live Lead Capture Simulator (For Director Demo) */}
      <form onSubmit={handleSimulateWebhook} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3 text-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-700" /> Capture / Test Incoming Social & WhatsApp Lead
          </h3>
          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full">
            Auto-Syncs to Govt & Private Pipeline
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="font-bold block mb-1">Lead Source Channel</label>
            <select
              value={simForm.channel}
              onChange={(e) => setSimForm({ ...simForm, channel: e.target.value })}
              className="w-full p-2 border rounded-xl bg-slate-50 font-bold"
            >
              <option value="Facebook Lead Ads">Facebook Lead Ads</option>
              <option value="Instagram Lead Ads">Instagram Lead Ads</option>
              <option value="WhatsApp Cloud API">WhatsApp Business</option>
              <option value="Gmail Inquiry">Gmail Client Inquiry</option>
            </select>
          </div>
          <div>
            <label className="font-bold block mb-1">Client / Company Name *</label>
            <input
              required
              type="text"
              placeholder="e.g., Metro Smart Infra"
              value={simForm.client}
              onChange={(e) => setSimForm({ ...simForm, client: e.target.value })}
              className="w-full p-2 border rounded-xl bg-slate-50"
            />
          </div>
          <div>
            <label className="font-bold block mb-1">Sector & State</label>
            <div className="grid grid-cols-2 gap-1.5">
              <select
                value={simForm.sector}
                onChange={(e) => setSimForm({ ...simForm, sector: e.target.value })}
                className="p-2 border rounded-xl bg-slate-50 font-semibold"
              >
                <option value="Private">Private</option>
                <option value="Government">Govt</option>
              </select>
              <select
                value={simForm.state}
                onChange={(e) => setSimForm({ ...simForm, state: e.target.value })}
                className="p-2 border rounded-xl bg-slate-50 font-semibold"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-end">
            <button type="submit" className="w-full py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-extrabold flex items-center justify-center gap-1.5">
              <PlusCircle className="w-4 h-4" /> Push Lead to CRM
            </button>
          </div>
        </div>
      </form>

      {/* Live Social & WhatsApp Leads Stream */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3 text-xs">
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Share2 className="w-4 h-4 text-indigo-700" /> Recent Facebook, Instagram & WhatsApp Leads
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b">
                <th className="p-3">Source</th>
                <th className="p-3">Client & Requirement</th>
                <th className="p-3">Sector & State</th>
                <th className="p-3">Est. Value</th>
                <th className="p-3 text-right">Instant Reply</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentWebhooks.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="p-3 font-extrabold text-indigo-800">{item.channel}</td>
                  <td className="p-3">
                    <div className="font-bold text-slate-900">{item.client}</div>
                    <div className="text-[11px] text-slate-500">{item.requirement}</div>
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-bold">
                      {item.sector} • {item.state}
                    </span>
                  </td>
                  <td className="p-3 font-extrabold">₹{Number(item.value).toLocaleString('en-IN')}</td>
                  <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                    <button
                      onClick={() => {
                        openWhatsAppMessage(
                          item.phone,
                          `Hi ${item.client}, thank you for contacting TIBE Allianz Pvt Ltd via ${item.channel} regarding ${item.requirement}. Let's schedule a quick demo!`
                        );
                        triggerToast(`✓ WhatsApp reply opened for ${item.client}!`);
                      }}
                      className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg font-bold inline-flex items-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </button>
                    <button
                      onClick={() => {
                        openGmailCompose(
                          item.email,
                          `TIBE Allianz Proposal — ${item.requirement}`,
                          `Hello ${item.client},\n\nThank you for reaching out via ${item.channel}. We would be glad to demonstrate ${item.requirement}.\n\nRegards,\nTIBE Allianz Team`
                        );
                        triggerToast(`✓ Gmail compose opened for ${item.client}!`);
                      }}
                      className="px-2.5 py-1 bg-blue-50 text-blue-800 border border-blue-200 rounded-lg font-bold inline-flex items-center gap-1"
                    >
                      <Mail className="w-3.5 h-3.5" /> Gmail
                    </button>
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