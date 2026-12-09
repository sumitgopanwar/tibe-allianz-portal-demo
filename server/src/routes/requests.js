import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db.js';
import { requireAdminOrHr } from '../middleware/auth.js';
const r = Router();

const FOOD_CAP = 500;
const schema = z.object({
  companyId: z.string().default('COMP-01'), category: z.string(), type: z.string(), detail: z.string().default(''),
  amount: z.string(), foodAmount: z.number().nonnegative().optional(),
});

r.get('/', async (req, res) => {
  const where = req.user.isAdminOrHr ? {} : { empId: req.user.employeeId || '__none__' };
  res.json(await prisma.hrRequest.findMany({ where, orderBy: { id: 'desc' } }));
});

r.post('/', async (req, res) => {
  const p = schema.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: 'Invalid request' });
  const { foodAmount, ...rest } = p.data;
  res.status(201).json(await prisma.hrRequest.create({ data: {
    ...rest, empId: req.user.employeeId || req.user.loginId, employee: req.user.name,
    foodOverLimit: (foodAmount || 0) > FOOD_CAP,   // food cap enforced server-side
  } }));
});

r.patch('/:id/status', requireAdminOrHr, async (req, res) => {
  const s = z.enum(['Approved', 'Rejected', 'Pending Approval']).safeParse(req.body.status);
  if (!s.success) return res.status(400).json({ error: 'Invalid status' });
  res.json(await prisma.hrRequest.update({ where: { id: Number(req.params.id) }, data: { status: s.data } }));
});

export default r;
