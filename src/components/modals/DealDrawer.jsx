import { motion } from 'framer-motion';
import {
  X,
  Send,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function DealDrawer() {
  const {
    currentCompany,
    selectedDealDrawer,
    setSelectedDealDrawer,
    sendAutomatedSmsAlert,
  } = usePortal();

  return (
    <>
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedDealDrawer(null)} className="fixed inset-0 bg-slate-900/50 z-40" />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl z-50 flex flex-col p-5 space-y-4 text-xs">
              <div className="flex justify-between items-center border-b pb-3">
                <h2 className="text-base font-extrabold">{selectedDealDrawer.company}</h2>
                <button onClick={() => setSelectedDealDrawer(null)}><X className="w-4 h-4" /></button>
              </div>
              <div><b>Deal:</b> {selectedDealDrawer.title} • <b>Value:</b> ₹{Number(selectedDealDrawer.value).toLocaleString('en-IN')}</div>
              <button
                onClick={() => sendAutomatedSmsAlert('Client CRM Follow-Up SMS', selectedDealDrawer.company, `Follow-up from ${currentCompany.name} regarding ${selectedDealDrawer.title}.`)}
                className="py-2 bg-blue-700 text-white rounded-xl font-bold"
              >
                Send Automated Follow-Up SMS
              </button>
            </motion.aside>
          </>
    </>
  );
}
