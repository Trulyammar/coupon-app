"use client"

import { Star, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import CouponCard from './CouponCard'
import { useState } from 'react'
import CouponModal from './CouponModal'

interface Coupon {
    id: string
    title: string
    description: string
    code?: string
    expiryDate?: string
    verified?: boolean
    storeName: string
    storeLogo?: string
    affiliateUrl: string
    type: string
    isFeatured?: boolean
    priority: number
}

interface FeaturedCouponsSectionProps {
    coupons: Coupon[]
}

export default function FeaturedCouponsSection({ coupons }: FeaturedCouponsSectionProps) {
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null)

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
            window.location.href = coupon.affiliateUrl
        }, 100)
    }

    if (coupons.length === 0) return null

    return (
        <section>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-400 p-3 rounded-2xl">
                        <Star className="w-7 h-7 text-white fill-white" />
                    </span>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-orange-500">
                        Featured Coupons
                    </span>
                </h2>
                <Link
                    href="/coupons/featured"
                    className="flex items-center gap-1 text-primary hover:gap-2 transition-all font-semibold"
                >
                    View All <ChevronRight className="w-5 h-5" />
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {coupons.slice(0, 5).map((coupon) => (
                    <CouponCard
                        key={coupon.id}
                        coupon={coupon}
                        onOpenModal={() => handleOpenModal(coupon)}
                    />
                ))}
            </div>

            {selectedCoupon && (
                <CouponModal
                    coupon={selectedCoupon}
                    isOpen={!!selectedCoupon}
                    onClose={() => setSelectedCoupon(null)}
                />
            )}
        </section>
    )
}
