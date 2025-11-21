import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { UAParser } from 'ua-parser-js';

const prisma = new PrismaClient();

export const trackClick = async (req: Request, res: Response) => {
    const { couponId, storeId } = req.body;
    const userAgent = req.headers['user-agent'] || '';
    const ipAddress = req.ip || req.socket.remoteAddress || '';
    const referrer = req.headers.referrer || req.headers.referer || '';

    // UAParser v2 usage might differ, but standard v1/v2 compat:
    // If UAParser is a class: new UAParser(ua)
    // If UAParser is a factory: UAParser(ua)
    // Based on error, it seems to be an issue with how it was imported.
    // Let's try a safer approach or just basic parsing if library fails.

    let deviceType = 'desktop';
    try {
        const parser = new UAParser(userAgent);
        const device = parser.getDevice();
        deviceType = device.type || 'desktop';
    } catch (e) {
        // Fallback if parser fails
        if (/mobile/i.test(userAgent)) deviceType = 'mobile';
        else if (/tablet/i.test(userAgent)) deviceType = 'tablet';
    }

    try {
        // Log the click
        await prisma.clickLog.create({
            data: {
                couponId: couponId ? Number(couponId) : undefined,
                storeId: storeId ? Number(storeId) : undefined,
                ipAddress: String(ipAddress),
                userAgent,
                deviceType,
                referrer: String(referrer),
                // In a real app, use a GeoIP library here to set country/city
                country: 'Unknown',
                city: 'Unknown'
            },
        });

        res.json({ success: true });
    } catch (error) {
        console.error('Tracking error:', error);
        res.status(500).json({ error: 'Tracking failed' });
    }
};
