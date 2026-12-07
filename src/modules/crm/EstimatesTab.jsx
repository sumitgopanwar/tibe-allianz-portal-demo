
import { usePortal } from '../../context/PortalContext';

export default function EstimatesTab() {
  const {
    companyEstimates,
    handleConvertEstimate,
  } = usePortal();

  return (
    <>
                  <div className="bg-white p-5 rounded-2xl border overflow-x-auto">
                    <h3 className="text-sm font-bold mb-3">Client Quotations & Proposals</h3>
                    <table className="w-full text-left text-xs">
                      <thead><tr className="bg-slate-100"><th className="p-2.5">Quote #</th><th className="p-2.5">Client</th><th className="p-2.5">Base + 18% GST</th><th className="p-2.5">Status</th><th className="p-2.5">Action</th></tr></thead>
                      <tbody>
                        {companyEstimates.map((est) => (
                          <tr key={est.id} className="border-t">
                            <td className="p-2.5 font-bold text-blue-700">{est.id}</td>
                            <td className="p-2.5 font-bold">{est.client}</td>
                            <td className="p-2.5">₹{Number(est.amount).toLocaleString('en-IN')} (+₹{Number(est.gst).toLocaleString('en-IN')})</td>
                            <td className="p-2.5">{est.status}</td>
                            <td className="p-2.5">
                              {est.status !== 'Converted to Deal' ? (
                                <button onClick={() => handleConvertEstimate(est.id)} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                                  Convert to Deal →
                                </button>
                              ) : '✓ Converted'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
    </>
  );
}
