import { motion } from 'framer-motion';
import {
  Wand2,
  Cake,
  Heart,
  Award,
  Send,
} from 'lucide-react';
import { cardSpring } from '../../animations';
import { usePortal } from '../../context/PortalContext';

export default function EventsTab() {
  const {
    setSubTab,
    isEmployeeMode,
    wishedIds,
    setProfileSectionTab,
    celebrationsList,
    urgentCelebrations,
    openAiWishModal,
  } = usePortal();

  return (
    <>
                  <div className="space-y-6">
                    {/* Urgent Celebration Notifications Spotlight */}
                    <div className="bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50 border border-pink-200 p-5 rounded-2xl shadow-xs space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-pink-600 to-rose-600 text-white px-3 py-0.5 rounded-full">
                            Automatic Celebration Alerts • Tomorrow (08 Dec 2026)
                          </span>
                          <h2 className="text-base font-extrabold text-slate-900 mt-1.5">
                            Birthdays, Marriage Anniversaries & Work Anniversaries — Send 1-Click AI Wishes
                          </h2>
                        </div>
                        {isEmployeeMode && (
                          <button
                            onClick={() => {
                              setProfileSectionTab('personal');
                              setSubTab('profile');
                            }}
                            className="px-3.5 py-2 bg-white border border-pink-300 text-pink-800 rounded-xl text-xs font-bold hover:bg-pink-100"
                          >
                            Edit My DOB & Marriage Anniversary →
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
                        {urgentCelebrations.map((ev) => {
                          const wished = wishedIds.includes(ev.uid);
                          return (
                            <motion.div
                              key={ev.uid}
                              {...cardSpring}
                              className="bg-white p-4 rounded-2xl border border-pink-200 shadow-xs flex flex-col justify-between gap-3"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <span
                                    className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 ${
                                      ev.type === 'Birthday'
                                        ? 'bg-amber-100 text-amber-800'
                                        : ev.type === 'Marriage Anniversary'
                                        ? 'bg-pink-100 text-pink-800'
                                        : 'bg-blue-100 text-blue-800'
                                    }`}
                                  >
                                    {ev.type === 'Birthday' && <Cake className="w-3 h-3" />}
                                    {ev.type === 'Marriage Anniversary' && <Heart className="w-3 h-3" />}
                                    {ev.type === 'Work Anniversary' && <Award className="w-3 h-3" />}
                                    {ev.type}
                                  </span>
                                  <div className="text-sm font-extrabold text-slate-900 mt-1.5">{ev.name}</div>
                                  <div className="text-slate-500">{ev.role} • {ev.dept}</div>
                                </div>
                                <span className="text-[10px] font-extrabold bg-pink-600 text-white px-2 py-1 rounded-lg shrink-0">
                                  {ev.timing}
                                </span>
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                                <span className="font-semibold text-slate-600">{ev.yearsLabel || ev.dateStr}</span>
                                <button
                                  onClick={() => openAiWishModal(ev)}
                                  className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 transition ${
                                    wished
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-gradient-to-r from-blue-700 to-indigo-600 text-white hover:opacity-95'
                                  }`}
                                >
                                  <Wand2 className="w-3 h-3" />
                                  <span>{wished ? 'Wished ✓' : 'AI Wish & SMS'}</span>
                                </button>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Full Company Events Calendar Table */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs overflow-x-auto">
                      <h3 className="text-sm font-bold text-slate-900 mb-3">
                        Complete Celebration Calendar ({celebrationsList.length} Milestones Synced)
                      </h3>
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 border-b">
                            <th className="p-2.5">Employee</th>
                            <th className="p-2.5">Department</th>
                            <th className="p-2.5">Celebration Type</th>
                            <th className="p-2.5">Date & Milestone</th>
                            <th className="p-2.5">Notification Window</th>
                            <th className="p-2.5">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {celebrationsList.slice(0, 18).map((ev) => {
                            const wished = wishedIds.includes(ev.uid);
                            return (
                              <tr key={ev.uid} className={ev.isUrgent ? 'bg-pink-50/40' : 'hover:bg-slate-50'}>
                                <td className="p-2.5 font-bold text-slate-900">{ev.name}</td>
                                <td className="p-2.5 text-slate-600">{ev.dept}</td>
                                <td className="p-2.5 font-semibold">{ev.type}</td>
                                <td className="p-2.5">{ev.dateStr} {ev.yearsLabel && `(${ev.yearsLabel})`}</td>
                                <td className="p-2.5">
                                  <span className={`px-2 py-0.5 rounded font-bold ${ev.isUrgent ? 'bg-pink-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                                    {ev.timing}
                                  </span>
                                </td>
                                <td className="p-2.5">
                                  <button
                                    onClick={() => openAiWishModal(ev)}
                                    className={`px-2.5 py-1 rounded-lg font-bold ${
                                      wished ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                                    }`}
                                  >
                                    {wished ? 'Wished ✓' : 'Send Wish'}
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
}
