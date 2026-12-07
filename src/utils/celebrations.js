import { GROUP_COMPANIES } from '../data/mockData';

export function computeCelebrations(empList) {
  const list = Array.isArray(empList) ? empList : [];
  const events = [];
  const fmt = (iso) => {
    if (!iso || typeof iso !== 'string') return '';
    const p = iso.split('-');
    if (p.length !== 3) return iso;
    const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${p[2]} ${m[parseInt(p[1], 10) - 1] || p[1]}`;
  };
  const getTiming = (iso) => {
    const mmdd = iso.slice(5);
    if (mmdd === '12-07') return { label: 'Today (07 Dec)', priority: 1, isUrgent: true };
    if (mmdd === '12-08') return { label: 'Tomorrow (08 Dec)', priority: 2, isUrgent: true };
    return { label: `Upcoming (${fmt(iso)})`, priority: 3, isUrgent: false };
  };

  list.forEach((emp) => {
    const compName = GROUP_COMPANIES.find((c) => c.id === emp.companyId)?.shortName || 'TIBE Allianz';
    if (emp.dob) {
      const t = getTiming(emp.dob);
      events.push({ uid: `${emp.id}-dob`, empId: emp.id, name: emp.name, role: emp.role, dept: emp.dept, phone: emp.phone, companyName: compName, type: 'Birthday', dateStr: fmt(emp.dob), timing: t.label, priority: t.priority, isUrgent: t.isUrgent, yearsLabel: '' });
    }
    if (emp.marriageAnniversary) {
      const t = getTiming(emp.marriageAnniversary);
      const yr = 2026 - parseInt(emp.marriageAnniversary.slice(0, 4), 10);
      events.push({ uid: `${emp.id}-marr`, empId: emp.id, name: emp.name, role: emp.role, dept: emp.dept, phone: emp.phone, companyName: compName, type: 'Marriage Anniversary', dateStr: fmt(emp.marriageAnniversary), timing: t.label, priority: t.priority, isUrgent: t.isUrgent, yearsLabel: yr > 0 ? `${yr} Yr(s)` : '' });
    }
    if (emp.joiningDate) {
      const t = getTiming(emp.joiningDate);
      const yr = 2026 - parseInt(emp.joiningDate.slice(0, 4), 10);
      const suffix = yr === 1 ? '1st' : yr === 2 ? '2nd' : yr === 3 ? '3rd' : `${yr}th`;
      events.push({ uid: `${emp.id}-work`, empId: emp.id, name: emp.name, role: emp.role, dept: emp.dept, phone: emp.phone, companyName: compName, type: 'Work Anniversary', dateStr: fmt(emp.joiningDate), timing: t.label, priority: t.priority, isUrgent: t.isUrgent, yearsLabel: yr > 0 ? `${suffix} Work Anniv.` : '2026 Joiner' });
    }
  });
  return events.sort((a, b) => a.priority - b.priority);
}
