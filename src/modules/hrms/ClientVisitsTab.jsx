
import { usePortal } from '../../context/PortalContext';

export default function ClientVisitsTab() {
  const {
    currentUser,
    clientVisitLogs,
    setClientVisitLogs,
    setActiveVisitsMap,
    setHrRequests,
    safeClientSites,
    selectedSiteId,
    setSelectedSiteId,
    visitPurpose,
    setVisitPurpose,
    travelMode,
    setTravelMode,
    travelKm,
    setTravelKm,
    travelAmount,
    setTravelAmount,
    foodAmount,
    setFoodAmount,
    selectedSite,
    activeUserVisit,
    isFoodOver500,
    triggerToast,
    sendAutomatedSmsAlert,
  } = usePortal();

  return (
    <>
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4 text-xs">
                      <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                        ✓ Verified Inside 100m Zone • Room No. 471, Sector 18, Kopar Khairane
                      </span>
                      <h2 className="text-base font-extrabold text-slate-900">
                        {activeUserVisit ? `Active Visit: ${activeUserVisit.clientCompany}` : `Client Visit Check-In — ${currentUser.name}`}
                      </h2>
                      {!activeUserVisit ? (
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <select value={selectedSiteId} onChange={(e) => setSelectedSiteId(e.target.value)} className="p-2.5 border rounded-xl bg-slate-50 font-semibold">
                              {safeClientSites.map((s) => (
                                <option key={s.id} value={s.id}>{s.clientCompany} — {s.locationName}</option>
                              ))}
                            </select>
                            <input type="text" value={visitPurpose} onChange={(e) => setVisitPurpose(e.target.value)} className="p-2.5 border rounded-xl" />
                          </div>
                          <button
                            onClick={() => {
                              const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                              const v = { id: `CV-${Date.now()}`, companyId: 'COMP-01', empId: currentUser.empId, employee: currentUser.name, dept: currentUser.department, clientCompany: selectedSite.clientCompany, locationName: selectedSite.locationName, checkInTime: now, checkOutTime: 'Active On-Site', expenseSummary: 'Pending Check-Out', status: 'Checked In (On-Site)' };
                              setActiveVisitsMap((p) => ({ ...(p || {}), [currentUser.empId]: v }));
                              setClientVisitLogs((p) => [v, ...(Array.isArray(p) ? p : [])]);
                              sendAutomatedSmsAlert('Field Check-In Alert', 'HR Manager & Director', `${currentUser.name} checked in at ${selectedSite.clientCompany} (18m inside 100m zone).`);
                            }}
                            className="w-full py-3 rounded-xl font-extrabold text-white bg-blue-700 hover:bg-blue-800"
                          >
                            Check In at Client Location & Notify HR / Director
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="grid grid-cols-3 gap-3">
                            <select value={travelMode} onChange={(e) => setTravelMode(e.target.value)} className="p-2 border rounded-xl"><option value="Bike">Bike / Petrol</option><option value="Cab">Cab / Auto</option><option value="Train">Train</option></select>
                            <input type="number" placeholder="km" value={travelKm} onChange={(e) => { setTravelKm(e.target.value); setTravelAmount(String(Math.round((Number(e.target.value) || 0) * 8))); }} className="p-2 border rounded-xl" />
                            <input type="number" placeholder="Travel ₹" value={travelAmount} onChange={(e) => setTravelAmount(e.target.value)} className="p-2 border rounded-xl font-bold" />
                          </div>
                          <input type="number" value={foodAmount} onChange={(e) => setFoodAmount(e.target.value)} className="w-full p-2 border rounded-xl font-bold" placeholder="Food ₹ (Limit 500)" />
                          {isFoodOver500 && <div className="text-rose-700 font-bold">Food exceeds ₹500 limit — Sent for HR approval!</div>}
                          <button
                            onClick={() => {
                              const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                              const fAmt = Number(foodAmount) || 0;
                              const tAmt = Number(travelAmount) || 0;
                              const over = fAmt > 500;
                              setClientVisitLogs((p) => (Array.isArray(p) ? p : []).map((x) => (x.id === activeUserVisit.id ? { ...x, checkOutTime: now, expenseSummary: `${travelMode} (${travelKm}km = ₹${tAmt}) + Food ₹${fAmt}`, status: 'Completed' } : x)));
                              setHrRequests((p) => [{ id: Date.now(), companyId: 'COMP-01', expenseCategory: 'Client Meetings & Food', type: over ? 'Client Visit Expense (Food > ₹500 Approval)' : 'Client Visit Expense', empId: currentUser.empId, employee: currentUser.name, detail: `${activeUserVisit.clientCompany} • ${travelMode} ${travelKm}km + Food ₹${fAmt}`, amount: `₹${tAmt + fAmt}`, foodOverLimit: over, status: 'Pending Approval' }, ...(Array.isArray(p) ? p : [])]);
                              setActiveVisitsMap((p) => { const c = { ...(p || {}) }; delete c[currentUser.empId]; return c; });
                              triggerToast('Checked Out & Expense Claim submitted!');
                            }}
                            className="w-full py-3 rounded-xl font-extrabold text-white bg-emerald-600"
                          >
                            Check Out & Submit Expense
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                      <h3 className="text-sm font-bold text-slate-900 mb-3">Field Client Visit Logs ({clientVisitLogs.length})</h3>
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 border-b">
                            <th className="p-2.5">Field Employee</th>
                            <th className="p-2.5">Client Location</th>
                            <th className="p-2.5">Check-In → Out</th>
                            <th className="p-2.5">Expense Summary</th>
                            <th className="p-2.5">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {clientVisitLogs.map((v) => (
                            <tr key={v.id}>
                              <td className="p-2.5 font-bold">{v.employee} ({v.empId})</td>
                              <td className="p-2.5"><b>{v.clientCompany}</b><div className="text-slate-500">{v.locationName}</div></td>
                              <td className="p-2.5">{v.checkInTime} → {v.checkOutTime}</td>
                              <td className="p-2.5">{v.expenseSummary}</td>
                              <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">{v.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
}
