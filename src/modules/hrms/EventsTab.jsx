import React from 'react';
import {
  Cake,
  Sparkles,
  Check,
  MessageCircle,
  Heart,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { openWhatsAppMessage } from '../../utils/shareLinks';

export default function EventsTab() {
  const { employees, wishedIds, sendCelebrationWish } = usePortal();

  const celebrations = employees.map((emp, idx) => {
    const isToday = emp.dob?.endsWith('-12-09') || emp.marriageAnniversary?.endsWith('-12-09');
    const occasion = emp.marriageAnniversary?.endsWith('-12-09')
      ? 'Wedding Anniversary'
      : isToday
      ? 'Birthday Celebration'
      : idx % 2 === 0
      ? 'Work Milestone'
      : 'Upcoming Birthday';

    return {
      uid: `${emp.empId}-${occasion}`,
      emp,
      occasion,
      dateLabel: isToday ? 'Today' : emp.dob || 'Upcoming',
      isToday,
    };
  });

  return (
    <div className="space-y-6 text-xs">
      {/* Clean Header */}
      <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Cake className="w-5 h-5 text-pink-600" />
          <h2 className="text-base font-extrabold text-slate-900">
            Team Events & AI Wishes
          </h2>
        </div>
        <span className="px-3 py-1 rounded-full bg-pink-50 text-pink-700 font-bold text-[11px]">
          Culture & Milestones
        </span>
      </div>

      {/* Event Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {celebrations.map((ev) => {
          const isWished = wishedIds.includes(ev.uid);
          return (
            <div
              key={ev.uid}
              className={`bg-white p-5 rounded-2xl border shadow-2xs flex flex-col justify-between gap-4 ${
                ev.isToday ? 'border-pink-300 bg-pink-50/20' : 'border-slate-200/80'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-indigo-600 text-white font-extrabold flex items-center justify-center text-xs">
                    {ev.emp.initials}
                  </div>
                  <div>
                    <div className="font-extrabold text-sm text-slate-900">{ev.emp.name}</div>
                    <div className="text-[11px] text-slate-500">{ev.emp.title}</div>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full font-extrabold text-[10px] ${
                    ev.isToday
                      ? 'bg-pink-100 text-pink-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {ev.dateLabel}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2 font-bold text-slate-800">
                <Heart className="w-4 h-4 text-pink-500 shrink-0" />
                <span>{ev.occasion}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => sendCelebrationWish(ev.uid, ev.emp.name)}
                  disabled={isWished}
                  className={`flex-1 py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition ${
                    isWished
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  {isWished ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Wished
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" /> AI Wish
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    openWhatsAppMessage(
                      ev.emp.phone,
                      `Warmest wishes on your ${ev.occasion}, ${ev.emp.name}! — From everyone at TIBE Allianz Pvt Ltd`
                    );
                    sendCelebrationWish(ev.uid, ev.emp.name);
                  }}
                  className="py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold flex items-center gap-1"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}