import { motion } from 'framer-motion';
import {
  X,
} from 'lucide-react';
import { LOAN_POLICIES } from '../../data/mockData';
import { usePortal } from '../../context/PortalContext';

export default function ApplyLoanModal() {
  const {
    loanForm,
    setLoanForm,
    setActiveModal,
    loanPreviewCalc,
    handleApplyLoan,
  } = usePortal();

  return (
    <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <form onSubmit={handleApplyLoan} className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs">
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Apply / Sanction Loan</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <select value={loanForm.loanType} onChange={(e) => setLoanForm({ ...loanForm, loanType: e.target.value })} className="w-full p-2 border rounded-xl">
                {LOAN_POLICIES.map((pol) => <option key={pol.type} value={pol.type}>{pol.type}</option>)}
              </select>
              <input type="number" value={loanForm.principalAmount} onChange={(e) => setLoanForm({ ...loanForm, principalAmount: e.target.value })} className="w-full p-2 border rounded-xl font-bold" />
              <div className="p-2.5 bg-indigo-50 rounded-xl font-bold text-indigo-900">Monthly EMI: ₹{loanPreviewCalc.monthlyEmi.toLocaleString('en-IN')}/mo</div>
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Submit</button></div>
            </form>
          </motion.div>
    </>
  );
}
