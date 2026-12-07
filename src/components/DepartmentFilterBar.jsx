import { motion } from 'framer-motion';
import {
  Search,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';

export default function DepartmentFilterBar() {
  const {
    deptFilter,
    setDeptFilter,
    empSearchQuery,
    setEmpSearchQuery,
    deptCounts,
  } = usePortal();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50/40 p-3 rounded-xl border border-slate-200 mb-4">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {[
          { id: 'ALL', label: `All Staff (${deptCounts.total})` },
          { id: 'IT Department', label: `IT Software (${deptCounts.itCount})` },
          { id: 'Sales Department', label: `Sales Team (${deptCounts.salesCount})` },
          { id: 'Field Operations', label: `Client Visits / Field (${deptCounts.fieldCount})` },
          { id: 'MGMT', label: `Mgmt, HR & Accounts (${deptCounts.mgmtCount})` },
        ].map((pill) => (
          <motion.button
            key={pill.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => setDeptFilter(pill.id)}
            className={`px-3 py-1.5 rounded-lg font-bold transition ${
              deptFilter === pill.id
                ? 'bg-gradient-to-r from-blue-700 to-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-blue-50'
            }`}
          >
            {pill.label}
          </motion.button>
        ))}
      </div>

      <div className="relative w-full sm:w-64">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
        <input
          type="text"
          value={empSearchQuery}
          onChange={(e) => setEmpSearchQuery(e.target.value)}
          placeholder="Search name, ID, role or team..."
          className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
        />
      </div>
    </div>
  );
}
