import { motion } from 'framer-motion';
import {
  X,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function GeneralExpenseModal() {
  const {
    currentUser,
    setHrRequests,
    generalExpenseForm,
    setGeneralExpenseForm,
    setActiveModal,
    triggerToast,
  } = usePortal();

  return (
    <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const amt = Number(generalExpenseForm.amount) || 250;
                setHrRequests((prev) => [{ id: Date.now(), companyId: 'COMP-01', expenseCategory: generalExpenseForm.category, type: `${generalExpenseForm.category} Claim`, empId: currentUser.empId, employee: currentUser.name, detail: generalExpenseForm.detail, amount: `₹${amt}`, foodOverLimit: generalExpenseForm.category === 'Food' && amt > 500, status: 'Pending Approval' }, ...prev]);
                setActiveModal(null);
                triggerToast('Expense submitted!');
              }}
              className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs"
            >
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Submit Expense Claim</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <select value={generalExpenseForm.category} onChange={(e) => setGeneralExpenseForm({ ...generalExpenseForm, category: e.target.value })} className="w-full p-2 border rounded-xl">
                <option value="Client Meetings">Client Meetings</option>
                <option value="Petrol">Petrol / Fuel</option>
                <option value="Food">Food (₹500 Limit)</option>
                <option value="Other">Other</option>
              </select>
              <input required type="text" value={generalExpenseForm.detail} onChange={(e) => setGeneralExpenseForm({ ...generalExpenseForm, detail: e.target.value })} className="w-full p-2 border rounded-xl" />
              <input required type="number" value={generalExpenseForm.amount} onChange={(e) => setGeneralExpenseForm({ ...generalExpenseForm, amount: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-amber-600 text-white rounded-xl font-bold">Submit</button></div>
            </form>
          </motion.div>
    </>
  );
}
