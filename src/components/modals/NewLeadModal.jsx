import { motion } from 'framer-motion';
import {
  X,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function NewLeadModal() {
  const {
    currentUser,
    setDeals,
    setActiveModal,
    newLeadForm,
    setNewLeadForm,
    triggerToast,
  } = usePortal();

  return (
    <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDeals((p) => [{ id: Date.now(), companyId: 'COMP-01', company: newLeadForm.company || 'Nagpur Client', title: newLeadForm.title || 'ERP Suite', pipeline: 'IT Services', stage: 'New', owner: currentUser.name, winProb: '82%', value: Number(newLeadForm.value) || 500000 }, ...p]);
                setActiveModal(null);
                triggerToast('Deal added!');
              }}
              className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs"
            >
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Add CRM Deal</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <input required type="text" placeholder="Client Company" value={newLeadForm.company} onChange={(e) => setNewLeadForm({ ...newLeadForm, company: e.target.value })} className="w-full p-2 border rounded-xl" />
              <input required type="text" placeholder="Project Title" value={newLeadForm.title} onChange={(e) => setNewLeadForm({ ...newLeadForm, title: e.target.value })} className="w-full p-2 border rounded-xl" />
              <input type="number" value={newLeadForm.value} onChange={(e) => setNewLeadForm({ ...newLeadForm, value: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Save</button></div>
            </form>
          </motion.div>
    </>
  );
}
