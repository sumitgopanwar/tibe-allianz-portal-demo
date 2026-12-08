import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function TicketsTab() {
  const { employees, tickets, createTicket, resolveTicket, amcRenewals, triggerToast } = usePortal();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ client: 'Novatech Solutions Pvt Ltd', subject: '', priority: 'High', assignedTo: 'Sumit Gopanwar' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.subject.trim()) return;
    createTicket(form);
    setForm((p) => ({ ...p, subject: '' }));
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Client Support Tickets & SLA Helpdesk</h2>
            <p className="text-xs text-slate-500">Assign client change requests and bugs directly to IT delivery engineers</p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Log Support Ticket
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b">
                <th className="p-3">Ticket #</th>
                <th className="p-3">Client & Issue</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Assigned Engineer</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tickets.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-blue-700">{t.id}</td>
                  <td className="p-3"><b>{t.client}</b><div className="text-[11px] text-slate-500">{t.subject}</div></td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold">{t.priority}</span></td>
                  <td className="p-3 font-semibold">{t.assignedTo}</td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold ${t.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {t.status !== 'Resolved' ? (
                      <button onClick={() => resolveTicket(t.id)} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                        Mark Resolved
                      </button>
                    ) : '✓ Resolved'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AMC Renewals */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900">Annual Maintenance Contracts (AMC) & Cloud Renewals</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b">
                <th className="p-3">Client</th>
                <th className="p-3">AMC / Hosting Service</th>
                <th className="p-3">Renewal Date</th>
                <th className="p-3">Annual Value</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {amcRenewals.map((a) => (
                <tr key={a.id}>
                  <td className="p-3 font-bold">{a.client}</td>
                  <td className="p-3">{a.service}</td>
                  <td className="p-3">{a.renewalDate} <span className="ml-1 text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">{a.alert}</span></td>
                  <td className="p-3 font-extrabold">₹{Number(a.amount).toLocaleString('en-IN')}</td>
                  <td className="p-3 text-right">
                    <button onClick={() => triggerToast(`AMC renewal reminder sent to ${a.client}!`)} className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg font-bold">
                      Send Reminder
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-xl">
            <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Log Client Support Ticket</h3><button type="button" onClick={() => setModalOpen(false)}><X className="w-4 h-4" /></button></div>
            <div><label className="font-bold block mb-1">Client</label><input required type="text" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} className="w-full p-2 border rounded-xl" /></div>
            <div><label className="font-bold block mb-1">Issue / Request</label><input required type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full p-2 border rounded-xl" /></div>
            <div className="grid grid-cols-2 gap-2.5">
              <div><label className="font-bold block mb-1">Priority</label><select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="w-full p-2 border rounded-xl"><option value="High">High</option><option value="Medium">Medium</option></select></div>
              <div><label className="font-bold block mb-1">Assign To</label><select value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} className="w-full p-2 border rounded-xl">{employees.map((e) => <option key={e.empId} value={e.name}>{e.name}</option>)}</select></div>
            </div>
            <div className="flex justify-end gap-2 pt-2"><button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Create Ticket</button></div>
          </form>
        </div>
      )}
    </div>
  );
}