import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const exportData = async (req: Request, res: Response) => {
    try {
        const stores = await prisma.store.findMany({
            include: { coupons: true }
        });

        const exportData = {
            version: 1,
            timestamp: new Date().toISOString(),
            stores
        };

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', 'attachment; filename=coupon-app-backup.json');
        res.json(exportData);
    } catch (error) {
        console.error('Export error:', error);
        res.status(500).json({ error: 'Failed to export data' });
    }
};

export const importData = async (req: Request, res: Response) => {
    const { stores } = req.body;

    if (!stores || !Array.isArray(stores)) {
        return res.status(400).json({ error: 'Invalid import format. Expected "stores" array.' });
    }

    try {
        // Use a transaction to ensure data integrity
        await prisma.$transaction(async (tx) => {
            for (const store of stores) {
                // 1. Upsert Store
                const createdStore = await tx.store.upsert({
                    where: { slug: store.slug },
                    update: {
                        name: store.name,
                        logoUrl: store.logoUrl,
                        description: store.description,
                        websiteUrl: store.websiteUrl,
                        affiliateUrl: store.affiliateUrl,
                        isFeatured: store.isFeatured
                    },
                    create: {
                        name: store.name,
                        slug: store.slug,
                        logoUrl: store.logoUrl,
                        description: store.description,
                        websiteUrl: store.websiteUrl,
                        affiliateUrl: store.affiliateUrl,
                        isFeatured: store.isFeatured
                    }
                });

                // 2. Upsert Coupons for this store
                if (store.coupons && Array.isArray(store.coupons)) {
                    for (const coupon of store.coupons) {
                        // We can't easily upsert coupons by ID because IDs might conflict or be auto-generated differently.
                        // Strategy: Try to find a coupon with the same code/title for this store.
                        // For simplicity in this "restore" scenario, we might want to delete existing and recreate, 
                        // OR just create if not exists. 
                        // Let's try to match by title + code to avoid duplicates.

                        const existingCoupon = await tx.coupon.findFirst({
                            where: {
                                storeId: createdStore.id,
                                title: coupon.title,
                                code: coupon.code
                            }
                        });

                        if (!existingCoupon) {
                            await tx.coupon.create({
                                data: {
                                    title: coupon.title,
                                    code: coupon.code,
                                    description: coupon.description,
                                    type: coupon.type,
                                    expiryDate: coupon.expiryDate ? new Date(coupon.expiryDate) : null,
                                    isVerified: coupon.isVerified,
                                    priority: coupon.priority,
                                    affiliateUrl: coupon.affiliateUrl,
                                    storeId: createdStore.id
                                }
                            });
                        }
                    }
                }
            }
        });

        res.json({ message: 'Import successful' });
    } catch (error) {
        console.error('Import error:', error);
        res.status(500).json({ error: 'Failed to import data' });
    }
};
