import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db.js';
import { requireSuite } from '../middleware/auth.js';
const r = Router();
r.use(requireSuite('accounts'));

const schema = z.object({ companyId: z.string().default('COMP-01'), client: z.string().min(1), project: z.string().min(1), base: z.number().int().positive() });

r.get('/', async (req, res) => res.json(await prisma.invoice.findMany({ orderBy: { id: 'desc' } })));

r.post('/', async (req, res) => {
  const p = schema.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: 'Invalid invoice data' });
  // GST is computed on the server so the client can never tamper with totals.
  const gst = Math.round(p.data.base * 0.18);
  const count = await prisma.invoice.count();
  const id = `INV-${new Date().getFullYear()}-${String(101 + count).padStart(3, '0')}`;
  res.status(201).json(await prisma.invoice.create({ data: { ...p.data, id, gst, total: p.data.base + gst, status: 'Sent' } }));
});

export default r;
