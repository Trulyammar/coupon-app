import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

// Get site settings
router.get('/', async (req, res) => {
    try {
        let settings = await prisma.siteSettings.findFirst()

        // Create default settings if none exist
        if (!settings) {
            settings = await prisma.siteSettings.create({
                data: {
                    logoText: 'CouponHub',
                    primaryColor: '#3b82f6',
                    secondaryColor: '#8b5cf6'
                }
            })
        }

        res.json(settings)
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch settings' })
    }
})

// Update site settings
router.put('/', async (req, res) => {
    try {
        const {
            logoUrl,
            logoText,
            primaryColor,
            secondaryColor,
            footerText,
            headerLinks,
            footerLinks
        } = req.body

        let settings = await prisma.siteSettings.findFirst()

        if (!settings) {
            settings = await prisma.siteSettings.create({
                data: {
                    logoUrl,
                    logoText,
                    primaryColor,
                    secondaryColor,
                    footerText,
                    headerLinks,
                    footerLinks
                }
            })
        } else {
            settings = await prisma.siteSettings.update({
                where: { id: settings.id },
                data: {
                    logoUrl,
                    logoText,
                    primaryColor,
                    secondaryColor,
                    footerText,
                    headerLinks,
                    footerLinks
                }
            })
        }

        res.json(settings)
    } catch (error) {
        res.status(500).json({ error: 'Failed to update settings' })
    }
})

export default router
