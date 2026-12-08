import React, { useState, useMemo } from 'react';
import { Cake, Heart, Award, Wand2, Send, X } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function EventsTab() {
  const { employees, wishedIds, sendCelebrationWish } = usePortal();
  const [composer, setComposer] = useState(null);

  const events = useMemo(() => {
    const list = [];
    employees.forEach((emp) => {
      if (emp.dob) {
        const isUpcoming = emp.dob.slice(5) === '12-09' || emp.dob.slice(5) === '12-08';
        list.push({
          uid: `${emp.empId}-dob`,
          name: emp.name,
          dept: emp.department,
          type: 'Birthday',
          date: emp.dob,
          timing: isUpcoming ? 'Tomorrow (09 Dec)' : emp.dob,
          urgent: isUpcoming,
        });
      }
      if (emp.marriageAnniversary) {
        const isUpcoming = emp.marriageAnniversary.slice(5) === '12-09' || emp.marriageAnniversary.slice(5) === '12-08';
        list.push({
          uid: `${emp.empId}-marr`,
          name: emp.name,
          dept: emp.department,
          type: 'Marriage Anniversary',
          date: emp.marriageAnniversary,
          timing: isUpcoming ? 'Tomorrow (09 Dec)' : emp.marriageAnniversary,
          urgent: isUpcoming,
        });
      }
      if (emp.joiningDate) {
        const isUpcoming = emp.joiningDate.slice(5) === '12-09' || emp.joiningDate.slice(5) === '12-08';
        list.push({
          uid: `${emp.empId}-work`,
          name: emp.name,
          dept: emp.department,
          type: 'Work Anniversary',
          date: emp.joiningDate,
          timing: isUpcoming ? 'Tomorrow (09 Dec)' : emp.joiningDate,
          urgent: isUpcoming,
        });
      }
    });
    return list.sort((a, b) => Number(b.urgent) - Number(a.urgent));
  }, [employees]);

  const openWishModal = (ev) => {
    const template =
      ev.type === 'Birthday'
        ? `Warmest Birthday wishes, ${ev.name}! Wishing you great health, happiness, and continued success at TIBE Allianz.`
        : ev.type === 'Marriage Anniversary'
        ? `Happy Marriage Anniversary, ${ev.name}! Wishing you and your spouse a lifetime of joy and togetherness from the TIBE Allianz family.`
        : `Congratulations on your Work Anniversary, ${ev.name}! Thank you for your dedication and impact at TIBE Allianz.`;
    setComposer({ ev, message: template });
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
      <div>
        <h2 className="text-base font-extrabold text-slate-900">
          Employee Events & Celebrations (Birthdays, Marriage & Work Anniversaries)
        </h2>
        <p className="text-xs text-slate-500">Automatic celebration reminders with 1-click AI wishes</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b">
              <th className="p-3">Employee</th>
              <th className="p-3">Department</th>
              <th className="p-3">Celebration Type</th>
              <th className="p-3">Schedule</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {events.map((ev) => {
              const wished = wishedIds.includes(ev.uid);
              return (
                <tr key={ev.uid} className={ev.urgent ? 'bg-pink-50/50' : 'hover:bg-slate-50'}>
                  <td className="p-3 font-bold text-slate-900">{ev.name}</td>
                  <td className="p-3 text-slate-600">{ev.dept}</td>
                  <td className="p-3 font-semibold flex items-center gap-1.5">
                    {ev.type === 'Birthday' && <Cake className="w-3.5 h-3.5 text-amber-600" />}
                    {ev.type === 'Marriage Anniversary' && <Heart className="w-3.5 h-3.5 text-pink-600" />}
                    {ev.type === 'Work Anniversary' && <Award className="w-3.5 h-3.5 text-blue-600" />}
                    <span>{ev.type}</span>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded font-bold ${ev.urgent ? 'bg-pink-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                      {ev.timing}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => openWishModal(ev)}
                      className={`px-3 py-1 rounded-lg font-bold inline-flex items-center gap-1 ${
                        wished ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-700 text-white hover:bg-blue-800'
                      }`}
                    >
                      <Wand2 className="w-3 h-3" /> {wished ? 'Wished ✓' : 'AI Wish'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {composer && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendCelebrationWish(composer.ev.uid, composer.ev.name);
              setComposer(null);
            }}
            className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 text-xs shadow-xl"
          >
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold text-sm text-pink-700">AI {composer.ev.type} Wish — {composer.ev.name}</h3>
              <button type="button" onClick={() => setComposer(null)}><X className="w-4 h-4" /></button>
            </div>
            <textarea rows={3} value={composer.message} onChange={(e) => setComposer({ ...composer, message: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setComposer(null)} className="px-3 py-1.5 border rounded-xl">Cancel</button>
              <button type="submit" className="px-4 py-1.5 bg-pink-600 text-white rounded-xl font-bold flex items-center gap-1">
                <Send className="w-3.5 h-3.5" /> Send Wish
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}