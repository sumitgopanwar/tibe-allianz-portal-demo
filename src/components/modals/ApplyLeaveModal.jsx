import { motion } from 'framer-motion';
import {
  X,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function ApplyLeaveModal() {
  const {
    currentUser,
    setHrRequests,
    setActiveModal,
    leaveForm,
    setLeaveForm,
    triggerToast,
  } = usePortal();

  return (
    <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setHrRequests((prev) => [{ id: Date.now(), companyId: 'COMP-01', expenseCategory: 'Leave', type: leaveForm.type, empId: currentUser.empId, employee: currentUser.name, detail: leaveForm.reason, amount: '1 Day', foodOverLimit: false, status: 'Pending Approval' }, ...prev]);
                setActiveModal(null);
                triggerToast('Leave submitted!');
              }}
              className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs"
            >
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Apply Leave</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <select value={leaveForm.type} onChange={(e) => setLeaveForm({ ...leaveForm, type: e.target.value })} className="w-full p-2 border rounded-xl">
                <option value="Sick Leave">Sick Leave</option>
                <option value="Casual Leave">Casual Leave</option>
                <option value="Earned Leave">Earned Leave</option>
                <option value="Comp-Off Leave">Comp-Off Leave</option>
                <option value="Event Leave">Event Leave</option>
                <option value="Loss of Pay">Loss of Pay (LOP)</option>
              </select>
              <input type="text" value={leaveForm.reason} onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })} className="w-full p-2 border rounded-xl" />
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Submit</button></div>
            </form>
          </motion.div>
    </>
  );
}
