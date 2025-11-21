import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getCoupons = async (req: Request, res: Response) => {
    try {
        const coupons = await prisma.coupon.findMany({
            include: { store: true },
            orderBy: { priority: 'asc' }
        });
        res.json(coupons);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching coupons' });
    }
};

export const getCouponById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const coupon = await prisma.coupon.findUnique({
            where: { id: Number(id) },
            include: { store: true },
        });
        if (!coupon) {
            return res.status(404).json({ error: 'Coupon not found' });
        }
        res.json(coupon);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching coupon' });
    }
};

export const createCoupon = async (req: Request, res: Response) => {
    const { title, description, code, storeId, type, expiryDate, affiliateUrl, priority, isVerified, isHot, isFeatured } = req.body;
    try {
        const newCoupon = await prisma.coupon.create({
            data: {
                title,
                description: description || '',
                code,
                storeId: Number(storeId),
                type,
                expiryDate: expiryDate ? new Date(expiryDate) : null,
                affiliateUrl,
                priority: Number(priority) || 0,
                isVerified: Boolean(isVerified),
                isHot: Boolean(isHot),
                isFeatured: Boolean(isFeatured)
            },
        });
        res.json(newCoupon);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error creating coupon' });
    }
};

export const updateCoupon = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { title, description, code, storeId, type, expiryDate, affiliateUrl, priority, isVerified, isHot, isFeatured } = req.body;
    try {
        const updatedCoupon = await prisma.coupon.update({
            where: { id: Number(id) },
            data: {
                title,
                description,
                code,
                storeId: Number(storeId),
                type,
                expiryDate: expiryDate ? new Date(expiryDate) : null,
                affiliateUrl,
                priority: Number(priority),
                isVerified: Boolean(isVerified),
                isHot: Boolean(isHot),
                isFeatured: Boolean(isFeatured)
            },
        });
        res.json(updatedCoupon);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error updating coupon' });
    }
};

export const deleteCoupon = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await prisma.coupon.delete({
            where: { id: Number(id) },
        });
        res.json({ message: 'Coupon deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Error deleting coupon' });
    }
};
