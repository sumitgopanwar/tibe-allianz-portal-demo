import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Briefcase,
  IndianRupee,
  ArrowRight,
  Clock,
  CheckCircle2,
  CalendarOff,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';

export default function OverallDashboard() {
  const {
    currentUser,
    employees,
    attendanceRecords,
    timesheetEntries,
    hrRequests,
    loansList,
    deals,
    linkedProjectLedger,
    setActiveSuite,
    setSubTab,
  } = usePortal();

  const summary = useMemo(() => {
    const staff = employees.filter((e) => !e.isDirector);
    const onLeaveIds = new Set(
      hrRequests
        .filter((r) => r.category === 'Leave' && r.status === 'Approved')
        .map((r) => r.empId)
    );
    const activeCount = staff.filter(
      (e) => !onLeaveIds.has(e.empId) && Boolean(attendanceRecords?.[e.empId]?.checkInTime)
    ).length;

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

    const pipelineValue = deals.reduce((s, d) => s + Number(d.value || 0), 0);
    const ongoingCount = deals.filter((d) =>
      ['Ongoing Project', 'Delivery', 'Won'].includes(d.stage)
    ).length;
    const totalCollected = linkedProjectLedger.reduce(
      (s, r) => s + Number(r.paymentsReceived || 0),
      0
    );
    const totalNetMargin = linkedProjectLedger.reduce(
      (s, r) => s + Number(r.netProjectMargin || 0),
      0
    );

    return {
      totalStaff: staff.length,
      activeCount,
      onLeaveCount: onLeaveIds.size,
      totalMonthlyPayroll,
      pipelineValue,
      ongoingCount,
      totalCollected,
      totalNetMargin,
    };
  }, [employees, attendanceRecords, hrRequests, loansList, deals, linkedProjectLedger]);

  const liveEmployeeFeed = useMemo(() => {
    const staff = employees.filter((e) => !e.isDirector);
    return staff.map((emp) => {
      const rec = attendanceRecords?.[emp.empId] || {};
      const approvedLeave = hrRequests.find(
        (r) => r.empId === emp.empId && r.category === 'Leave' && r.status === 'Approved'
      );
      const latestTaskLog = timesheetEntries.find((t) => t.empId === emp.empId);

      let statusBadge = 'Present';
      let badgeTone = 'bg-emerald-100 text-emerald-800';
      if (approvedLeave) {
        statusBadge = 'On Leave';
        badgeTone = 'bg-amber-100 text-amber-800';
      } else if (rec.isLate) {
        statusBadge = 'Late Mark';
        badgeTone = 'bg-rose-100 text-rose-800';
      } else if (!rec.checkInTime) {
        statusBadge = 'Pending';
        badgeTone = 'bg-slate-100 text-slate-600';
      }

      return {
        ...emp,
        checkInTime: rec.checkInTime || null,
        statusBadge,
        badgeTone,
        currentProject: latestTaskLog?.project || 'General Sprint',
        currentTask: approvedLeave
          ? 'On Approved Leave'
          : (latestTaskLog?.tasks || 'Active Shift').replace(/^\[(Completed|Pending)\]\s*/i, ''),
      };
    });
  }, [employees, attendanceRecords, hrRequests, timesheetEntries]);

  const openSuite = (suiteId, defaultSubTab) => {
    setActiveSuite(suiteId);
    setSubTab(defaultSubTab);
  };

  return (
    <div className="space-y-6">
      {/* Clean Executive Header */}
      <div className="bg-gradient-to-r from-[#07112b] via-[#0d2152] to-[#132e73] text-white px-6 py-5 rounded-2xl shadow-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-sky-400/20 text-sky-300 px-2.5 py-0.5 rounded-full">
            Executive Overview • 09 Dec 2026
          </span>
          <h1 className="text-xl font-extrabold mt-1.5">Welcome, {currentUser.name}</h1>
        </div>

        <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 px-4 py-2 rounded-xl text-xs">
          <Sparkles className="w-4 h-4 text-sky-300" />
          <span className="font-bold">AI Sync Active: HRMS • CRM • GST</span>
        </div>
      </div>

      {/* 3 Minimalist Suite Launch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            id: 'hrms',
            title: 'HRMS Suite',
            tag: 'Workforce & Payroll',
            metric: `${summary.activeCount} / ${summary.totalStaff} Present`,
            sub: `Net Payroll: ₹${summary.totalMonthlyPayroll.toLocaleString('en-IN')}`,
            gradient: 'from-blue-600 to-indigo-700',
            icon: Users,
            firstTab: 'onboarding',
          },
          {
            id: 'crm',
            title: 'CRM Lifecycle',
            tag: 'Govt & Private Pipeline',
            metric: `₹${(summary.pipelineValue / 100000).toFixed(2)} Lakhs`,
            sub: `${summary.ongoingCount} Active Projects`,
            gradient: 'from-emerald-600 to-teal-700',
            icon: Briefcase,
            firstTab: 'crmDashboard',
          },
          {
            id: 'accounts',
            title: 'Accounts & GST',
            tag: 'Cash Book & Billing',
            metric: `₹${summary.totalCollected.toLocaleString('en-IN')}`,
            sub: `Net Margin: ₹${summary.totalNetMargin.toLocaleString('en-IN')}`,
            gradient: 'from-purple-600 to-indigo-800',
            icon: IndianRupee,
            firstTab: 'invoices',
          },
        ].map((suite) => {
          const Icon = suite.icon;
          return (
            <motion.button
              key={suite.id}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openSuite(suite.id, suite.firstTab)}
              className="bg-white p-5 rounded-2xl border border-slate-200/90 hover:border-blue-400 shadow-2xs hover:shadow-lg transition text-left flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${suite.gradient} text-white flex items-center justify-center shadow-xs`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    {suite.tag}
                  </span>
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">{suite.title}</h2>
                  <div className="text-xl font-extrabold text-slate-900 mt-1">{suite.metric}</div>
                  <div className="text-xs font-semibold text-slate-500 mt-0.5">{suite.sub}</div>
                </div>
              </div>

              <div className="w-full py-2 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center justify-between">
                <span>Open {suite.title}</span>
                <ArrowRight className="w-4 h-4 text-sky-300" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Clean 4-Card KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase text-slate-400">Present Today</div>
            <div className="text-lg font-extrabold text-emerald-700 mt-0.5">{summary.activeCount} Staff</div>
          </div>
          <CheckCircle2 className="w-6 h-6 text-emerald-600/80" />
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase text-slate-400">On Leave</div>
            <div className="text-lg font-extrabold text-amber-700 mt-0.5">{summary.onLeaveCount} Staff</div>
          </div>
          <CalendarOff className="w-6 h-6 text-amber-600/80" />
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase text-slate-400">Active Deals</div>
            <div className="text-lg font-extrabold text-blue-800 mt-0.5">{deals.length} Deals</div>
          </div>
          <TrendingUp className="w-6 h-6 text-blue-700/80" />
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase text-slate-400">Monthly Payroll</div>
            <div className="text-lg font-extrabold text-indigo-800 mt-0.5">
              ₹{summary.totalMonthlyPayroll.toLocaleString('en-IN')}
            </div>
          </div>
          <Wallet className="w-6 h-6 text-indigo-700/80" />
        </div>
      </div>

      {/* Live Team Activity Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900">Live Workforce Status</h3>
          <button
            onClick={() => openSuite('hrms', 'attendance')}
            className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold"
          >
            Attendance & Late Marks →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <th className="p-3">Employee</th>
                <th className="p-3">Status</th>
                <th className="p-3">Check-In</th>
                <th className="p-3">Project</th>
                <th className="p-3">Current Task</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {liveEmployeeFeed.map((row) => (
                <tr key={row.empId} className="hover:bg-slate-50">
                  <td className="p-3">
                    <div className="font-bold text-slate-900">{row.name}</div>
                    <div className="text-[11px] text-slate-400">{row.title}</div>
                  </td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${row.badgeTone}`}>
                      {row.statusBadge}
                    </span>
                  </td>
                  <td className="p-3 font-mono font-bold text-slate-700 whitespace-nowrap">
                    {row.checkInTime ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <Clock className="w-3.5 h-3.5" /> {row.checkInTime}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="p-3 font-bold text-blue-800">{row.currentProject}</td>
                  <td className="p-3 text-slate-600 max-w-md truncate">{row.currentTask}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}