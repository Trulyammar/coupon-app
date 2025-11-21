import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAnalyticsSummary = async (req: Request, res: Response) => {
    try {
        const totalClicks = await prisma.clickLog.count();
        const totalStores = await prisma.store.count();
        const totalCoupons = await prisma.coupon.count();
        const totalUsers = await prisma.user.count();

        // Group clicks by device type
        // @ts-ignore: Prisma client types might not be generated yet for deviceType
        const clicksByDevice = await prisma.clickLog.groupBy({
            by: ['deviceType'],
            _count: {
                // @ts-ignore
                deviceType: true
            }
        });

        // Get recent clicks with details
        const recentClicks = await prisma.clickLog.findMany({
            take: 10,
            orderBy: { createdAt: 'desc' },
            include: {
                store: { select: { name: true } },
                coupon: { select: { title: true } }
            }
        });

        // Top performing stores
        const topStores = await prisma.clickLog.groupBy({
            by: ['storeId'],
            _count: { storeId: true },
            orderBy: { _count: { storeId: 'desc' } },
            take: 5
        });

        // Fetch store names for top stores
        const topStoresWithNames = await Promise.all(topStores.map(async (item) => {
            const store = await prisma.store.findUnique({ where: { id: item.storeId || 0 } });
            return { name: store?.name || 'Unknown', clicks: item._count.storeId };
        }));

        res.json({
            summary: { totalClicks, totalStores, totalCoupons, totalUsers },
            // @ts-ignore
            clicksByDevice: clicksByDevice.map(c => ({ name: c.deviceType || 'Unknown', value: c._count.deviceType })),
            recentClicks,
            topStores: topStoresWithNames
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
};
