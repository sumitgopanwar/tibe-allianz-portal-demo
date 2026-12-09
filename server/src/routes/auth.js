import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../db.js';
import { signToken, requireAuth } from '../middleware/auth.js';

const r = Router();
const loginSchema = z.object({ loginId: z.string().min(1), password: z.string().min(1) });

r.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Login ID and password are required' });
  const user = await prisma.user.findUnique({ where: { loginId: parsed.data.loginId } });
  const ok = user && (await bcrypt.compare(parsed.data.password, user.passwordHash));
  if (!ok) return res.status(401).json({ error: 'Invalid login ID or password' });
  const { passwordHash, ...safe } = user;
  res.json({ token: signToken(user), user: safe });
});

r.get('/me', requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.sub } });
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { passwordHash, ...safe } = user;
  res.json({ user: safe });
});

export default r;
