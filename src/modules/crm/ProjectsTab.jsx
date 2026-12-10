import React, { useState } from 'react';
import {
  FolderKanban,
  CheckCircle2,
  Users,
  FileCheck2,
  Circle,
  Plus,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { INDIAN_STATES, WORK_CATEGORIES } from '../../constants/tabs';

const DOC_ITEMS = [
  { key: 'workOrder', label: 'Work Order PDF' },
  { key: 'workCompletion', label: 'Completion Cert.' },
  { key: 'agreement', label: 'Agreement' },
  { key: 'projectFile', label: 'Red File / Digital' },
];

export default function ProjectsTab() {
  const {
    linkedProjectLedger,
    renewalsList,
    signOffProjectMilestone,
    toggleProjectDocument,
    createWorkOrderEntry,
    triggerToast,
  } = usePortal();

  const [expandedId, setExpandedId] = useState(null);
  const [showNewWo, setShowNewWo] = useState(false);
  const [sectorFilter, setSectorFilter] = useState('ALL');
  const [certClearedIds, setCertClearedIds] = useState({ 'PRJ-102': true, 'PRJ-106': true });

  const [woForm, setWoForm] = useState({
    partyName: '',
    location: 'Navi Mumbai',
    state: 'Maharashtra',
    sector: 'Government',
    workCategory: WORK_CATEGORIES[0],
    activeStatus: 'Active',
    tenderAmount: 150000,
    startDate: '2026-12-10',
    finishDays: '30 Days',
    fileMode: 'Both (Red File + Digital)',
    taxInvoiceNo: 'INV-2026-109',
    taxableValue: 127119,
    gstAmount: 22881,
    taxInvoiceAmt: 150000,
    partPayment: 'Pending',
    tcsReceivable: 1271,
    tdsReceivable: 2542,
    securityAmt: 7500,
    concernPerson: 'Rohit',
    requiredManpower: 3,
    overtimeHours: 4,
  });

  const handleCreateWo = (e) => {
    e.preventDefault();
    if (!woForm.partyName.trim()) return;
    createWorkOrderEntry(woForm);
    setShowNewWo(false);
  };

  const filteredProjects = linkedProjectLedger.filter((p) =>
    sectorFilter === 'ALL' ? true : (p.sector || 'Private') === sectorFilter
  );

  // Check if any certification renewal is due for a client
  const hasPendingCertRenewal = (clientName) =>
    (renewalsList || []).some(
      (r) =>
        r.status !== 'Renewed' &&
        r.category === 'Certification' &&
        r.client.toLowerCase().includes(clientName.toLowerCase().split(' ')[0])
    );

  return (
    <div className="space-y-6 text-xs">
      {/* Clean Minimalist Header */}
      <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <FolderKanban className="w-5 h-5 text-blue-700" />
          <h2 className="text-base font-extrabold text-slate-900">
            Work Orders & Profit/Loss ({filteredProjects.length})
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
                {sec === 'ALL' ? 'All' : sec}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowNewWo((p) => !p)}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-extrabold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> New Work Order
          </button>
        </div>
      </div>

      {/* Add Work Order Form */}
      {showNewWo && (
        <form onSubmit={handleCreateWo} className="bg-white p-5 rounded-2xl border-2 border-blue-200 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900">Create Work Order</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="font-bold block mb-1">Party / Client *</label>
              <input
                required
                type="text"
                placeholder="e.g., Konkan Maritime Hub"
                value={woForm.partyName}
                onChange={(e) => setWoForm({ ...woForm, partyName: e.target.value })}
                className="w-full p-2 border rounded-xl bg-slate-50"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Sector</label>
              <select
                value={woForm.sector}
                onChange={(e) => setWoForm({ ...woForm, sector: e.target.value })}
                className="w-full p-2 border rounded-xl bg-slate-50 font-bold"
              >
                <option value="Government">Government</option>
                <option value="Private">Private</option>
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">State</label>
              <select
                value={woForm.state}
                onChange={(e) => setWoForm({ ...woForm, state: e.target.value })}
                className="w-full p-2 border rounded-xl bg-slate-50 font-semibold"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">Location</label>
              <input
                type="text"
                value={woForm.location}
                onChange={(e) => setWoForm({ ...woForm, location: e.target.value })}
                className="w-full p-2 border rounded-xl"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="font-bold block mb-1">Work Category</label>
              <select
                value={woForm.workCategory}
                onChange={(e) => setWoForm({ ...woForm, workCategory: e.target.value })}
                className="w-full p-2 border rounded-xl bg-slate-50 font-semibold"
              >
                {WORK_CATEGORIES.map((wc) => (
                  <option key={wc} value={wc}>{wc}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold block mb-1">Status</label>
              <select
                value={woForm.activeStatus}
                onChange={(e) => setWoForm({ ...woForm, activeStatus: e.target.value })}
                className="w-full p-2 border rounded-xl bg-slate-50 font-bold"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div>
              <label className="font-bold block mb-1">File Mode</label>
              <select
                value={woForm.fileMode}
                onChange={(e) => setWoForm({ ...woForm, fileMode: e.target.value })}
                className="w-full p-2 border rounded-xl bg-slate-50"
              >
                <option value="Both (Red File + Digital)">Both (Red File + Digital)</option>
                <option value="Physical Red File">Physical Red File</option>
                <option value="Digital PDF Only">Digital PDF Only</option>
              </select>
            </div>

            <div>
              <label className="font-bold block mb-1">Tender Value (₹)</label>
              <input
                type="number"
                value={woForm.tenderAmount}
                onChange={(e) => setWoForm({ ...woForm, tenderAmount: e.target.value })}
                className="w-full p-2 border rounded-xl font-extrabold text-blue-900"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Concern Person</label>
              <input
                type="text"
                value={woForm.concernPerson}
                onChange={(e) => setWoForm({ ...woForm, concernPerson: e.target.value })}
                className="w-full p-2 border rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Manpower Needed</label>
              <input
                type="number"
                value={woForm.requiredManpower}
                onChange={(e) => setWoForm({ ...woForm, requiredManpower: e.target.value })}
                className="w-full p-2 border rounded-xl font-bold"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Overtime Hours</label>
              <input
                type="number"
                value={woForm.overtimeHours}
                onChange={(e) => setWoForm({ ...woForm, overtimeHours: e.target.value })}
                className="w-full p-2 border rounded-xl font-bold"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowNewWo(false)} className="px-4 py-2 border rounded-xl font-bold">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 bg-blue-700 text-white rounded-xl font-extrabold">
              Save Work Order
            </button>
          </div>
        </form>
      )}

      {/* Work Order Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredProjects.map((proj) => {
          const isExpanded = expandedId === proj.id;
          const docs = proj.docs || { workOrder: true, workCompletion: false, agreement: true, projectFile: true };
          const isProfit = proj.netProjectMargin >= 0;
          const isGovt = (proj.sector || 'Private') === 'Government';
          const isCertCleared = Boolean(certClearedIds[proj.id]);
          const certDueAlert = hasPendingCertRenewal(proj.company);

          return (
            <div key={proj.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-extrabold uppercase bg-indigo-50 text-indigo-800 border border-indigo-200 px-2 py-0.5 rounded-full">
                      {proj.sector || 'Private'} • {proj.state || 'Maharashtra'}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                        proj.activeStatus === 'Inactive'
                          ? 'bg-slate-200 text-slate-700'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {proj.activeStatus || 'Active'}
                    </span>

                    {/* Government STQC / SSL / DSC Certification Gate Badge */}
                    {isGovt && (
                      <button
                        type="button"
                        onClick={() => {
                          setCertClearedIds((prev) => ({ ...prev, [proj.id]: !isCertCleared }));
                          triggerToast(
                            !isCertCleared
                              ? `✓ STQC & SSL Clearance verified for ${proj.company}`
                              : `Marked STQC / SSL Clearance pending for ${proj.company}`
                          );
                        }}
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full inline-flex items-center gap-1 border ${
                          isCertCleared && !certDueAlert
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {isCertCleared && !certDueAlert ? (
                          <>
                            <ShieldCheck className="w-3 h-3" /> STQC / SSL Cleared
                          </>
                        ) : (
                          <>
                            <ShieldAlert className="w-3 h-3" /> STQC / SSL Pending
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-900 mt-1.5">{proj.company}</h3>
                  <div className="text-[11px] text-slate-500">
                    {proj.title} • {proj.location || 'Navi Mumbai'}
                  </div>
                </div>

                {/* Net Profit / Loss Pill */}
                <div
                  className={`px-3 py-1.5 rounded-xl font-extrabold text-right shrink-0 ${
                    isProfit
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  <div className="text-[9px] uppercase flex items-center justify-end gap-1">
                    {isProfit ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {isProfit ? 'Profit' : 'Loss'}
                  </div>
                  <div>₹{Math.abs(proj.netProjectMargin).toLocaleString('en-IN')}</div>
                </div>
              </div>

              {/* Manpower, Overtime, Tender & Cash Spend Strip */}
              <div className="grid grid-cols-4 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div>
                  <div className="text-[10px] text-slate-400 font-bold">MANPOWER</div>
                  <div className="font-extrabold text-slate-900 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-indigo-700" />
                    {proj.manpowerCount}/{proj.requiredManpower || 3}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold">HOURS + OT</div>
                  <div className="font-extrabold text-blue-800">
                    {proj.totalHours.toFixed(1)}h <span className="text-amber-700">(+{proj.overtimeHours || 2}h)</span>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold">TENDER</div>
                  <div className="font-extrabold text-slate-900">₹{Number(proj.value).toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold">COST + CASH</div>
                  <div className="font-extrabold text-rose-700">
                    ₹{(proj.hrmsEmployeeCost + (proj.cashBookSpend || 0)).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* 4-Document & File Status */}
              <div className="grid grid-cols-2 gap-1.5">
                {DOC_ITEMS.map((item) => {
                  const done = Boolean(docs[item.key]);
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => toggleProjectDocument(proj.id, item.key)}
                      className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 text-left ${
                        done
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-slate-50 text-slate-500 border-slate-200'
                      }`}
                    >
                      {done ? (
                        <FileCheck2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Expandable 24-Column Billing & Tax Drawer */}
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : proj.id)}
                className="w-full py-1.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-between"
              >
                <span>Invoice, TCS/TDS, Security & Balance ({proj.fileMode || 'Red File + Digital'})</span>
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {isExpanded && (
                <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-200 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-[11px]">
                  <div><span className="text-slate-400 block">Start / Finish:</span><b>{proj.startDate || '01 Dec 2026'} ({proj.finishDays || '20 Days'})</b></div>
                  <div><span className="text-slate-400 block">Tax Invoice:</span><b>{proj.taxInvoiceNo || 'INV-2026-101'}</b></div>
                  <div><span className="text-slate-400 block">Part Payment:</span><b>{proj.partPayment || 'Done'}</b></div>
                  <div><span className="text-slate-400 block">Taxable Value:</span><b>₹{Number(proj.taxableValue || Math.round(proj.value / 1.18)).toLocaleString('en-IN')}</b></div>
                  <div><span className="text-slate-400 block">GST (18%):</span><b>₹{Number(proj.gstAmount || Math.round(proj.value - proj.value / 1.18)).toLocaleString('en-IN')}</b></div>
                  <div><span className="text-slate-400 block">TCS Receivable:</span><b className="text-indigo-700">₹{Number(proj.tcsReceivable || 0).toLocaleString('en-IN')}</b></div>
                  <div><span className="text-slate-400 block">TDS Receivable:</span><b className="text-indigo-700">₹{Number(proj.tdsReceivable || 0).toLocaleString('en-IN')}</b></div>
                  <div><span className="text-slate-400 block">Security Deposit:</span><b>₹{Number(proj.securityAmt || 0).toLocaleString('en-IN')}</b></div>
                  <div><span className="text-slate-400 block">Balance Status:</span><b className="text-blue-800">{proj.balanceStatus || 'Active'}</b></div>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-slate-500">Team: <b>{(proj.manpowerNames || []).join(', ')}</b></span>
                <button
                  onClick={() => {
                    if (isGovt && (!isCertCleared || certDueAlert)) {
                      triggerToast('⚠ Verify STQC / SSL Certification clearance before billing this Govt Work Order!');
                      return;
                    }
                    signOffProjectMilestone(proj.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1 text-white ${
                    isGovt && (!isCertCleared || certDueAlert)
                      ? 'bg-amber-600 hover:bg-amber-700'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Sign Off & Bill
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}