import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  PauseCircle,
  TrendingUp,
  ShoppingCart,
  BellRing,
  RefreshCw,
  MessageCircle,
  Mail,
  Check,
  Receipt,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { openWhatsAppMessage, openGmailCompose } from '../../utils/shareLinks';

export default function CrmDashboardTab() {
  const { deals, invoices, purchaseBills, renewalsList, setSubTab, triggerToast } = usePortal();
  const [sectorFilter, setSectorFilter] = useState('ALL');
  const [sentAlerts, setSentAlerts] = useState({});

  const filteredDeals = deals.filter((d) =>
    sectorFilter === 'ALL' ? true : (d.sector || 'Private') === sectorFilter
  );

  const totalDeals = filteredDeals.length;
  const activeLeads = filteredDeals.filter((d) => d.activeStatus !== 'Inactive' && d.stage !== 'Closed').length;
  const closedDeals = filteredDeals.filter((d) => d.stage === 'Closed').length;
  const inactiveDeals = filteredDeals.filter((d) => d.activeStatus === 'Inactive').length;

  const totalSales = invoices.reduce((s, i) => s + Number(i.total || 0), 0);
  const totalPurchase = (purchaseBills || []).reduce((s, p) => s + Number(p.totalAmount || 0), 0);
  const upcomingRenewals = (renewalsList || []).filter((r) => r.status !== 'Renewed').length;

  // Client-Wise Monthly GST Summary
  const clientGstRows = invoices.map((inv) => ({
    id: inv.id,
    client: inv.client,
    project: inv.projectName,
    taxable: Number(inv.base || 0),
    gst: Number(inv.gst || 0),
    total: Number(inv.total || 0),
  }));
  const monthlyOutputGst = clientGstRows.reduce((s, r) => s + r.gst, 0);
  const monthlyInputGst = (purchaseBills || []).reduce((s, p) => s + Number(p.gstAmount || 0), 0);
  const netGstPayable = Math.max(0, monthlyOutputGst - monthlyInputGst);

  // Unified Reminders
  const activeReminders = [
    ...filteredDeals
      .filter((d) => d.activeStatus !== 'Inactive' && d.stage !== 'Closed')
      .map((d) => ({
        id: d.id,
        tag: `${d.sector || 'Private'} • ${d.state || 'MH'}`,
        client: d.company,
        title: d.followUpTask || 'Client Follow-Up',
        due: d.nextFollowUpDate || 'Tomorrow',
        phone: '919820011223',
        email: 'client@enterprise.in',
        tab: 'pipeline',
      })),
    ...(renewalsList || [])
      .filter((r) => r.status !== 'Renewed')
      .map((r) => ({
        id: r.id,
        tag: r.category,
        client: r.client,
        title: r.itemName,
        due: r.expiryDate,
        phone: '919820011223',
        email: 'compliance@enterprise.in',
        tab: 'renewals',
      })),
  ];

  const handleSendAlert = (rem, channel) => {
    const msg = `Hello ${rem.client},\n\nReminder from TIBE Allianz Pvt Ltd regarding: ${rem.title} (Due: ${rem.due}).\n\nRegards,\nTIBE Allianz Team`;
    if (channel === 'whatsapp') {
      openWhatsAppMessage(rem.phone, msg);
    } else {
      openGmailCompose(rem.email, `Reminder: ${rem.title}`, msg);
    }
    setSentAlerts((prev) => ({ ...prev, [rem.id]: true }));
    triggerToast(`✓ Reminder sent to ${rem.client} via ${channel === 'whatsapp' ? 'WhatsApp' : 'Gmail'}!`);
  };

  return (
    <div className="space-y-6">
      {/* Clean Minimalist Header */}
      <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-base font-extrabold text-slate-900">CRM Overview</h2>
          <span className="text-xs text-slate-400">•</span>
          <span className="text-xs font-semibold text-slate-500">Pipeline, GST & Reminders</span>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs">
          {['ALL', 'Government', 'Private'].map((sec) => (
            <button
              key={sec}
              onClick={() => setSectorFilter(sec)}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition ${
                sectorFilter === sec ? 'bg-slate-900 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {sec === 'ALL' ? 'All Sectors' : sec}
            </button>
          ))}
        </div>
      </div>

      {/* Clean 4-Card Deal Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <button onClick={() => setSubTab('pipeline')} className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-blue-400 text-left transition">
          <div className="flex items-center justify-between text-slate-400 font-bold text-[11px] uppercase">
            <span>Total Deals</span>
            <Briefcase className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2">{totalDeals}</div>
        </button>

        <button onClick={() => setSubTab('pipeline')} className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-emerald-400 text-left transition">
          <div className="flex items-center justify-between text-slate-400 font-bold text-[11px] uppercase">
            <span>Active Leads</span>
            <Clock className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-2">{activeLeads}</div>
        </button>

        <button onClick={() => setSubTab('projects')} className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-indigo-400 text-left transition">
          <div className="flex items-center justify-between text-slate-400 font-bold text-[11px] uppercase">
            <span>Closed Deals</span>
            <CheckCircle2 className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-extrabold text-indigo-800 mt-2">{closedDeals}</div>
        </button>

        <button onClick={() => setSubTab('pipeline')} className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-amber-400 text-left transition">
          <div className="flex items-center justify-between text-slate-400 font-bold text-[11px] uppercase">
            <span>Inactive</span>
            <PauseCircle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-amber-700 mt-2">{inactiveDeals}</div>
        </button>
      </div>

      {/* Clean 4-Card Finance & Alerts Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-5 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-sky-200 text-[11px] font-bold uppercase">
            <span>Total Sales</span>
            <TrendingUp className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold mt-2">₹{totalSales.toLocaleString('en-IN')}</div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white p-5 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-slate-300 text-[11px] font-bold uppercase">
            <span>Total Purchase</span>
            <ShoppingCart className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-xl font-extrabold mt-2">₹{totalPurchase.toLocaleString('en-IN')}</div>
        </div>

        <button onClick={() => setSubTab('renewals')} className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-5 rounded-2xl shadow-xs text-left">
          <div className="flex items-center justify-between text-emerald-100 text-[11px] font-bold uppercase">
            <span>Renewals</span>
            <RefreshCw className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold mt-2">{upcomingRenewals} Due</div>
        </button>

        <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white p-5 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between text-amber-100 text-[11px] font-bold uppercase">
            <span>Reminders</span>
            <BellRing className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold mt-2">{activeReminders.length} Active</div>
        </div>
      </div>

      {/* Client Monthly GST Summary + WhatsApp/Gmail Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
        {/* Monthly Client GST Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Receipt className="w-4 h-4 text-blue-700" /> Client Monthly GST (Dec 2026)
            </h3>
            <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 font-extrabold">
              Net Payable: ₹{netGstPayable.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center bg-slate-50 p-3 rounded-xl border border-slate-100">
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Output GST</div>
              <div className="font-extrabold text-slate-900 mt-0.5">₹{monthlyOutputGst.toLocaleString('en-IN')}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Input ITC</div>
              <div className="font-extrabold text-emerald-700 mt-0.5">−₹{monthlyInputGst.toLocaleString('en-IN')}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Net GST</div>
              <div className="font-extrabold text-blue-800 mt-0.5">₹{netGstPayable.toLocaleString('en-IN')}</div>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {clientGstRows.map((row) => (
              <div key={row.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">{row.client}</div>
                  <div className="text-[11px] text-slate-400">{row.project}</div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-blue-800">₹{row.gst.toLocaleString('en-IN')} GST</div>
                  <div className="text-[10px] text-slate-400">on ₹{row.taxable.toLocaleString('en-IN')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reminders with 1-Click WhatsApp & Gmail + Sent Confirmation */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <BellRing className="w-4 h-4 text-amber-500" /> Client & Renewal Reminders
          </h3>

          <div className="divide-y divide-slate-100">
            {activeReminders.map((rem) => {
              const isSent = Boolean(sentAlerts[rem.id]);
              return (
                <div key={rem.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{rem.client}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {rem.tag}
                      </span>
                      {isSent && (
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 inline-flex items-center gap-1">
                          <Check className="w-3 h-3" /> Sent
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {rem.title} • <b>{rem.due}</b>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleSendAlert(rem, 'whatsapp')}
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold inline-flex items-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </button>
                    <button
                      onClick={() => handleSendAlert(rem, 'gmail')}
                      className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 font-bold inline-flex items-center gap-1"
                    >
                      <Mail className="w-3.5 h-3.5" /> Gmail
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}