import { motion } from 'framer-motion';
import { usePortal } from '../../context/PortalContext';

export default function InvoicePreviewModal() {
  const {
    currentCompany,
    previewInvoiceModal,
    setPreviewInvoiceModal,
  } = usePortal();

  return (
    <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-3 text-xs">
              <div id="printable-invoice" className="space-y-3">
                <div className="font-extrabold text-base text-blue-900">{currentCompany.name} — GST TAX INVOICE ({previewInvoiceModal.id})</div>
                <div><b>Billed To:</b> {previewInvoiceModal.client}</div>
                <div className="p-3 bg-blue-900 text-white rounded-xl font-extrabold flex justify-between">
                  <span>GRAND TOTAL (INCL. 18% GST)</span><span>₹{Number(previewInvoiceModal.total).toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div className="flex justify-end gap-2"><button onClick={() => setPreviewInvoiceModal(null)} className="px-3 py-1.5 border rounded-xl">Close</button><button onClick={() => window.print()} className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Print GST PDF</button></div>
            </div>
          </motion.div>
    </>
  );
}
