// Loads the prototype's mock data into Postgres. Run once: npm run db:seed
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { GROUP_COMPANIES, TEST_ACCOUNTS, INITIAL_DATA } from '../../src/data/mockData.js';

const prisma = new PrismaClient();
// Demo only: every seeded account gets this password. Change it before real use.
const DEMO_PASSWORD = process.env.SEED_PASSWORD || 'ChangeMe@123';

async function main() {
  for (const c of GROUP_COMPANIES) {
    const { id, name, shortName, sector, city, address, gstin, headcount } = c;
    await prisma.company.upsert({ where: { id }, update: {}, create: { id, name, shortName, sector, city, address, gstin, headcount } });
  }
  for (const e of INITIAL_DATA.employees || []) {
    await prisma.employee.upsert({
      where: { id: e.id }, update: {},
      create: { id: e.id, companyId: e.companyId || 'COMP-01', name: e.name, dept: e.dept, role: e.role, monthlySalary: Number(e.monthlySalary) || 0, profile: e },
    });
  }
  const hash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const employeeIds = new Set((INITIAL_DATA.employees || []).map((e) => e.id));
  for (const a of TEST_ACCOUNTS) {
    await prisma.user.upsert({
            where: { loginId: a.loginId }, update: { passwordHash: hash },
      create: { loginId: a.loginId, passwordHash: hash, name: a.name, title: a.title, isAdminOrHr: a.isAdminOrHr, suites: a.allowedSuites, employeeId: employeeIds.has(a.empId) ? a.empId : null },
    });
  }
  for (const d of INITIAL_DATA.deals || []) {
    await prisma.deal.create({ data: { companyId: d.companyId, client: d.company, title: d.title, pipeline: d.pipeline, stage: d.stage, value: d.value, owner: d.owner, winProb: d.winProb, data: d } });
  }
  for (const i of INITIAL_DATA.invoices || []) {
    await prisma.invoice.upsert({ where: { id: i.id }, update: {}, create: { id: i.id, companyId: i.companyId, client: i.client, project: i.project, base: i.base, gst: i.gst, total: i.total, status: i.status } });
  }
  console.log('Seed complete. Demo password:', DEMO_PASSWORD);
}
main().finally(() => prisma.$disconnect());
