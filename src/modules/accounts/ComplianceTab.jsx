import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function ComplianceTab() {
  const { complianceList, fileComplianceChallan } = usePortal();

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-emerald-600" />
        <div>
          <h2 className="text-base font-extrabold text-slate-900">GST & Indian Statutory Compliance Ledger</h2>
          <p className="text-xs text-slate-500">Synced with 18% GST client invoices and opt-in employee EPF / ESI / PT / TDS flags</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b">
              <th className="p-3">Code</th>
              <th className="p-3">Statutory Filing Description</th>
              <th className="p-3">Due Date</th>
              <th className="p-3">Payable Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {complianceList.map((c) => (
              <tr key={c.code} className="hover:bg-slate-50">
                <td className="p-3 font-bold text-indigo-700">{c.code}</td>
                <td className="p-3 font-semibold">{c.name}</td>
                <td className="p-3">{c.dueDate}</td>
                <td className="p-3 font-extrabold">₹{Number(c.amount).toLocaleString('en-IN')}</td>
                <td className="p-3">
                  <span className={`px-2.5 py-0.5 rounded-full font-bold ${c.status === 'Compliant' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {c.status}
                  </span>
                </td>
                <td className="p-3 text-right">
                  {c.status !== 'Compliant' ? (
                    <button onClick={() => fileComplianceChallan(c.code)} className="px-3 py-1 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-bold">
                      File Challan
                    </button>
                  ) : '✓ Filed'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}