import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Download,
  Globe,
  FileSpreadsheet,
  Sparkles,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function ComplianceTab() {
  const {
    deals,
    invoices,
    purchaseBills,
    complianceList,
    fileComplianceChallan,
    triggerToast,
  } = usePortal();

  const [complianceMode, setComplianceMode] = useState('DOMESTIC'); // 'DOMESTIC' | 'GLOBAL_LUT'
  const [usdRate] = useState(84.5);

  // Automatic State-Based GST Classification (Maharashtra = 9% CGST + 9% SGST, Other States = 18% IGST)
  const gstLedgerRows = useMemo(() => {
    return invoices.map((inv) => {
      const linkedProj = deals.find((d) => d.id === inv.projectId);
      const clientState = linkedProj?.state || 'Maharashtra';
      const isIntraState = clientState === 'Maharashtra';
      const taxable = Number(inv.base || 0);
      const gstTotal = complianceMode === 'GLOBAL_LUT' ? 0 : Number(inv.gst || 0);
      const cgst = isIntraState && complianceMode === 'DOMESTIC' ? Math.round(gstTotal / 2) : 0;
      const sgst = isIntraState && complianceMode === 'DOMESTIC' ? gstTotal - cgst : 0;
      const igst = !isIntraState && complianceMode === 'DOMESTIC' ? gstTotal : 0;

      return {
        ...inv,
        clientState,
        supplyType:
          complianceMode === 'GLOBAL_LUT'
            ? 'Export (0% LUT)'
            : isIntraState
            ? 'Intra-State (CGST+SGST)'
            : 'Inter-State (IGST)',
        taxable,
        cgst,
        sgst,
        igst,
        gstTotal,
      };
    });
  }, [invoices, deals, complianceMode]);

  const totalOutputGst = gstLedgerRows.reduce((s, r) => s + r.gstTotal, 0);
  const totalInputItc = (purchaseBills || []).reduce((s, p) => s + Number(p.gstAmount || 0), 0);
  const netGstPayable = Math.max(0, totalOutputGst - totalInputItc);
  const totalTdsCredit = invoices.reduce((s, i) => s + Number(i.tdsDeducted || 0), 0);

  const handleExportGstCompile = () => {
    const headers = [
      'Invoice ID',
      'Client',
      'Place of Supply',
      'Supply Type',
      'Taxable Value (INR)',
      'CGST (9%)',
      'SGST (9%)',
      'IGST (18%)',
      'Total GST',
      'TDS Credit',
    ];
    const rows = gstLedgerRows.map((r) => [
      r.id,
      `"${r.client}"`,
      r.clientState,
      r.supplyType,
      r.taxable,
      r.cgst,
      r.sgst,
      r.igst,
      r.gstTotal,
      r.tdsDeducted || 0,
    ]);
    const csv = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', `TIBE_Allianz_GST_Compile_${complianceMode}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    triggerToast('✓ Compiled GSTR-1 / 3B report exported!');
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Clean Minimalist Header + Domestic / Global LUT Switcher */}
      <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-blue-700" />
          <h2 className="text-base font-extrabold text-slate-900">GST, TDS & Global Compliance</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setComplianceMode('DOMESTIC')}
              className={`px-3 py-1.5 rounded-lg font-bold transition ${
                complianceMode === 'DOMESTIC' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              India GST (INR)
            </button>
            <button
              onClick={() => setComplianceMode('GLOBAL_LUT')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 transition ${
                complianceMode === 'GLOBAL_LUT' ? 'bg-indigo-700 text-white' : 'text-slate-600'
              }`}
            >
              <Globe className="w-3.5 h-3.5" /> Global Export (LUT 0%)
            </button>
          </div>

          <button
            onClick={handleExportGstCompile}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-extrabold flex items-center gap-1.5 shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" /> Export GST Compile
          </button>
        </div>
      </div>

      {/* 4 Statutory Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80">
          <div className="text-[10px] font-bold uppercase text-slate-400">Output GST (GSTR-1)</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1">
            ₹{totalOutputGst.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {complianceMode === 'GLOBAL_LUT' ? 'Zero-Rated Export LUT' : 'CGST + SGST + IGST'}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-200/80">
          <div className="text-[10px] font-bold uppercase text-emerald-700">Input ITC (GSTR-2B)</div>
          <div className="text-xl font-extrabold text-emerald-700 mt-1">
            − ₹{totalInputItc.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Matched Vendor Bills</div>
        </div>

        <div className="bg-gradient-to-br from-blue-700 to-indigo-800 text-white p-5 rounded-2xl shadow-xs">
          <div className="text-[10px] font-bold uppercase text-sky-200">Net GSTR-3B Payable</div>
          <div className="text-xl font-extrabold mt-1">
            {complianceMode === 'GLOBAL_LUT'
              ? `$${Math.round(
                  gstLedgerRows.reduce((s, r) => s + r.taxable, 0) / usdRate
                ).toLocaleString('en-US')} USD`
              : `₹${netGstPayable.toLocaleString('en-IN')}`}
          </div>
          <div className="text-[11px] text-sky-200 mt-0.5">
            {complianceMode === 'GLOBAL_LUT' ? '0% Export Tax • ISO/GDPR Ready' : 'Due 20 Dec 2026'}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-indigo-200/80">
          <div className="text-[10px] font-bold uppercase text-indigo-700">TDS & TCS Credits</div>
          <div className="text-xl font-extrabold text-indigo-900 mt-1">
            ₹{totalTdsCredit.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Form 26AS / 16A Sync</div>
        </div>
      </div>

      {/* State-Wise CGST / SGST / IGST Split Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-blue-700" />
            <span>Client GST Breakdown (CGST / SGST vs. IGST)</span>
          </h3>
          <span className="text-[11px] font-bold text-slate-500">
            Home State: <b>Maharashtra (27)</b>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <th className="p-3">Invoice</th>
                <th className="p-3">Client & State</th>
                <th className="p-3">Tax Regime</th>
                <th className="p-3">Taxable</th>
                <th className="p-3">CGST (9%)</th>
                <th className="p-3">SGST (9%)</th>
                <th className="p-3">IGST (18%)</th>
                <th className="p-3 text-right">Total GST</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {gstLedgerRows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="p-3 font-mono font-bold text-blue-700">{row.id}</td>
                  <td className="p-3">
                    <div className="font-bold text-slate-900">{row.client}</div>
                    <div className="text-[11px] text-slate-400">{row.clientState}</div>
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-bold text-[10px]">
                      {row.supplyType}
                    </span>
                  </td>
                  <td className="p-3 font-bold">₹{row.taxable.toLocaleString('en-IN')}</td>
                  <td className="p-3">₹{row.cgst.toLocaleString('en-IN')}</td>
                  <td className="p-3">₹{row.sgst.toLocaleString('en-IN')}</td>
                  <td className="p-3 font-bold text-indigo-700">₹{row.igst.toLocaleString('en-IN')}</td>
                  <td className="p-3 text-right font-extrabold text-slate-900">
                    ₹{row.gstTotal.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Statutory Challan Filing Register (GSTR-3B, EPF, ESIC, PT, TDS/TCS) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Monthly Statutory Challans & Returns</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <th className="p-3">Code</th>
                <th className="p-3">Compliance Filing</th>
                <th className="p-3">Due Date</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {complianceList.map((c) => (
                <tr key={c.code} className="hover:bg-slate-50">
                  <td className="p-3 font-mono font-extrabold text-blue-800">{c.code}</td>
                  <td className="p-3 font-semibold text-slate-800">{c.name}</td>
                  <td className="p-3 font-mono font-bold text-slate-600">{c.dueDate}</td>
                  <td className="p-3 font-extrabold">₹{Number(c.amount).toLocaleString('en-IN')}</td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                        c.status === 'Compliant'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {c.status !== 'Compliant' ? (
                      <button
                        onClick={() => fileComplianceChallan(c.code)}
                        className="px-3 py-1 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-bold inline-flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> File Challan
                      </button>
                    ) : (
                      <span className="text-emerald-700 font-bold">✓ Filed</span>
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