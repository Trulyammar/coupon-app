import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export const seedDatabase = async (req: Request, res: Response) => {
    try {
        // Create Stores
        const storesData = [
            { name: 'Amazon', slug: 'amazon', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', websiteUrl: 'https://amazon.com' },
            { name: 'Nike', slug: 'nike', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg', websiteUrl: 'https://nike.com' },
            { name: 'Adidas', slug: 'adidas', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg', websiteUrl: 'https://adidas.com' },
            { name: 'Walmart', slug: 'walmart', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Walmart_logo.svg', websiteUrl: 'https://walmart.com' },
            { name: 'Target', slug: 'target', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Target_logo.svg', websiteUrl: 'https://target.com' },
            { name: 'Best Buy', slug: 'best-buy', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Best_Buy_Logo.svg', websiteUrl: 'https://bestbuy.com' },
            { name: 'Apple', slug: 'apple', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg', websiteUrl: 'https://apple.com' },
            { name: 'Samsung', slug: 'samsung', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Samsung_wordmark.svg', websiteUrl: 'https://samsung.com' },
            { name: 'Shein', slug: 'shein', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/92/SHEIN_logo.svg', websiteUrl: 'https://shein.com' },
            { name: 'Zara', slug: 'zara', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg', websiteUrl: 'https://zara.com' },
        ];

        let createdStores = 0;
        for (const s of storesData) {
            const store = await prisma.store.upsert({
                where: { slug: s.slug },
                update: {},
                create: {
                    ...s,
                    description: `Best deals and coupons for ${s.name}.`,
                    isFeatured: Math.random() > 0.7,
                },
            });
            if (store) createdStores++;
        }

        const allStores = await prisma.store.findMany();

        // Create Coupons
        const couponTitles = [
            '20% Off Entire Order', 'Free Shipping on $50+', '$10 Off Your First Purchase',
            'Buy One Get One Free', '50% Off Clearance', '15% Off Sitewide',
            'Free Gift with Purchase', '30% Off Selected Items', 'Flash Sale: Up to 70% Off',
            '$25 Off Orders Over $100'
        ];

        let createdCoupons = 0;
        for (let i = 0; i < 20; i++) {
            const randomStore = allStores[Math.floor(Math.random() * allStores.length)];
            const randomTitle = couponTitles[Math.floor(Math.random() * couponTitles.length)];

            await prisma.coupon.create({
                data: {
                    title: randomTitle,
                    description: `Get ${randomTitle} at ${randomStore.name}. Limited time offer.`,
                    code: Math.random() > 0.3 ? `SAVE${Math.floor(Math.random() * 50)}` : undefined,
                    type: Math.random() > 0.5 ? 'code' : 'deal',
                    expiryDate: new Date(Date.now() + Math.random() * 10000000000),
                    isVerified: Math.random() > 0.2,
                    storeId: randomStore.id,
                    priority: Math.floor(Math.random() * 10),
                    affiliateUrl: `https://example.com/go/${randomStore.slug}`
                }
            });
            createdCoupons++;
        }

        res.json({
            message: 'Database seeded successfully',
            stats: { stores: createdStores, coupons: createdCoupons }
        });
    } catch (error) {
        console.error('Seeding error:', error);
        res.status(500).json({ error: 'Failed to seed database', details: String(error) });
    }
};
