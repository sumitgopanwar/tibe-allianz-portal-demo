export function calculateDynamicPayslip(emp, flagsOverride = null, monthOverride = 'December 2026', paidDaysOverride = null) {
  const gross = Number(emp?.monthlySalary || 25000);
  const basic = Math.round(gross * 0.5);
  const hra = Math.round(gross * 0.25);
  const specialAllowance = gross - basic - hra;

  const flags = flagsOverride || emp?.statutoryFlags || { epf: false, esi: false, pt: false, tds: false };
  const epf = flags.epf ? Math.min(3000, Math.round(basic * 0.12)) : 0;
  const esi = flags.esi ? Math.round(gross * 0.0075) : 0;
  const pt = flags.pt ? 200 : 0;
  const tds = flags.tds ? Math.round(gross * 0.05) : 0;
  const loanEmi = Number(emp?.activeLoanEmi || 0);

  const totalDeductions = epf + esi + pt + tds + loanEmi;
  const netPay = Math.max(0, gross - totalDeductions);

  return {
    empId: emp?.id || 'EMP-101',
    name: emp?.name || 'Employee',
    role: emp?.role || 'Staff',
    dept: emp?.dept || 'Department',
    pan: emp?.pan || 'ABCPS1234K',
    uan: emp?.uan || 'N/A',
    bankAccount: emp?.bankAccount || 'HDFC •••• 4821',
    payMonth: monthOverride || 'December 2026',
    paidDays: paidDaysOverride !== null ? Number(paidDaysOverride) : emp?.monthlyAttendance?.presentDays || 26,
    flags,
    earnings: { basic, hra, specialAllowance, gross },
    deductions: { epf, esi, pt, tds, loanEmi, totalDeductions },
    netPay,
  };
}
