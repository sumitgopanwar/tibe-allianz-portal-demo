
import { usePortal } from '../../context/PortalContext';

export default function ProjectsTab() {
  const {
    companyProjects,
    handleCompleteProjectMilestone,
  } = usePortal();

  return (
    <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {companyProjects.map((p) => (
                      <div key={p.id} className="bg-white p-5 rounded-2xl border space-y-3 text-xs">
                        <div className="flex justify-between font-bold text-sm"><span>{p.name} ({p.client})</span><span className="text-blue-700">{p.progress || 70}%</span></div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden"><div className="bg-blue-600 h-full" style={{ width: `${p.progress || 70}%` }} /></div>
                        <div className="flex justify-between items-center pt-1">
                          <span className="text-slate-500">Team: {p.team}</span>
                          <button onClick={() => handleCompleteProjectMilestone(p.id)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg font-bold">
                            Sign Off Milestone & GST Invoice
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
    </>
  );
}
