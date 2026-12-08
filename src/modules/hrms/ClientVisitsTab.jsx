import React, { useState } from 'react';
import { MapPin, CheckCircle, Receipt, ShieldAlert } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function ClientVisitsTab() {
  const {
    currentUser,
    clientSites,
    clientVisitLogs,
    activeUserVisit,
    checkInClientVisit,
    checkOutClientVisit,
  } = usePortal();

  const [siteId, setSiteId] = useState(clientSites[0]?.id || 'SITE-04');
  const [purpose, setPurpose] = useState('Client Product Demo & Requirement Discussion');
  const [submitClaim, setSubmitClaim] = useState(true);

  const [travelMode, setTravelMode] = useState('Train + Auto');
  const [route, setRoute] = useState('Kopar Khairane → Client Site (Return)');
  const [travelAmount, setTravelAmount] = useState('110');
  const [foodAmount, setFoodAmount] = useState('180');
  const [printingAmount, setPrintingAmount] = useState('0');
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [receiptAttached, setReceiptAttached] = useState(true);

  const isFoodOver500 = Number(foodAmount || 0) > 500;
  const isCashWithoutReceipt = paymentMode === 'Cash' && !receiptAttached;
  const totalClaim =
    (Number(travelAmount) || 0) + (Number(foodAmount) || 0) + (Number(printingAmount) || 0);

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
              ✓ Verified Inside 100m Zone • Room No. 471, Sector 18, Kopar Khairane
            </span>
            <h2 className="text-base font-extrabold text-slate-900 mt-1">
              {activeUserVisit
                ? `Active Visit: ${activeUserVisit.clientCompany}`
                : `Client Visit Check-In & Multi-Mode Travel — ${currentUser.name}`}
            </h2>
          </div>
        </div>

        {!activeUserVisit ? (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold block mb-1">Select Client Site (100m Radius)</label>
                <select
                  value={siteId}
                  onChange={(e) => setSiteId(e.target.value)}
                  className="w-full p-2.5 border rounded-xl bg-slate-50 font-semibold"
                >
                  {clientSites.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.clientCompany} — {s.locationName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold block mb-1">Meeting Purpose</label>
                <input
                  type="text"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full p-2.5 border rounded-xl"
                />
              </div>
            </div>
            <button
              onClick={() => checkInClientVisit(siteId, purpose)}
              className="w-full py-3 rounded-xl font-extrabold text-white bg-blue-700 hover:bg-blue-800 flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4" /> Check In at Client Location
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 font-bold text-amber-900">
              Checked In at {activeUserVisit.clientCompany} since {activeUserVisit.checkInTime}
            </div>

            <label className="font-bold flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={submitClaim}
                onChange={(e) => setSubmitClaim(e.target.checked)}
              />
              <span>Submit Multi-Mode Travel, Food & Printing Claim Now</span>
            </label>

            {submitClaim && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="font-bold block mb-1">Travel Mode</label>
                    <select
                      value={travelMode}
                      onChange={(e) => setTravelMode(e.target.value)}
                      className="w-full p-2 border rounded-lg bg-white font-semibold"
                    >
                      <option value="Train + Auto">Local Train + Auto</option>
                      <option value="Metro + Rapido">Metro + Rapido</option>
                      <option value="Train + Metro">Local Train + Metro</option>
                      <option value="Rapido / Bike">Rapido / Two-Wheeler</option>
                      <option value="Auto / Cab">Auto / Cab</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="font-bold block mb-1">Route (From → To)</label>
                    <input
                      type="text"
                      placeholder="e.g., Kopar Khairane → Thane Wagle Estate (Return)"
                      value={route}
                      onChange={(e) => setRoute(e.target.value)}
                      className="w-full p-2 border rounded-lg bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="font-bold block mb-1">Travel Fare (₹)</label>
                    <input
                      type="number"
                      value={travelAmount}
                      onChange={(e) => setTravelAmount(e.target.value)}
                      className="w-full p-2 border rounded-lg bg-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Food / Tea (₹500 Cap)</label>
                    <input
                      type="number"
                      value={foodAmount}
                      onChange={(e) => setFoodAmount(e.target.value)}
                      className={`w-full p-2 border rounded-lg bg-white font-bold ${
                        isFoodOver500 ? 'border-rose-500 text-rose-700' : ''
                      }`}
                    />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Printing / Docs (₹)</label>
                    <input
                      type="number"
                      value={printingAmount}
                      onChange={(e) => setPrintingAmount(e.target.value)}
                      className="w-full p-2 border rounded-lg bg-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Payment Mode</label>
                    <select
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value)}
                      className="w-full p-2 border rounded-lg bg-white font-bold"
                    >
                      <option value="UPI">UPI / GPay</option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200">
                  <label className="font-bold text-slate-700 flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={receiptAttached}
                      onChange={(e) => setReceiptAttached(e.target.checked)}
                    />
                    <Receipt className="w-3.5 h-3.5 text-blue-700" />
                    <span>Bill / GPay Screenshot Attached</span>
                  </label>

                  <span className="font-extrabold text-blue-900">
                    Total Claim: ₹{totalClaim.toLocaleString('en-IN')}
                  </span>
                </div>

                {isFoodOver500 && (
                  <div className="text-rose-700 font-bold flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> Food exceeds ₹500 cap — routed to HR/Director approval.
                  </div>
                )}
                {isCashWithoutReceipt && (
                  <div className="text-amber-800 font-bold flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> Cash expense without receipt will be flagged for audit.
                  </div>
                )}
              </div>
            )}

            <button
              onClick={() =>
                checkOutClientVisit({
                  travelMode,
                  route,
                  travelAmount,
                  foodAmount,
                  printingAmount,
                  paymentMode,
                  receiptAttached,
                  submitClaim,
                })
              }
              className="w-full py-3 rounded-xl font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4" /> Check Out & Submit Claim
            </button>
          </div>
        )}
      </div>

      {/* Visit History Table */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs overflow-x-auto">
        <h3 className="text-sm font-extrabold text-slate-900 mb-3">
          Client Visit & Multi-Mode Travel Logs ({clientVisitLogs.length})
        </h3>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b">
              <th className="p-3">Employee</th>
              <th className="p-3">Client Site</th>
              <th className="p-3">Check-In → Out</th>
              <th className="p-3">Travel Mode & Expense Breakdown</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {clientVisitLogs.map((v) => (
              <tr key={v.id}>
                <td className="p-3 font-bold">{v.employee}</td>
                <td className="p-3">
                  <b>{v.clientCompany}</b>
                  <div className="text-[11px] text-slate-500">{v.locationName}</div>
                </td>
                <td className="p-3 whitespace-nowrap">{v.checkInTime} → {v.checkOutTime}</td>
                <td className="p-3">{v.expenseSummary}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                    {v.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}