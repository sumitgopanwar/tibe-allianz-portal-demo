import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db.js';
import { requireSuite } from '../middleware/auth.js';
const r = Router();
r.use(requireSuite('crm'));

const STAGES = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won'];
const createSchema = z.object({
  companyId: z.string().default('COMP-01'), client: z.string().min(1), title: z.string().min(1),
  pipeline: z.string().default('IT Services'), value: z.number().int().nonnegative(),
});

r.get('/', async (req, res) => res.json(await prisma.deal.findMany({ orderBy: { id: 'desc' } })));

r.post('/', async (req, res) => {
  const p = createSchema.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: 'Invalid deal data' });
  res.status(201).json(await prisma.deal.create({ data: { ...p.data, stage: 'New', owner: req.user.name, winProb: '70%' } }));
});

r.patch('/:id/stage', async (req, res) => {
  const stage = z.enum(STAGES).safeParse(req.body.stage);
  if (!stage.success) return res.status(400).json({ error: 'Invalid stage' });
  res.json(await prisma.deal.update({ where: { id: Number(req.params.id) }, data: { stage: stage.data } }));
});

export default r;
