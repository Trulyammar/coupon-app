import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import authRoutes from './routes/auth';
import couponRoutes from './routes/coupons';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Coupon API is running');
});

import trackingRoutes from './routes/tracking';
import storeRoutes from './routes/stores';
import analyticsRoutes from './routes/analytics';
import seedRoutes from './routes/seed';
import adminRoutes from './routes/admin';
import pagesRoutes from './routes/pages';
import settingsRoutes from './routes/settings';

app.use('/api/auth', authRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/tracking', trackingRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/seed', seedRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/pages', pagesRoutes);
app.use('/api/settings', settingsRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
