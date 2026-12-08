import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  UserCheck,
  CalendarOff,
  Wallet,
  Calendar as CalendarIcon,
  ChevronRight,
  Clock,
  MapPin,
  Cake,
  TrendingUp,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export default function InsightsDashboardTab() {
  const {
    employees,
    hrRequests,
    loansList,
    clientVisitLogs,
    setSubTab,
  } = usePortal();

  const [selectedDay, setSelectedDay] = useState(8); // Default: Tue, 08 Dec 2026

  // 1. Live KPI Calculations
  const metrics = useMemo(() => {
    const totalEmployees = employees.length;
    const onLeaveCount = hrRequests.filter(
      (r) => r.category === 'Leave' && r.status === 'Approved'
    ).length || 1;
    const onClientVisitCount = clientVisitLogs.filter(
      (v) => v.status === 'Checked In (On-Site)'
    ).length || 1;
    const pendingCheckInCount = 1;
    const presentCount = Math.max(
      1,
      totalEmployees - onLeaveCount - onClientVisitCount - pendingCheckInCount
    );

    const totalMonthlyPayroll = employees.reduce((sum, emp) => {
      const gross = Number(emp.monthlySalary || 25000);
      const f = emp.statutoryFlags || {};
      const basic = Math.round(gross * 0.5);
      const epf = f.epf ? Math.min(3000, Math.round(basic * 0.12)) : 0;
      const esi = f.esi ? Math.round(gross * 0.0075) : 0;
      const pt = f.pt ? 200 : 0;
      const tds = f.tds ? Math.round(gross * 0.05) : 0;
      const emi = loansList
        .filter((l) => l.empId === emp.empId && l.status === 'Active')
        .reduce((s, l) => s + Number(l.monthlyEmi || 0), 0);
      return sum + Math.max(0, gross - epf - esi - pt - tds - emi);
    }, 0);

    return {
      totalEmployees,
      presentCount,
      onClientVisitCount,
      onLeaveCount,
      pendingCheckInCount,
      attendancePct: Math.round(((presentCount + onClientVisitCount) / totalEmployees) * 100),
      totalMonthlyPayroll,
    };
  }, [employees, hrRequests, loansList, clientVisitLogs]);

  // 2. SVG Donut / Pie Chart Geometry
  const pieSegments = useMemo(() => {
    const total = Math.max(1, metrics.totalEmployees);
    const items = [
      { label: 'Present (WFO / WFH)', count: metrics.presentCount, color: '#10b981', badge: 'bg-emerald-500' },
      { label: 'On Client Visit (Geo)', count: metrics.onClientVisitCount, color: '#3b82f6', badge: 'bg-blue-500' },
      { label: 'On Approved Leave', count: metrics.onLeaveCount, color: '#f59e0b', badge: 'bg-amber-500' },
      { label: 'Pending Check-In', count: metrics.pendingCheckInCount, color: '#f43f5e', badge: 'bg-rose-500' },
    ];
    let cumulative = 0;
    const radius = 54;
    const circumference = 2 * Math.PI * radius;

    return items.map((item) => {
      const pct = item.count / total;
      const dashArray = `${pct * circumference} ${circumference}`;
      const dashOffset = -cumulative * circumference;
      cumulative += pct;
      return { ...item, pct: Math.round(pct * 100), dashArray, dashOffset, radius };
    });
  }, [metrics]);

  // 3. December 2026 Calendar Matrix (Dec 1, 2026 is a Tuesday -> 2 leading empty slots)
  const decemberDays = useMemo(() => {
    const eventsByDay = {
      5: { type: 'half', label: 'Half-Day Saturday (09:30 AM – 01:30 PM)' },
      6: { type: 'off', label: 'Sunday Weekly Off' },
      8: { type: 'today', label: 'Today: 94% Present • Active Client Visits in Navi Mumbai & Thane' },
      9: { type: 'celebration', label: 'Celebrations: Urmil Ruia & Rohan Kulkarni Birthdays + Gaurav Sir Work/Marriage Anniv.' },
      11: { type: 'leave', label: 'Scheduled Leave: Divya Devre (Casual Leave)' },
      12: { type: 'half', label: 'Half-Day Saturday (09:30 AM – 01:30 PM)' },
      13: { type: 'off', label: 'Sunday Weekly Off' },
      15: { type: 'payroll', label: 'Statutory Compliance Due: EPF, ESIC & PT Challans' },
      19: { type: 'half', label: 'Half-Day Saturday (09:30 AM – 01:30 PM)' },
      20: { type: 'off', label: 'Sunday Weekly Off' },
      25: { type: 'holiday', label: 'Company Holiday: Christmas Day' },
      26: { type: 'half', label: 'Half-Day Saturday (09:30 AM – 01:30 PM)' },
      27: { type: 'off', label: 'Sunday Weekly Off' },
      30: { type: 'payroll', label: 'Monthly Payroll Disbursement & Payslip Release' },
    };

    const cells = [null, null]; // Mon, Tue start
    for (let d = 1; d <= 31; d++) {
      cells.push({
        day: d,
        event: eventsByDay[d] || { type: 'work', label: 'Regular Working Day (09:30 AM – 06:30 PM)' },
      });
    }
    return cells;
  }, []);

  const selectedDayInfo =
    decemberDays.find((c) => c && c.day === selectedDay)?.event || {
      type: 'work',
      label: 'Regular Working Day (09:30 AM – 06:30 PM)',
    };

  return (
    <div className="space-y-6">
      {/* Row 1: 4 Executive Insight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Active Employees',
            value: `${metrics.totalEmployees} Staff`,
            sub: 'IT, Sales, Field Ops & Mgmt',
            icon: Users,
            gradient: 'from-blue-600 to-indigo-700',
            onClick: () => setSubTab('onboarding'),
          },
          {
            label: 'Present & On-Site Today',
            value: `${metrics.presentCount + metrics.onClientVisitCount} / ${metrics.totalEmployees} (${metrics.attendancePct}%)`,
            sub: `${metrics.presentCount} Office/WFH • ${metrics.onClientVisitCount} Client Visit`,
            icon: UserCheck,
            gradient: 'from-emerald-600 to-teal-700',
            onClick: () => setSubTab('attendance'),
          },
          {
            label: 'Employees on Leave',
            value: `${metrics.onLeaveCount} On Leave`,
            sub: 'Approved leave ledger synced',
            icon: CalendarOff,
            gradient: 'from-amber-500 to-orange-600',
            onClick: () => setSubTab('ess'),
          },
          {
            label: 'Monthly Net Payroll',
            value: `₹${metrics.totalMonthlyPayroll.toLocaleString('en-IN')}`,
            sub: 'After EPF/ESI/PT/TDS & Loan EMIs',
            icon: Wallet,
            gradient: 'from-purple-600 to-indigo-700',
            onClick: () => setSubTab('payroll'),
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.label}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={card.onClick}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-blue-300 transition text-left flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  {card.label}
                </div>
                <div className="text-lg font-extrabold text-slate-900 mt-1">{card.value}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{card.sub}</div>
              </div>
              <div
                className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${card.gradient} text-white flex items-center justify-center shadow-md shrink-0`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Row 2: Attendance Overview Pie Chart + Interactive HR Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 6 Cols: Attendance Overview Donut / Pie Chart */}
        <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                Attendance Overview (Live Breakdown)
              </h3>
              <p className="text-xs text-slate-500">Real-time shift distribution across departments</p>
            </div>
            <button
              onClick={() => setSubTab('attendance')}
              className="text-xs font-bold text-blue-700 hover:underline flex items-center"
            >
              Daily Logs <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
            {/* SVG Pie / Donut Chart */}
            <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
                <circle
                  cx="70"
                  cy="70"
                  r="54"
                  fill="transparent"
                  stroke="#f1f5f9"
                  strokeWidth="18"
                />
                {pieSegments.map((seg) => (
                  <circle
                    key={seg.label}
                    cx="70"
                    cy="70"
                    r={seg.radius}
                    fill="transparent"
                    stroke={seg.color}
                    strokeWidth="18"
                    strokeDasharray={seg.dashArray}
                    strokeDashoffset={seg.dashOffset}
                    strokeLinecap="butt"
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-extrabold text-slate-900">{metrics.attendancePct}%</span>
                <span className="text-[10px] font-bold uppercase text-slate-400">Active Today</span>
              </div>
            </div>

            {/* Legend */}
            <div className="w-full space-y-2.5 text-xs">
              {pieSegments.map((seg) => (
                <div
                  key={seg.label}
                  className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100"
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${seg.badge}`} />
                    <span className="font-semibold text-slate-700">{seg.label}</span>
                  </div>
                  <div className="font-extrabold text-slate-900">
                    {seg.count} <span className="text-slate-400 font-normal">({seg.pct}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Department Headcount Bar */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-4 gap-2 text-center text-[11px]">
            {[
              { dept: 'IT Tech', count: employees.filter((e) => e.department === 'IT Department').length },
              { dept: 'Field Ops', count: employees.filter((e) => e.department === 'Field Operations').length },
              { dept: 'Sales', count: employees.filter((e) => e.department === 'Sales Department').length },
              { dept: 'Admin/HR/Fin', count: employees.filter((e) => ['Management', 'HR Department', 'Accounts Department'].includes(e.department)).length },
            ].map((d) => (
              <div key={d.dept} className="p-2 rounded-xl bg-blue-50/60 border border-blue-100">
                <div className="font-extrabold text-blue-900">{d.count}</div>
                <div className="text-slate-500 truncate">{d.dept}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 6 Cols: Interactive December 2026 HR Calendar */}
        <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                <CalendarIcon className="w-4 h-4 text-blue-700" />
                December 2026 — HR Calendar & Milestones
              </h3>
              <p className="text-xs text-slate-500">Click any date to view leaves, celebrations & payroll dates</p>
            </div>
            <button
              onClick={() => setSubTab('events')}
              className="text-xs font-bold text-pink-700 hover:underline flex items-center gap-1"
            >
              <Cake className="w-3.5 h-3.5" /> Events
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((dayName) => (
              <div key={dayName} className="font-bold text-slate-400 py-1">
                {dayName}
              </div>
            ))}

            {decemberDays.map((cell, idx) => {
              if (!cell) return <div key={`empty-${idx}`} />;
              const isSelected = cell.day === selectedDay;
              const t = cell.event.type;
              const pillStyle =
                t === 'today'
                  ? 'bg-blue-700 text-white font-extrabold ring-2 ring-blue-300'
                  : t === 'celebration'
                  ? 'bg-pink-100 text-pink-800 font-bold border border-pink-300'
                  : t === 'leave'
                  ? 'bg-amber-100 text-amber-800 font-bold border border-amber-300'
                  : t === 'payroll'
                  ? 'bg-purple-100 text-purple-800 font-bold border border-purple-300'
                  : t === 'holiday'
                  ? 'bg-emerald-100 text-emerald-800 font-bold'
                  : t === 'off'
                  ? 'bg-slate-100 text-slate-400'
                  : t === 'half'
                  ? 'bg-sky-50 text-sky-800 font-semibold'
                  : 'bg-white hover:bg-slate-100 text-slate-700';

              return (
                <button
                  key={cell.day}
                  onClick={() => setSelectedDay(cell.day)}
                  className={`h-8 rounded-lg flex items-center justify-center transition ${pillStyle} ${
                    isSelected && t !== 'today' ? 'ring-2 ring-blue-600' : ''
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          {/* Selected Day Detail Banner */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between gap-2">
            <div>
              <span className="font-extrabold text-blue-800">0{selectedDay} Dec 2026: </span>
              <span className="text-slate-700 font-medium">{selectedDayInfo.label}</span>
            </div>
            <div className="flex gap-1.5 shrink-0 text-[10px] font-bold">
              <span className="px-2 py-0.5 rounded bg-pink-100 text-pink-800">Event</span>
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800">Leave</span>
              <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800">Payroll</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Active Employee Records Cards */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">
              Active Employee Records ({employees.length} Active Staff)
            </h3>
            <p className="text-xs text-slate-500">Live shift status, assigned squad & monthly compensation overview</p>
          </div>
          <button
            onClick={() => setSubTab('onboarding')}
            className="px-3.5 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-xl text-xs font-bold hover:bg-blue-100"
          >
            Open 360° Directory & ID Cards →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
          {employees.map((emp, i) => {
            const isOnVisit = emp.empId === 'EMP-104';
            const statusText = isOnVisit ? 'On Client Visit (Geo)' : 'Active • Checked In';
            const statusStyle = isOnVisit
              ? 'bg-blue-100 text-blue-800'
              : 'bg-emerald-100 text-emerald-800';

            return (
              <motion.div
                key={emp.empId}
                whileHover={{ y: -2 }}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-300 transition space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-700 to-indigo-700 text-white font-extrabold flex items-center justify-center text-xs shrink-0">
                      {emp.initials}
                    </div>
                    <div>
                      <div className="font-extrabold text-slate-900">{emp.name}</div>
                      <div className="text-[11px] text-slate-500">{emp.title}</div>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${statusStyle}`}>
                    {statusText}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/70 text-[11px]">
                  <div>
                    <span className="text-slate-400 block">Department</span>
                    <span className="font-bold text-slate-700">{emp.department}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Monthly CTC</span>
                    <span className="font-extrabold text-slate-900">
                      ₹{Number(emp.monthlySalary).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    {isOnVisit ? (
                      <>
                        <MapPin className="w-3 h-3 text-blue-600" /> Sec 18 Kopar Khairane
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3 text-emerald-600" /> In: 09:{25 + (i % 9)} AM
                      </>
                    )}
                  </span>
                  <button
                    onClick={() => setSubTab('onboarding')}
                    className="font-bold text-blue-700 hover:underline"
                  >
                    360° Card →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}