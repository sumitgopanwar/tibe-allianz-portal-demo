
import { usePortal } from '../../context/PortalContext';

export default function TicketsTab() {
  const {
    setTickets,
    triggerToast,
    companyTickets,
  } = usePortal();

  return (
    <>
                  <div className="bg-white p-5 rounded-2xl border text-xs space-y-3">
                    <h3 className="text-sm font-bold">Support Tickets & AMC Renewals</h3>
                    {companyTickets.map((t) => (
                      <div key={t.id} className="p-3 rounded-xl bg-slate-50 border flex justify-between items-center">
                        <span><b>{t.id}:</b> {t.client} — {t.subject}</span>
                        <button onClick={() => { setTickets((p) => p.map((x) => (x.id === t.id ? { ...x, status: 'Resolved' } : x))); triggerToast('Resolved!'); }} className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-bold">
                          {t.status === 'Resolved' ? '✓ Resolved' : 'Resolve'}
                        </button>
                      </div>
                    ))}
                  </div>
    </>
  );
}
