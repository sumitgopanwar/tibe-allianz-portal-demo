import React, { useState } from 'react';
import {
  ShieldCheck,
  Plus,
  CheckCircle2,
  MessageCircle,
  Mail,
  Check,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { openWhatsAppMessage, openGmailCompose } from '../../utils/shareLinks';

export default function RenewalsTab() {
  const { renewalsList, addRenewalItem, markRenewalDone, triggerToast } = usePortal();
  const [filterCat, setFilterCat] = useState('ALL');
  const [showAdd, setShowAdd] = useState(false);
  const [sentMap, setSentMap] = useState({});

  const [form, setForm] = useState({
    category: 'Certification',
    client: '',
    itemName: '',
    expiryDate: '2027-01-15',
    amount: 25000,
    owner: 'Dinesh',
    phone: '919820011223',
    email: 'compliance@enterprise.in',
  });

  const filtered = (renewalsList || []).filter((r) =>
    filterCat === 'ALL' ? true : r.category === filterCat
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.client.trim() || !form.itemName.trim()) return;
    addRenewalItem(form);
    setForm({
      category: 'Certification',
      client: '',
      itemName: '',
      expiryDate: '2027-01-15',
      amount: 25000,
      owner: 'Dinesh',
      phone: '919820011223',
      email: 'compliance@enterprise.in',
    });
    setShowAdd(false);
  };

  const handleSendReminder = (item, channel) => {
    const msg = `Hello ${item.client},\n\nThis is a reminder from TIBE Allianz Pvt Ltd regarding your ${item.category}: "${item.itemName}" due on ${item.expiryDate} (Renewal Value: ₹${Number(item.amount).toLocaleString('en-IN')}).\n\nPlease confirm to proceed with renewal.\n\nRegards,\nTIBE Allianz Team`;

    if (channel === 'whatsapp') {
      openWhatsAppMessage(item.phone || '919820011223', msg);
    } else {
      openGmailCompose(
        item.email || 'compliance@enterprise.in',
        `Renewal Reminder: ${item.itemName} (${item.client})`,
        msg
      );
    }

    setSentMap((prev) => ({ ...prev, [item.id]: true }));
    triggerToast(
      `✓ Reminder sent to ${item.client} via ${channel === 'whatsapp' ? 'WhatsApp' : 'Gmail'}!`
    );
  };

  return (
    <div className="space-y-5">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        {/* Clean Minimalist Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-700" />
            <h2 className="text-base font-extrabold text-slate-900">
              Renewals & Certifications ({filtered.length})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {['ALL', 'Certification', 'AMC Renewal', 'Reminder'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`px-3 py-1.5 rounded-xl font-bold border transition ${
                  filterCat === cat
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat === 'ALL' ? 'All' : cat}
              </button>
            ))}
            <button
              onClick={() => setShowAdd((p) => !p)}
              className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center gap-1 ml-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Renewal
            </button>
          </div>
        </div>

        {/* Add Renewal / Certification Form */}
        {showAdd && (
          <form
            onSubmit={handleAdd}
            className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"
          >
            <div>
              <label className="font-bold block mb-1">Type</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full p-2 border rounded-lg bg-white font-semibold"
              >
                <option value="Certification">Certification (STQC / SSL / ISO)</option>
                <option value="AMC Renewal">AMC Renewal</option>
                <option value="Reminder">Compliance / Tender Reminder</option>
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">Client / Party *</label>
              <input
                required
                type="text"
                value={form.client}
                onChange={(e) => setForm({ ...form, client: e.target.value })}
                placeholder="e.g., Western Maritime Institute"
                className="w-full p-2 border rounded-lg bg-white"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Item / Certificate Name *</label>
              <input
                required
                type="text"
                value={form.itemName}
                onChange={(e) => setForm({ ...form, itemName: e.target.value })}
                placeholder="e.g., STQC Security & SSL Renewal"
                className="w-full p-2 border rounded-lg bg-white"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Client WhatsApp</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="919820011223"
                className="w-full p-2 border rounded-lg bg-white"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Client Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="client@enterprise.in"
                className="w-full p-2 border rounded-lg bg-white"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Expiry Date & Value (₹)</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={form.expiryDate}
                  onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                  className="w-full p-2 border rounded-lg bg-white"
                />
                <input
                  type="number"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  className="w-full p-2 border rounded-lg bg-white font-bold"
                />
              </div>
            </div>
            <div className="sm:col-span-3 flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="px-4 py-2 border rounded-lg font-bold bg-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-700 text-white rounded-lg font-bold"
              >
                Save Renewal
              </button>
            </div>
          </form>
        )}

        {/* Renewals Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <th className="p-3">Type</th>
                <th className="p-3">Client & Item</th>
                <th className="p-3">Due Date</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Send Reminder & Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((r) => {
                const isSent = Boolean(sentMap[r.id]);
                return (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold text-[10px]">
                        {r.category}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="font-bold text-slate-900">{r.client}</div>
                      <div className="text-[11px] text-slate-500">{r.itemName}</div>
                    </td>
                    <td className="p-3 font-mono font-bold text-rose-700 whitespace-nowrap">
                      {r.expiryDate}
                    </td>
                    <td className="p-3 font-extrabold whitespace-nowrap">
                      ₹{Number(r.amount).toLocaleString('en-IN')}
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                            r.status === 'Renewed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {r.status}
                        </span>
                        {isSent && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] inline-flex items-center gap-0.5">
                            <Check className="w-3 h-3" /> Sent
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3 text-right whitespace-nowrap space-x-1.5">
                      <button
                        onClick={() => handleSendReminder(r, 'whatsapp')}
                        className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg font-bold inline-flex items-center gap-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                      </button>
                      <button
                        onClick={() => handleSendReminder(r, 'gmail')}
                        className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-lg font-bold inline-flex items-center gap-1"
                      >
                        <Mail className="w-3.5 h-3.5" /> Gmail
                      </button>
                      {r.status !== 'Renewed' && (
                        <button
                          onClick={() => markRenewalDone(r.id)}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold inline-flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Renewed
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
    </div>
  );
}