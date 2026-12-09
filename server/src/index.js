import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/auth.js';
import employeeRoutes from './routes/employees.js';
import dealRoutes from './routes/deals.js';
import invoiceRoutes from './routes/invoices.js';
import requestRoutes from './routes/requests.js';
import { requireAuth } from './middleware/auth.js';

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not set (see .env.example)');

const app = express();
app.use(helmet());
app.use(cors({ origin: (process.env.CORS_ORIGIN || '').split(',').filter(Boolean) }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/employees', requireAuth, employeeRoutes);
app.use('/api/deals', requireAuth, dealRoutes);
app.use('/api/invoices', requireAuth, invoiceRoutes);
app.use('/api/requests', requireAuth, requestRoutes);

app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ error: 'Something went wrong' }); });

app.listen(process.env.PORT || 4000, () => console.log(`API running on :${process.env.PORT || 4000}`));
