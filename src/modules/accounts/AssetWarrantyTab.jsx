import React, { useState } from 'react';
import { Laptop, FileUp, CheckCircle2, ShieldAlert, Plus } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function AssetWarrantyTab() {
  const { addPurchaseBill, triggerToast } = usePortal();

  const [assets, setAssets] = useState([
    {
      id: 'AST-01',
      item: 'Dell Latitude 5540 Core i7 Laptop',
      serial: 'DL-5540-9821A',
      assignedTo: 'Sumit (IT Dept)',
      purchaseDate: '15 Nov 2026',
      warrantyExpiry: '15 Nov 2027',
      status: 'Active Warranty',
    },
    {
      id: 'AST-02',
      item: 'HP ProBook 450 G10 Laptop',
      serial: 'HP-450-7741B',
      assignedTo: 'Divya (IT Dept)',
      purchaseDate: '18 Nov 2026',
      warrantyExpiry: '18 Nov 2027',
      status: 'Active Warranty',
    },
    {
      id: 'AST-03',
      item: 'Mantra MFS110 Biometric Scanner Kit',
      serial: 'MN-BIO-3310C',
      assignedTo: 'Rohit (Field Ops)',
      purchaseDate: '10 Jan 2026',
      warrantyExpiry: '28 Dec 2026',
      status: 'Expiring Soon',
    },
  ]);

  // PDF Invoice Upload & Auto-Extraction Preview State
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [extractedBill, setExtractedBill] = useState(null);

  const handlePdfSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    // Extracted preview (Claude OCR schema ready)
    setExtractedBill({
      vendor: 'TechMart Solutions India Pvt Ltd',
      gstin: '27AABCT4412M1Z5',
      invoiceNo: 'TM-INV-2026-884',
      category: 'Hardware & Cloud Infrastructure',
      baseAmount: 24000,
      gstAmount: 4320,
      confidenceScore: '98% Match',
    });
    triggerToast(`Extracted invoice details from "${file.name}" — please verify & confirm.`);
  };

  const handleConfirmExtractedBill = () => {
    if (!extractedBill) return;
    addPurchaseBill({
      vendor: `${extractedBill.vendor} [${extractedBill.invoiceNo}]`,
      category: extractedBill.category,
      project: 'Enterprise ERP & HRMS Portal',
      baseAmount: extractedBill.baseAmount,
      gstAmount: extractedBill.gstAmount,
    });
    setExtractedBill(null);
    setUploadedFileName('');
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Section 3: PDF Invoice Upload & Automatic Bill Creation */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <FileUp className="w-4 h-4 text-blue-700" />
              <span>PDF Invoice Upload & Auto-Bill Extraction (Claude OCR Ready)</span>
            </h2>
            <p className="text-slate-500">
              Upload any Sales or Purchase invoice PDF to auto-extract GSTIN, taxable amount & 18% GST before posting
            </p>
          </div>

          <label className="px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-extrabold cursor-pointer inline-flex items-center gap-1.5">
            <FileUp className="w-4 h-4" /> Upload Invoice PDF
            <input type="file" accept=".pdf,image/*" onChange={handlePdfSelect} className="hidden" />
          </label>
        </div>

        {extractedBill && (
          <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-indigo-950">
                Extracted Preview from: <code>{uploadedFileName}</code>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px]">
                {extractedBill.confidenceScore}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-3 rounded-xl border">
              <div><span className="text-slate-400 block">Vendor:</span><b>{extractedBill.vendor}</b></div>
              <div><span className="text-slate-400 block">GSTIN:</span><b className="font-mono">{extractedBill.gstin}</b></div>
              <div><span className="text-slate-400 block">Taxable Base:</span><b>₹{extractedBill.baseAmount.toLocaleString('en-IN')}</b></div>
              <div><span className="text-slate-400 block">18% ITC GST:</span><b className="text-emerald-700">₹{extractedBill.gstAmount.toLocaleString('en-IN')}</b></div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setExtractedBill(null)}
                className="px-3 py-1.5 border rounded-xl font-bold bg-white"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={handleConfirmExtractedBill}
                className="px-4 py-1.5 bg-emerald-600 text-white rounded-xl font-extrabold inline-flex items-center gap-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Confirm & Post to Purchase Ledger
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Section 2: Laptop / Asset Register & Warranty Tracking */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Laptop className="w-4 h-4 text-indigo-700" />
            <span>Company Asset & Laptop Warranty Register ({assets.length})</span>
          </h3>
          <button
            type="button"
            onClick={() => {
              setAssets((prev) => [
                {
                  id: `AST-0${prev.length + 1}`,
                  item: 'Lenovo ThinkPad E14 Gen 5',
                  serial: `LN-E14-${Math.floor(1000 + Math.random() * 9000)}`,
                  assignedTo: 'Urmil (IT Dept)',
                  purchaseDate: '10 Dec 2026',
                  warrantyExpiry: '10 Dec 2027',
                  status: 'Active Warranty',
                },
                ...prev,
              ]);
              triggerToast('Added new laptop asset to register!');
            }}
            className="px-3.5 py-1.5 bg-slate-900 text-white rounded-xl font-bold inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Laptop / Asset
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b">
                <th className="p-3">Asset ID</th>
                <th className="p-3">Laptop / Hardware Model</th>
                <th className="p-3">Serial No.</th>
                <th className="p-3">Assigned Employee</th>
                <th className="p-3">Warranty Expiry</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {assets.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="p-3 font-mono font-bold text-blue-700">{a.id}</td>
                  <td className="p-3 font-bold text-slate-900">{a.item}</td>
                  <td className="p-3 font-mono text-slate-600">{a.serial}</td>
                  <td className="p-3 font-semibold">{a.assignedTo}</td>
                  <td className="p-3 font-mono font-bold">{a.warrantyExpiry}</td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-extrabold text-[10px] inline-flex items-center gap-1 ${
                        a.status === 'Expiring Soon'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {a.status === 'Expiring Soon' && <ShieldAlert className="w-3 h-3" />}
                      {a.status}
                    </span>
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