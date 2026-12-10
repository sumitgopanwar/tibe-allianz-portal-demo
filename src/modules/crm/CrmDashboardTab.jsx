import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  PauseCircle,
  BellRing,
  MessageCircle,
  Mail,
  Check,
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { openWhatsAppMessage, openGmailCompose } from '../../utils/shareLinks';

export default function CrmDashboardTab() {
  const {
    employees,
    deals,
    invoices,
    purchaseBills,
    renewalsList,
    hrRequests,
    loansList,
    complianceList,
    setSubTab,
    triggerToast,
  } = usePortal();

  const [sectorFilter, setSectorFilter] = useState('ALL');
  const [sentAlerts, setSentAlerts] = useState({});
  const [doneReminders, setDoneReminders] = useState({});

  const filteredDeals = deals.filter((d) =>
    sectorFilter === 'ALL' ? true : (d.sector || 'Private') === sectorFilter
  );

  const totalDeals = filteredDeals.length;
  const activeLeads = filteredDeals.filter((d) => d.activeStatus !== 'Inactive' && d.stage !== 'Closed').length;
  const closedDeals = filteredDeals.filter((d) => d.stage === 'Closed').length;
  const inactiveDeals = filteredDeals.filter((d) => d.activeStatus === 'Inactive').length;

  // ==================== SECTION 6: RECEIVABLES BREAKDOWN ====================
  // 1. Sales Receivable (Pending client invoice balances)
  const salesReceivable = invoices.reduce(
    (s, i) => s + Math.max(0, Number(i.netReceivable ?? i.total) - Number(i.paidAmount || 0)),
    0
  );
  // 2. TDS on Sales Receivable
  const tdsOnSales = invoices.reduce((s, i) => s + Number(i.tdsDeducted || 0), 0);
  // 3. ITC Claim on Purchase
  const itcOnPurchase = (purchaseBills || []).reduce((s, p) => s + Number(p.gstAmount || 0), 0);
  // 4. TCS / TCL Receivable
  const tcsReceivable = deals.reduce((s, d) => s + Number(d.tcsReceivable || 0), 0);

  const totalReceivableSum = salesReceivable + tdsOnSales + itcOnPurchase + tcsReceivable;

  // ==================== SECTION 6: PAYABLES BREAKDOWN ====================
  // 1. Purchase Payable (Unpaid vendor bills)
  const purchasePayable = (purchaseBills || [])
    .filter((p) => p.status !== 'Paid')
    .reduce((s, p) => s + Number(p.totalAmount || 0), 0);
  // 2. Salary Payable (Monthly payroll net outflow)
  const salaryPayable = employees.reduce((sum, emp) => {
    const gross = Number(emp.monthlySalary || 25000);
    const f = emp.statutoryFlags || {};
    const basic = Math.round(gross * 0.5);
    const epf = f.epf ? Math.min(3000, Math.round(basic * 0.12)) : 0;
    const esi = f.esi ? Math.round(gross * 0.0075) : 0;
    const pt = f.pt ? 200 : 0;
    const tds = f.tds ? Math.round(gross * 0.05) : 0;
    const emi = loansList
      .filter((l) => l.empId === emp.empId && l.status === 'Active')
      .reduce((s, l) => s + Number(l.monthlyEmi || 0), 0);
    return sum + Math.max(0, gross - epf - esi - pt - tds - emi);
  }, 0);
  // 3. TDS on Purchase Payable (2% on vendor base)
  const tdsOnPurchase = (purchaseBills || []).reduce(
    (s, p) => s + Math.round(Number(p.baseAmount || 0) * 0.02),
    0
  );
  // 4. GST Payable (Output GST - ITC)
  const outputGst = invoices.reduce((s, i) => s + Number(i.gst || 0), 0);
  const gstPayable = Math.max(0, outputGst - itcOnPurchase);
  // 5. Expenses Payable (Approved/Pending employee claims)
  const expensesPayable = hrRequests
    .filter((r) => Number(r.amount || 0) > 0)
    .reduce((s, r) => s + Number(r.amount || 0), 0);

  const totalPayableSum =
    purchasePayable + salaryPayable + tdsOnPurchase + gstPayable + expensesPayable;

  // ==================== SECTION 7: ALL DATE-WISE REMINDERS ====================
  // Covers: GST, TDS, PT, PF, ESI, ITR, Client, Salary, Server, Certificates, Assets
  const allReminders = [
    {
      id: 'REM-ITR',
      tag: 'ITR (Income Tax)',
      client: 'TIBE Allianz Pvt Ltd — Corporate ITR-6 & Audit',
      title: 'Advance Tax Q3 Installment & ITR Compliance Filing',
      due: '15 Dec 2026',
      phone: '919820955110',
      email: 'namrata.accounts@tibeallianz.com',
    },
    ...(complianceList || []).map((c) => ({
      id: `REM-${c.code}`,
      tag: c.code,
      client: `Statutory Compliance (${c.code})`,
      title: `${c.name} — ₹${Number(c.amount).toLocaleString('en-IN')}`,
      due: c.dueDate,
      phone: '919820955110',
      email: 'namrata.accounts@tibeallianz.com',
    })),
    {
      id: 'REM-SALARY',
      tag: 'Salary',
      client: `Monthly Payroll (${employees.length} Staff)`,
      title: `Salary Processing & Bank UTR — ₹${salaryPayable.toLocaleString('en-IN')}`,
      due: '31 Dec 2026',
      phone: '919833155019',
      email: 'sanjana.hr@tibeallianz.com',
    },
    {
      id: 'REM-ASSET',
      tag: 'Assets (Warranty)',
      client: 'Dell Latitude 5540 & Biometric Kit (#AST-01)',
      title: 'Laptop & Biometric Hardware Warranty Expiry Check',
      due: '28 Dec 2026',
      phone: '919920461822',
      email: 'dinesh.it@tibeallianz.com',
    },
    ...filteredDeals
      .filter((d) => d.activeStatus !== 'Inactive' && d.stage !== 'Closed')
      .map((d) => ({
        id: d.id,
        tag: `Client (${d.sector || 'Private'})`,
        client: d.company,
        title: d.followUpTask || 'Client Follow-Up',
        due: d.nextFollowUpDate || 'Tomorrow',
        phone: '919820011223',
        email: 'client@enterprise.in',
      })),
    ...(renewalsList || [])
      .filter((r) => r.status !== 'Renewed')
      .map((r) => ({
        id: r.id,
        tag: r.category === 'AMC Renewal' ? 'Server / AMC' : 'Certificates',
        client: r.client,
        title: r.itemName,
        due: r.expiryDate,
        phone: '919820011223',
        email: 'compliance@enterprise.in',
      })),
  ].filter((item) => !doneReminders[item.id]);

  const handleSendAlert = (rem, channel) => {
    const msg = `Hello,\n\nReminder from TIBE Allianz Pvt Ltd [${rem.tag}]:\n${rem.client} — ${rem.title}\nDue Date: ${rem.due}\n\nRegards,\nTIBE Allianz Team`;
    if (channel === 'whatsapp') {
      openWhatsAppMessage(rem.phone, msg);
    } else {
      openGmailCompose(rem.email, `[${rem.tag}] Reminder: ${rem.client}`, msg);
    }
    setSentAlerts((prev) => ({ ...prev, [rem.id]: true }));
    triggerToast(`✓ Reminder sent via ${channel === 'whatsapp' ? 'WhatsApp' : 'Gmail'}!`);
  };

  return (
    <div className="space-y-6">
      {/* Clean Header */}
      <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-base font-extrabold text-slate-900">CRM, Receivables & Payables Dashboard</h2>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs">
          {['ALL', 'Government', 'Private'].map((sec) => (
            <button
              key={sec}
              onClick={() => setSectorFilter(sec)}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition ${
                sectorFilter === sec ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {sec === 'ALL' ? 'All Sectors' : sec}
            </button>
          ))}
        </div>
      </div>

      {/* Deal Lifecycle Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <button onClick={() => setSubTab('pipeline')} className="bg-white p-4 rounded-2xl border border-slate-200/80 hover:border-blue-400 text-left">
          <div className="flex items-center justify-between text-slate-400 font-bold text-[10px] uppercase">
            <span>Total Deals</span>
            <Briefcase className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{totalDeals}</div>
        </button>

        <button onClick={() => setSubTab('pipeline')} className="bg-white p-4 rounded-2xl border border-slate-200/80 hover:border-emerald-400 text-left">
          <div className="flex items-center justify-between text-slate-400 font-bold text-[10px] uppercase">
            <span>Active Leads</span>
            <Clock className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1">{activeLeads}</div>
        </button>

        <button onClick={() => setSubTab('projects')} className="bg-white p-4 rounded-2xl border border-slate-200/80 hover:border-indigo-400 text-left">
          <div className="flex items-center justify-between text-slate-400 font-bold text-[10px] uppercase">
            <span>Closed Deals</span>
            <CheckCircle2 className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-extrabold text-indigo-800 mt-1">{closedDeals}</div>
        </button>

        <button onClick={() => setSubTab('pipeline')} className="bg-white p-4 rounded-2xl border border-slate-200/80 hover:border-amber-400 text-left">
          <div className="flex items-center justify-between text-slate-400 font-bold text-[10px] uppercase">
            <span>Inactive</span>
            <PauseCircle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-amber-700 mt-1">{inactiveDeals}</div>
        </button>
      </div>

      {/* SECTION 6 MATRIX: TOTAL RECEIVABLE VS. TOTAL PAYABLE COLUMNS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
        {/* Column 1: Total Receivable (Sales, TDS on Sales, ITC Claim on Purchase, TCS/TCL) */}
        <div className="bg-white p-6 rounded-2xl border-2 border-emerald-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
                <ArrowDownLeft className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">Total Receivable</h3>
                <span className="text-[11px] text-slate-400">Sales, TDS, ITC & TCS (TCL)</span>
              </div>
            </div>
            <div className="text-xl font-extrabold text-emerald-700">
              ₹{totalReceivableSum.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            <div className="py-2.5 flex justify-between items-center">
              <span className="font-bold text-slate-700">1. Sales (Client Invoices Due)</span>
              <span className="font-extrabold text-slate-900">₹{salesReceivable.toLocaleString('en-IN')}</span>
            </div>
            <div className="py-2.5 flex justify-between items-center">
              <span className="font-bold text-slate-700">2. TDS on Sales (Sec 194J / 194C)</span>
              <span className="font-extrabold text-indigo-700">₹{tdsOnSales.toLocaleString('en-IN')}</span>
            </div>
            <div className="py-2.5 flex justify-between items-center">
              <span className="font-bold text-slate-700">3. ITC Claim on Purchase (GSTR-2B)</span>
              <span className="font-extrabold text-emerald-700">₹{itcOnPurchase.toLocaleString('en-IN')}</span>
            </div>
            <div className="py-2.5 flex justify-between items-center">
              <span className="font-bold text-slate-700">4. TCS Receivable (TCL)</span>
              <span className="font-extrabold text-blue-700">₹{tcsReceivable.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Column 2: Total Payable (Purchase, Salary, TDS on Purchase, GST Payable, Expenses) */}
        <div className="bg-white p-6 rounded-2xl border-2 border-rose-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-rose-100 text-rose-700">
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">Total Payable</h3>
                <span className="text-[11px] text-slate-400">Purchase, Salary, TDS, GST & Expenses</span>
              </div>
            </div>
            <div className="text-xl font-extrabold text-rose-700">
              ₹{totalPayableSum.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            <div className="py-2 flex justify-between items-center">
              <span className="font-bold text-slate-700">1. Purchase (Vendor Bills)</span>
              <span className="font-extrabold text-slate-900">₹{purchasePayable.toLocaleString('en-IN')}</span>
            </div>
            <div className="py-2 flex justify-between items-center">
              <span className="font-bold text-slate-700">2. Salary (Monthly Net Payroll)</span>
              <span className="font-extrabold text-slate-900">₹{salaryPayable.toLocaleString('en-IN')}</span>
            </div>
            <div className="py-2 flex justify-between items-center">
              <span className="font-bold text-slate-700">3. TDS on Purchase</span>
              <span className="font-extrabold text-indigo-700">₹{tdsOnPurchase.toLocaleString('en-IN')}</span>
            </div>
            <div className="py-2 flex justify-between items-center">
              <span className="font-bold text-slate-700">4. GST Payable (Net Output GST)</span>
              <span className="font-extrabold text-rose-700">₹{gstPayable.toLocaleString('en-IN')}</span>
            </div>
            <div className="py-2 flex justify-between items-center">
              <span className="font-bold text-slate-700">5. Expenses (HRMS & Field Claims)</span>
              <span className="font-extrabold text-amber-700">₹{expensesPayable.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 7: ALL DATE-WISE REMINDERS (GST, TDS, PT, PF, ESI, ITR, Client, Salary, Server, Certificates, Assets) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <BellRing className="w-4 h-4 text-amber-500" />
            <span>Date-Wise Compliance, Tax (ITR/GST/TDS/PF/ESI/PT) & Client Reminders ({allReminders.length})</span>
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <th className="p-3">Category</th>
                <th className="p-3">Entity / Filing</th>
                <th className="p-3">Purpose / Details</th>
                <th className="p-3">Due Date</th>
                <th className="p-3 text-right">Send Reminder & Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allReminders.map((rem) => {
                const isSent = Boolean(sentAlerts[rem.id]);
                return (
                  <tr key={rem.id} className="hover:bg-slate-50">
                    <td className="p-3 whitespace-nowrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-extrabold text-[10px]">
                        {rem.tag}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-slate-900">{rem.client}</td>
                    <td className="p-3 text-slate-600">{rem.title}</td>
                    <td className="p-3 font-mono font-bold text-rose-700 whitespace-nowrap">{rem.due}</td>
                    <td className="p-3 text-right whitespace-nowrap space-x-1.5">
                      {isSent && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] inline-flex items-center gap-0.5 mr-1">
                          <Check className="w-3 h-3" /> Sent
                        </span>
                      )}
                      <button
                        onClick={() => handleSendAlert(rem, 'whatsapp')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold inline-flex items-center gap-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                      </button>
                      <button
                        onClick={() => handleSendAlert(rem, 'gmail')}
                        className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 font-bold inline-flex items-center gap-1"
                      >
                        <Mail className="w-3.5 h-3.5" /> Gmail
                      </button>
                      <button
                        onClick={() => {
                          setDoneReminders((p) => ({ ...p, [rem.id]: true }));
                          triggerToast(`✓ Marked "${rem.tag}" reminder as Done!`);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold hover:bg-slate-800"
                      >
                        Done
                      </button>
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