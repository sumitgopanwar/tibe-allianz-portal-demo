import React, { useState } from 'react';
import { TrendingUp, ShoppingCart, ArrowDownLeft, ArrowUpRight, Plus } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function SalesPurchaseTab() {
  const { invoices, purchaseBills, addPurchaseBill, markPurchasePaid } = usePortal();
  const [subView, setSubView] = useState('sales'); // 'sales' | 'purchase'
  const [showAddBill, setShowAddBill] = useState(false);
  const [billForm, setBillForm] = useState({
    vendor: '',
    project: 'Enterprise ERP & HRMS Portal',
    category: 'Cloud & SSL Hosting',
    baseAmount: 25000,
    gstAmount: 4500,
    status: 'Payable',
  });

  const totalSales = invoices.reduce((s, i) => s + Number(i.total || 0), 0);
  const totalReceivable = invoices.reduce(
    (s, i) => s + Math.max(0, Number(i.netReceivable ?? i.total) - Number(i.paidAmount || 0)),
    0
  );
  const totalPurchase = (purchaseBills || []).reduce((s, p) => s + Number(p.totalAmount || 0), 0);
  const totalPayable = (purchaseBills || [])
    .filter((p) => p.status !== 'Paid')
    .reduce((s, p) => s + Number(p.totalAmount || 0), 0);

  const handleCreateBill = (e) => {
    e.preventDefault();
    if (!billForm.vendor.trim()) return;
    addPurchaseBill(billForm);
    setBillForm({ vendor: '', project: 'Enterprise ERP & HRMS Portal', category: 'Cloud & SSL Hosting', baseAmount: 25000, gstAmount: 4500, status: 'Payable' });
    setShowAddBill(false);
  };

  return (
    <div className="space-y-5">
      {/* 4 Financial Summary Cards: Sales, Total Receivable, Purchase, Total Payable */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="bg-white p-4 rounded-2xl border border-blue-200 shadow-2xs">
          <div className="flex items-center justify-between text-blue-700 font-bold text-[10px] uppercase">
            <span>Total Sales (Invoiced)</span>
            <TrendingUp className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-slate-900 mt-1">₹{totalSales.toLocaleString('en-IN')}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-2xs">
          <div className="flex items-center justify-between text-emerald-700 font-bold text-[10px] uppercase">
            <span>Total Receivable (Client Dues)</span>
            <ArrowDownLeft className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-emerald-700 mt-1">₹{totalReceivable.toLocaleString('en-IN')}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-600 font-bold text-[10px] uppercase">
            <span>Total Purchase & Expenses</span>
            <ShoppingCart className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl font-extrabold text-slate-900 mt-1">₹{totalPurchase.toLocaleString('en-IN')}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-rose-200 shadow-2xs">
          <div className="flex items-center justify-between text-rose-700 font-bold text-[10px] uppercase">
            <span>Total Payable (Vendor Dues)</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-rose-700 mt-1">₹{totalPayable.toLocaleString('en-IN')}</div>
        </div>
      </div>

      {/* Clean Sub-Module Switcher */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl text-xs">
            <button
              onClick={() => setSubView('sales')}
              className={`px-4 py-1.5 rounded-lg font-extrabold ${
                subView === 'sales' ? 'bg-blue-700 text-white' : 'text-slate-600'
              }`}
            >
              Sales & Receivables Register ({invoices.length})
            </button>
            <button
              onClick={() => setSubView('purchase')}
              className={`px-4 py-1.5 rounded-lg font-extrabold ${
                subView === 'purchase' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              Purchase, Expenses & Payables ({(purchaseBills || []).length})
            </button>
          </div>

          {subView === 'purchase' && (
            <button
              onClick={() => setShowAddBill((p) => !p)}
              className="px-3.5 py-2 bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> + Add Purchase / Expense Bill
            </button>
          )}
        </div>

        {showAddBill && subView === 'purchase' && (
          <form onSubmit={handleCreateBill} className="p-4 rounded-xl bg-slate-50 border grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <input
              required
              type="text"
              placeholder="Vendor / Supplier Name"
              value={billForm.vendor}
              onChange={(e) => setBillForm({ ...billForm, vendor: e.target.value })}
              className="p-2 border rounded-lg bg-white"
            />
            <select
              value={billForm.category}
              onChange={(e) => setBillForm({ ...billForm, category: e.target.value })}
              className="p-2 border rounded-lg bg-white font-semibold"
            >
              <option value="Cloud & SSL Hosting">Cloud & SSL Hosting</option>
              <option value="Biometric Hardware">Biometric Hardware</option>
              <option value="Smart ID Cards & Printing">Smart ID Cards & Printing</option>
              <option value="Software Licenses">Software Licenses</option>
            </select>
            <input
              type="number"
              placeholder="Base Amount (₹)"
              value={billForm.baseAmount}
              onChange={(e) =>
                setBillForm({
                  ...billForm,
                  baseAmount: e.target.value,
                  gstAmount: Math.round(Number(e.target.value) * 0.18),
                })
              }
              className="p-2 border rounded-lg bg-white font-bold"
            />
            <button type="submit" className="py-2 bg-blue-700 text-white rounded-lg font-bold">
              Record Payable
            </button>
          </form>
        )}

        {subView === 'sales' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-600 border-b">
                  <th className="p-3">Invoice #</th>
                  <th className="p-3">Client & Project</th>
                  <th className="p-3">Gross Sales</th>
                  <th className="p-3">Received</th>
                  <th className="p-3">Receivable Balance</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((inv) => {
                  const bal = Math.max(0, Number(inv.netReceivable ?? inv.total) - Number(inv.paidAmount || 0));
                  return (
                    <tr key={inv.id}>
                      <td className="p-3 font-bold text-blue-700">{inv.id}</td>
                      <td className="p-3"><b>{inv.client}</b> — {inv.projectName}</td>
                      <td className="p-3 font-bold">₹{Number(inv.total).toLocaleString('en-IN')}</td>
                      <td className="p-3 font-bold text-emerald-700">₹{Number(inv.paidAmount).toLocaleString('en-IN')}</td>
                      <td className="p-3 font-extrabold text-rose-700">₹{bal.toLocaleString('en-IN')}</td>
                      <td className="p-3 font-bold">{inv.status}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-600 border-b">
                  <th className="p-3">Bill #</th>
                  <th className="p-3">Vendor & Category</th>
                  <th className="p-3">Linked Project</th>
                  <th className="p-3">Total Payable (Incl. GST)</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(purchaseBills || []).map((pb) => (
                  <tr key={pb.id}>
                    <td className="p-3 font-bold text-slate-800">{pb.id}</td>
                    <td className="p-3"><b>{pb.vendor}</b> • {pb.category}</td>
                    <td className="p-3 text-blue-800 font-semibold">{pb.project}</td>
                    <td className="p-3 font-extrabold text-rose-700">₹{Number(pb.totalAmount).toLocaleString('en-IN')}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full font-bold ${pb.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        {pb.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {pb.status !== 'Paid' ? (
                        <button
                          onClick={() => markPurchasePaid(pb.id)}
                          className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold"
                        >
                          Pay Vendor
                        </button>
                      ) : (
                        <span className="text-emerald-700 font-bold">✓ Paid</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}