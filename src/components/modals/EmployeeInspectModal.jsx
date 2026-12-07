import { motion } from 'framer-motion';
import {
  X,
} from 'lucide-react';
import EmployeeProfileView from '../EmployeeProfileView';
import { usePortal } from '../../context/PortalContext';

export default function EmployeeInspectModal() {
  const {
    inspectEmployeeProfile,
    setInspectEmployeeProfile,
  } = usePortal();

  return (
    <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <div className="bg-slate-50 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-xs font-extrabold uppercase text-blue-700">360° Employee Profile & Stationery Inspector</span>
                <button onClick={() => setInspectEmployeeProfile(null)} className="p-1.5 rounded-lg bg-white border hover:bg-slate-100"><X className="w-4 h-4" /></button>
              </div>
              <EmployeeProfileView emp={inspectEmployeeProfile} />
            </div>
          </motion.div>
    </>
  );
}
