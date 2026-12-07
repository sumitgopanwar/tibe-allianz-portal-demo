import {
  Send,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function InvoicesTab() {
  const {
    setInvoices,
    setPreviewInvoiceModal,
    setActiveModal,
    triggerToast,
    sendAutomatedSmsAlert,
    companyInvoices,
  } = usePortal();

  return (
    <>
                  <div className="bg-white p-5 rounded-2xl border overflow-x-auto">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-sm font-bold">18% GST Tax Invoices & Client Payment SMS Reminders</h3>
                      <button onClick={() => setActiveModal('newInvoice')} className="px-3 py-1.5 bg-blue-700 text-white rounded-xl text-xs font-bold">
                        + Create 18% GST Invoice
                      </button>
                    </div>
                    <table className="w-full text-left text-xs">
                      <thead><tr className="bg-slate-100"><th className="p-2.5">Invoice</th><th className="p-2.5">Client</th><th className="p-2.5">Total</th><th className="p-2.5">Status</th><th className="p-2.5">Actions</th></tr></thead>
                      <tbody>
                        {companyInvoices.map((i) => (
                          <tr key={i.id} className="border-t">
                            <td className="p-2.5 font-bold text-blue-700">{i.id}</td>
                            <td className="p-2.5 font-bold">{i.client}</td>
                            <td className="p-2.5 font-extrabold">₹{Number(i.total).toLocaleString('en-IN')}</td>
                            <td className="p-2.5">
                              <span className={`px-2 py-0.5 rounded-full font-bold ${i.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'}`}>
                                {i.status}
                              </span>
                            </td>
                            <td className="p-2.5 flex flex-wrap gap-1.5">
                              <button onClick={() => setPreviewInvoiceModal(i)} className="px-2.5 py-1 border rounded-lg font-bold">View GST PDF</button>
                              {i.status !== 'Paid' && (
                                <>
                                  <button
                                    onClick={() =>
                                      sendAutomatedSmsAlert(
                                        'Client Payment SMS',
                                        i.client,
                                        `Dear ${i.client}, reminder for GST Invoice ${i.id} of ₹${Number(i.total).toLocaleString('en-IN')}.`
                                      )
                                    }
                                    className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg font-bold"
                                  >
                                    Send Payment SMS
                                  </button>
                                  <button
                                    onClick={() => {
                                      setInvoices((p) => p.map((x) => (x.id === i.id ? { ...x, status: 'Paid' } : x)));
                                      triggerToast('Marked Paid!');
                                    }}
                                    className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-bold"
                                  >
                                    Mark Paid
                                  </button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
    </>
  );
}
