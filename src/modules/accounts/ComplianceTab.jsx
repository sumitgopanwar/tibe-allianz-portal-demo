
import { usePortal } from '../../context/PortalContext';

export default function ComplianceTab() {
  const {
    complianceList,
    setComplianceList,
    triggerToast,
  } = usePortal();

  return (
    <>
                  <div className="bg-white p-5 rounded-2xl border text-xs space-y-2">
                    <h3 className="text-sm font-bold mb-2">Statutory Compliance Filings</h3>
                    {complianceList.map((c) => (
                      <div key={c.code} className="p-3 rounded-xl bg-slate-50 border flex justify-between items-center">
                        <span><b>{c.code}:</b> {c.name} (Due: {c.dueDate})</span>
                        <button onClick={() => { setComplianceList((p) => p.map((x) => (x.code === c.code ? { ...x, status: 'Compliant' } : x))); triggerToast(`${c.code} filed!`); }} className="px-2.5 py-1 bg-blue-700 text-white rounded-lg font-bold">
                          {c.status === 'Compliant' ? '✓ Compliant' : 'File Challan'}
                        </button>
                      </div>
                    ))}
                  </div>
    </>
  );
}
