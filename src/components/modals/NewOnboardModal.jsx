import { motion } from 'framer-motion';
import {
  X,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function NewOnboardModal() {
  const {
    employees,
    setEmployees,
    newOnboard,
    setNewOnboard,
    setActiveModal,
    triggerToast,
  } = usePortal();

  return (
    <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const newEmp = {
                  companyId: 'COMP-01',
                  id: `EMP-${101 + employees.length}`,
                  loginPin: '1111',
                  name: newOnboard.name.trim() || 'New Joiner',
                  role: newOnboard.role,
                  jobTitle: newOnboard.role,
                  dept: newOnboard.dept,
                  team: newOnboard.team,
                  employmentType: newOnboard.employmentType,
                  monthlySalary: Number(newOnboard.monthlySalary) || 25000,
                  statutoryFlags: newOnboard.statutoryFlags,
                  dob: newOnboard.dob,
                  marriageAnniversary: newOnboard.marriageAnniversary,
                  joiningDate: newOnboard.joiningDate,
                  phone: newOnboard.phone,
                  address: newOnboard.address,
                };
                setEmployees((prev) => [newEmp, ...(Array.isArray(prev) ? prev : [])]);
                setActiveModal(null);
                triggerToast(`Created profile for ${newEmp.name} (${newEmp.id})!`);
              }}
              className="bg-white rounded-2xl max-w-lg w-full p-5 space-y-3 shadow-2xl text-xs"
            >
              <div className="flex justify-between items-center border-b pb-2"><h3 className="font-bold text-sm">Create Employee Profile</h3><button type="button" onClick={() => setActiveModal(null)}><X className="w-4 h-4" /></button></div>
              <div className="grid grid-cols-2 gap-2">
                <input required type="text" placeholder="Full Name" value={newOnboard.name} onChange={(e) => setNewOnboard({ ...newOnboard, name: e.target.value })} className="p-2 border rounded-xl" />
                <input required type="text" placeholder="Designation" value={newOnboard.role} onChange={(e) => setNewOnboard({ ...newOnboard, role: e.target.value })} className="p-2 border rounded-xl" />
              </div>
              <div className="flex flex-wrap gap-2 p-2.5 bg-slate-50 rounded-xl border">
                {['epf', 'esi', 'pt', 'tds'].map((k) => (
                  <label key={k} className="font-bold uppercase flex items-center gap-1">
                    <input type="checkbox" checked={newOnboard.statutoryFlags[k]} onChange={(e) => setNewOnboard((p) => ({ ...p, statutoryFlags: { ...p.statutoryFlags, [k]: e.target.checked } }))} />
                    {k}
                  </label>
                ))}
                <button type="button" onClick={() => setNewOnboard((p) => ({ ...p, statutoryFlags: { epf: false, esi: false, pt: false, tds: false } }))} className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold">
                  None (Exempt)
                </button>
              </div>
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setActiveModal(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button><button type="submit" className="px-4 py-1.5 bg-blue-700 text-white rounded-xl font-bold">Save</button></div>
            </form>
          </motion.div>
    </>
  );
}
