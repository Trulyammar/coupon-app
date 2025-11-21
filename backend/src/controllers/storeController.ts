import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getStores = async (req: Request, res: Response) => {
    try {
        const stores = await prisma.store.findMany({
            include: { _count: { select: { coupons: true } } },
            orderBy: { isFeatured: 'desc' }
        });
        res.json(stores);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stores' });
    }
};

export const getStoreBySlug = async (req: Request, res: Response) => {
    const { slug } = req.params;
    try {
        const store = await prisma.store.findUnique({
            where: { slug },
            include: { coupons: { orderBy: { priority: 'asc' } } }
        });
        if (!store) return res.status(404).json({ error: 'Store not found' });
        res.json(store);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch store' });
    }
};

export const createStore = async (req: Request, res: Response) => {
    const { name, slug, logoUrl, websiteUrl, description, isFeatured, isPartner, affiliateUrl } = req.body;
    try {
        const store = await prisma.store.create({
            data: { name, slug, logoUrl, websiteUrl, description, isFeatured, isPartner, affiliateUrl }
        });
        res.json(store);
    } catch (error: any) {
        if (error.code === 'P2002') {
            return res.status(400).json({ error: 'A store with this name/slug already exists.' });
        }
        res.status(500).json({ error: 'Failed to create store' });
    }
};

export const updateStore = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, slug, logoUrl, websiteUrl, description, isFeatured, isPartner, affiliateUrl } = req.body;
    try {
        const store = await prisma.store.update({
            where: { id: Number(id) },
            data: { name, slug, logoUrl, websiteUrl, description, isFeatured, isPartner, affiliateUrl }
        });
        res.json(store);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update store' });
    }
};

export const deleteStore = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        // Manually cascade delete coupons first since foreign key constraints might restrict it
        // and we can't easily run migrations right now.
        await prisma.$transaction([
            prisma.coupon.deleteMany({ where: { storeId: Number(id) } }),
            prisma.store.delete({ where: { id: Number(id) } })
        ]);
        res.json({ message: 'Store and associated coupons deleted' });
    } catch (error) {
        console.error('Delete store error:', error);
        res.status(500).json({ error: 'Failed to delete store' });
    }
};
