
import { usePortal } from '../../context/PortalContext';

export default function AccountExpensesTab() {
  const {
    setExpenses,
    triggerToast,
    companyExpenses,
  } = usePortal();

  return (
    <>
                  <div className="bg-white p-5 rounded-2xl border text-xs space-y-2">
                    <h3 className="text-sm font-bold mb-2">Expenses & Loan Payout Queue</h3>
                    {companyExpenses.map((ex) => (
                      <div key={ex.id} className="p-3 rounded-xl bg-slate-50 border flex justify-between items-center">
                        <span><b>{ex.category}:</b> {ex.desc} — <b>₹{Number(ex.amount).toLocaleString('en-IN')}</b></span>
                        {ex.status !== 'Paid' ? (
                          <button onClick={() => { setExpenses((p) => p.map((x) => (x.id === ex.id ? { ...x, status: 'Paid' } : x))); triggerToast('Disbursed!'); }} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                            Disburse
                          </button>
                        ) : (
                          <span className="text-emerald-700 font-bold">✓ Paid</span>
                        )}
                      </div>
                    ))}
                  </div>
    </>
  );
}
