"use client"

import { useState, useEffect } from 'react'
import CouponCard from '@/components/CouponCard'
import CouponModal from '@/components/CouponModal'

interface Coupon {
    id: string
    title: string
    description: string
    code?: string
    discount?: string
    expiryDate?: string
    verified?: boolean
    storeName: string
    storeLogo?: string
    affiliateUrl: string
    priority: number
    type: string
}

interface CouponListProps {
    coupons: Coupon[]
    storeLogo?: string
}

export default function CouponList({ coupons, storeLogo }: CouponListProps) {
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null)

    // Check URL for coupon parameter and auto-open modal
    useEffect(() => {
        const params = new URLSearchParams(window.location.search)
        const couponId = params.get('coupon')

        console.log('Checking for coupon in URL:', couponId)
        console.log('Available coupons:', coupons.map(c => ({ id: c.id, title: c.title })))

        if (couponId) {
            // Try to find coupon by ID (handle both string and number comparison)
            const coupon = coupons.find(c => String(c.id) === String(couponId))
            console.log('Found coupon:', coupon)
            if (coupon) {
                setSelectedCoupon(coupon)
            }
        }
    }, [coupons])

    const handleOpenModal = async (coupon: Coupon) => {
        // Track the click
        try {
            await fetch('http://localhost:3001/api/tracking/click', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    couponId: coupon.id,
                    storeId: 1
                })
            })
        } catch (e) {
            console.error('Tracking failed', e)
        }

        // Open new tab with the current page and modal state
        const currentUrl = window.location.href
        const newUrl = `${currentUrl}${currentUrl.includes('?') ? '&' : '?'}coupon=${coupon.id}`
        window.open(newUrl, '_blank')

        // Small delay to ensure new tab opens before redirect
        setTimeout(() => {
            // Redirect current window to affiliate URL
            window.location.href = coupon.affiliateUrl
        }, 100)
    }

    return (
        <>
            {coupons.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                    <p className="text-lg">No coupons available at the moment.</p>
                    <p className="text-sm mt-2">Check back later for new deals!</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {coupons.map((coupon) => (
                        <CouponCard
                            key={coupon.id}
                            coupon={{ ...coupon, storeLogo: storeLogo || coupon.storeLogo }}
                            onOpenModal={() => handleOpenModal(coupon)}
                        />
                    ))}
                </div>
            )}

            {selectedCoupon && (
                <CouponModal
                    coupon={selectedCoupon}
                    isOpen={!!selectedCoupon}
                    onClose={() => setSelectedCoupon(null)}
                />
            )}
        </>
    )
}
