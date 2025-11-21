import { Router } from 'express';
import { getCoupons, getCouponById, createCoupon, updateCoupon, deleteCoupon } from '../controllers/couponController';

const router = Router();

router.get('/', getCoupons);
router.get('/hot', async (req, res) => {
    const { PrismaClient } = await import('@prisma/client');
    const prisma = new PrismaClient();
    const coupons = await prisma.coupon.findMany({
        where: { isHot: true },
        include: { store: true },
        orderBy: { priority: 'asc' }
    });
    res.json(coupons);
});
router.get('/featured', async (req, res) => {
    const { PrismaClient } = await import('@prisma/client');
    const prisma = new PrismaClient();
    const coupons = await prisma.coupon.findMany({
        where: { isFeatured: true },
        include: { store: true },
        orderBy: { priority: 'asc' }
    });
    res.json(coupons);
});
router.get('/:id', getCouponById);
router.post('/', createCoupon);
router.put('/:id', updateCoupon);
router.delete('/:id', deleteCoupon);

export default router;
