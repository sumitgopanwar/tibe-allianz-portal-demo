import { motion } from 'framer-motion';
import {
  X,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function NewInvoiceModal() {
  const {
    setInvoices,
    setActiveModal,
    newInvoiceForm,
    setNewInvoiceForm,
    triggerToast,
  } = usePortal();

  return (
    <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const base = Number(newInvoiceForm.base) || 100000;
                const gst = Math.round(base * 0.18);
                setInvoices((p) => [{ id: `INV-2026-${107 + p.length}`, companyId: 'COMP-01', client: newInvoiceForm.client, project: newInvoiceForm.project, base, gst, total: base + gst, status: 'Sent' }, ...p]);
                setActiveModal(null);
                triggerToast('Created 18% GST Invoice!');
              }}
              className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs"
            >
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Create 18% GST Invoice</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <input required type="text" value={newInvoiceForm.client} onChange={(e) => setNewInvoiceForm({ ...newInvoiceForm, client: e.target.value })} className="w-full p-2 border rounded-xl" />
              <input required type="text" value={newInvoiceForm.project} onChange={(e) => setNewInvoiceForm({ ...newInvoiceForm, project: e.target.value })} className="w-full p-2 border rounded-xl" />
              <input required type="number" value={newInvoiceForm.base} onChange={(e) => setNewInvoiceForm({ ...newInvoiceForm, base: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Generate</button></div>
            </form>
          </motion.div>
    </>
  );
}
