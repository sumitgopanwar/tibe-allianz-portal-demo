import React, { useState } from 'react';
import {
  MapPin,
  LogIn,
  LogOut,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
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

  const isLeadership = Boolean(currentUser?.isAdminOrHr || currentUser?.canManageProfiles);
  const [siteId, setSiteId] = useState(clientSites[0]?.id || 'SITE-04');
  const [purpose, setPurpose] = useState('Client Demo & Document Sign-Off');

  // Check-Out Travel & Food Expense Form
  const [travelMode, setTravelMode] = useState('Train + Auto');
  const [route, setRoute] = useState('Kopar Khairane → Client Site');
  const [travelAmount, setTravelAmount] = useState('140');
  const [foodAmount, setFoodAmount] = useState('220');
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [receiptAttached, setReceiptAttached] = useState(true);

  const visibleLogs = isLeadership
    ? clientVisitLogs
    : clientVisitLogs.filter((v) => v.empId === currentUser.empId);

  const handleCheckOutSubmit = (e) => {
    e.preventDefault();
    checkOutClientVisit({
      travelMode,
      route,
      travelAmount,
      foodAmount,
      paymentMode,
      receiptAttached,
      submitClaim: true,
    });
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Clean Header */}
      <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <MapPin className="w-5 h-5 text-blue-700" />
          <h2 className="text-base font-extrabold text-slate-900">
            Client Visits (100m Geo-Fence)
          </h2>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-[11px]">
          GPS Radius Active: 100m
        </span>
      </div>

      {/* Active Visit Check-In or Check-Out Card */}
      {!activeUserVisit ? (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900">Start Client Site Visit</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="font-bold block mb-1">Client Site</label>
              <select
                value={siteId}
                onChange={(e) => setSiteId(e.target.value)}
                className="w-full p-2.5 border rounded-xl bg-slate-50 font-semibold"
              >
                {clientSites.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.clientCompany}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">Visit Purpose</label>
              <input
                type="text"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full p-2.5 border rounded-xl bg-slate-50"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => checkInClientVisit(siteId, purpose)}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-extrabold flex items-center justify-center gap-1.5"
              >
                <LogIn className="w-4 h-4" /> Check In (100m Verified)
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleCheckOutSubmit}
          className="bg-white p-6 rounded-2xl border-2 border-emerald-300 shadow-sm space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px]">
                ON-SITE SINCE {activeUserVisit.checkInTime}
              </span>
              <h3 className="text-sm font-extrabold text-slate-900 mt-1">
                {activeUserVisit.clientCompany}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="font-bold block mb-1">Travel Mode</label>
              <select
                value={travelMode}
                onChange={(e) => setTravelMode(e.target.value)}
                className="w-full p-2 border rounded-xl bg-slate-50 font-semibold"
              >
                <option value="Train + Auto">Train + Auto</option>
                <option value="Metro + Rapido">Metro + Rapido</option>
                <option value="Cab / Ola / Uber">Cab / Ola / Uber</option>
                <option value="Two-Wheeler">Personal Two-Wheeler</option>
              </select>
            </div>
            <div>
              <label className="font-bold block mb-1">Route</label>
              <input
                type="text"
                value={route}
                onChange={(e) => setRoute(e.target.value)}
                className="w-full p-2 border rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Travel Fare (₹)</label>
              <input
                type="number"
                value={travelAmount}
                onChange={(e) => setTravelAmount(e.target.value)}
                className="w-full p-2 border rounded-xl font-bold"
              />
            </div>
            <div>
              <label className="font-bold block mb-1">Food (₹500 Cap)</label>
              <input
                type="number"
                value={foodAmount}
                onChange={(e) => setFoodAmount(e.target.value)}
                className="w-full p-2 border rounded-xl font-bold"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t">
            <div className="flex items-center gap-4">
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
                className="p-2 border rounded-xl bg-slate-50 font-bold"
              >
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
              </select>
              <label className="font-bold flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={receiptAttached}
                  onChange={(e) => setReceiptAttached(e.target.checked)}
                />
                Receipt Attached
              </label>
              {Number(foodAmount) > 500 && (
                <span className="text-amber-700 font-bold flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Exceeds ₹500 Food Cap
                </span>
              )}
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-extrabold flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" /> Check Out & Submit Claim
            </button>
          </div>
        </form>
      )}

      {/* Visit History Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs overflow-x-auto">
        <h3 className="text-sm font-extrabold text-slate-900 mb-3">
          Client Visit Logs ({visibleLogs.length})
        </h3>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
              {isLeadership && <th className="p-3">Employee</th>}
              <th className="p-3">Client Site</th>
              <th className="p-3">Window</th>
              <th className="p-3">Travel & Expense</th>
              <th className="p-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleLogs.map((v) => (
              <tr key={v.id} className="hover:bg-slate-50">
                {isLeadership && <td className="p-3 font-bold text-slate-900">{v.employee}</td>}
                <td className="p-3">
                  <div className="font-bold text-slate-900">{v.clientCompany}</div>
                  <div className="text-[11px] text-slate-400">{v.purpose}</div>
                </td>
                <td className="p-3 font-mono font-semibold whitespace-nowrap">
                  {v.checkInTime} – {v.checkOutTime}
                </td>
                <td className="p-3 text-slate-700">{v.expenseSummary}</td>
                <td className="p-3 text-right">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {v.status}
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