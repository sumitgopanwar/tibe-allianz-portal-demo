import React, { useState } from 'react';
import { Plus, X, Users, Clock, ClipboardCheck } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function InvoicesTab() {
  const {
    deals,
    invoices,
    linkedProjectLedger,
    createProjectInvoice,
    recordFullPayment,
  } = usePortal();

  const [modalOpen, setModalOpen] = useState(false);
  const [inspectTasksProject, setInspectTasksProject] = useState(null);
  const [form, setForm] = useState({
    projectId: deals[0]?.id || 'PRJ-101',
    baseAmount: 150000,
    paidAmount: 0,
    tdsApplicable: true,
  });

  const previewBase = Number(form.baseAmount) || 0;
  const previewGst = Math.round(previewBase * 0.18);
  const previewTds = form.tdsApplicable ? Math.round(previewBase * 0.02) : 0;
  const previewNetBank = previewBase + previewGst - previewTds;

  const handleCreate = (e) => {
    e.preventDefault();
    createProjectInvoice(form);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Project Manpower, Hours, Tasks & Billing Ledger */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Project Manpower, Employee Hours, Tasks & Billing Ledger
            </h2>
            <p className="text-xs text-slate-500">
              Shows exact manpower headcount, total employee hours, labor cost, and tasks completed per CRM project
            </p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Create GST / TDS Invoice
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <th className="p-3">CRM Project & Stage</th>
                <th className="p-3">Manpower Required / Active</th>
                <th className="p-3">Employee Time & Cost</th>
                <th className="p-3">Tasks Done (HRMS)</th>
                <th className="p-3">Billed / Received</th>
                <th className="p-3 text-right">Net Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {linkedProjectLedger.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="p-3">
                    <div className="font-bold text-slate-900">{row.title}</div>
                    <div className="text-[11px] text-slate-500">
                      {row.company} • <b>{row.stage}</b>
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="font-extrabold text-indigo-800 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> {row.manpowerCount} Staff Assigned
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      {row.manpowerNames.length > 0 ? row.manpowerNames.join(', ') : 'Unassigned'}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="font-bold text-blue-700 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {row.totalHours.toFixed(1)} / {row.estimatedHours || 50} hrs
                    </div>
                    <div className="text-[11px] font-bold text-rose-700 mt-0.5">
                      Labor Cost: ₹{row.hrmsEmployeeCost.toLocaleString('en-IN')}
                    </div>
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => setInspectTasksProject(row)}
                      className="px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg font-bold hover:bg-indigo-100 inline-flex items-center gap-1"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" />
                      <span>{row.taskBreakdown.length} Task Log(s)</span>
                    </button>
                  </td>
                  <td className="p-3">
                    <div className="font-bold text-slate-900">
                      Billed: ₹{row.totalInvoiced.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[11px] font-bold text-emerald-700">
                      Paid: ₹{row.paymentsReceived.toLocaleString('en-IN')}
                    </div>
                  </td>
                  <td
                    className={`p-3 text-right font-extrabold ${
                      row.netProjectMargin >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    ₹{row.netProjectMargin.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Client Invoices & Payments Register (Includes 2% TDS Receivable & Net Bank Payable) */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900">
          Project Invoices, 2% TDS Receivable & Client Payments
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <th className="p-3">Invoice #</th>
                <th className="p-3">Project & Client</th>
                <th className="p-3">Gross (Incl. 18% GST)</th>
                <th className="p-3">2% TDS Receivable</th>
                <th className="p-3">Net Bank Receivable</th>
                <th className="p-3">Paid</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => {
                const tds = Number(inv.tdsDeducted || 0);
                const netRec = inv.netReceivable ?? Number(inv.total) - tds;
                return (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-blue-700">{inv.id}</td>
                    <td className="p-3">
                      <b>{inv.projectName}</b>
                      <div className="text-[11px] text-slate-500">
                        {inv.client} • {inv.date}
                      </div>
                    </td>
                    <td className="p-3 font-semibold">₹{Number(inv.total).toLocaleString('en-IN')}</td>
                    <td className="p-3 font-bold text-indigo-700">
                      {tds > 0 ? `₹${tds.toLocaleString('en-IN')}` : '—'}
                    </td>
                    <td className="p-3 font-extrabold text-slate-900">
                      ₹{Number(netRec).toLocaleString('en-IN')}
                    </td>
                    <td className="p-3 font-bold text-emerald-700">
                      ₹{Number(inv.paidAmount).toLocaleString('en-IN')}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-bold ${
                          inv.status === 'Paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : inv.status === 'Partial'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {inv.status !== 'Paid' ? (
                        <button
                          onClick={() => recordFullPayment(inv.id)}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold"
                        >
                          Record Full Payment
                        </button>
                      ) : (
                        <span className="text-emerald-700 font-bold">✓ Settled</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspect Project Tasks & Manpower Modal */}
      {inspectTasksProject && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 space-y-3.5 text-xs shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-start border-b pb-2">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">{inspectTasksProject.title}</h3>
                <p className="text-slate-500">
                  {inspectTasksProject.company} • {inspectTasksProject.manpowerCount} Staff (
                  {inspectTasksProject.totalHours.toFixed(1)} hrs total)
                </p>
              </div>
              <button onClick={() => setInspectTasksProject(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {inspectTasksProject.taskBreakdown.length > 0 ? (
                inspectTasksProject.taskBreakdown.map((t) => (
                  <div key={t.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex justify-between font-bold">
                      <span className="text-blue-800">
                        {t.employee} ({t.dept})
                      </span>
                      <span className="text-emerald-700">
                        {t.hours} hrs • {t.date}
                      </span>
                    </div>
                    <p className="text-slate-700">{t.tasks}</p>
                  </div>
                ))
              ) : (
                <p className="text-slate-500">No tasks logged yet for this project.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create 18% GST + 2% TDS Project Invoice Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3.5 text-xs shadow-xl">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-extrabold">Create 18% GST & 2% TDS Project Invoice</h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="font-bold block mb-1">Linked CRM Project</label>
              <select
                value={form.projectId}
                onChange={(e) => setForm({ ...form, projectId: e.target.value })}
                className="w-full p-2 border rounded-xl"
              >
                {deals.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title} — {d.company}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold block mb-1">Taxable Base Amount (₹)</label>
                <input
                  type="number"
                  value={form.baseAmount}
                  onChange={(e) => setForm({ ...form, baseAmount: e.target.value })}
                  className="w-full p-2 border rounded-xl font-bold"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">Initial Payment Received (₹)</label>
                <input
                  type="number"
                  value={form.paidAmount}
                  onChange={(e) => setForm({ ...form, paidAmount: e.target.value })}
                  className="w-full p-2 border rounded-xl font-bold"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 font-bold text-indigo-900 bg-indigo-50/70 p-2.5 rounded-xl border border-indigo-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.tdsApplicable}
                onChange={(e) => setForm({ ...form, tdsApplicable: e.target.checked })}
              />
              <span>2% Client TDS / TCS Applicable (Deducted at Source)</span>
            </label>

            <div className="p-3 rounded-xl bg-slate-50 border space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span>+ 18% GST Output:</span>
                <b>₹{previewGst.toLocaleString('en-IN')}</b>
              </div>
              <div className="flex justify-between text-indigo-700">
                <span>− 2% TDS Receivable:</span>
                <b>− ₹{previewTds.toLocaleString('en-IN')}</b>
              </div>
              <div className="flex justify-between font-extrabold text-xs text-slate-900 pt-1 border-t">
                <span>Net Receivable in Bank:</span>
                <span>₹{previewNetBank.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded-xl">
                Cancel
              </button>
              <button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">
                Generate Invoice
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}