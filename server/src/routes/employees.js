import { Router } from 'express';
import { prisma } from '../db.js';
const r = Router();

// Admin/HR see everyone; other staff only see their own record.
r.get('/', async (req, res) => {
  const where = req.user.isAdminOrHr ? {} : { id: req.user.employeeId || '__none__' };
  res.json(await prisma.employee.findMany({ where, orderBy: { id: 'asc' } }));
});

export default r;
