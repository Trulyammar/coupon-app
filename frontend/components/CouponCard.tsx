"use client"

import { Copy, CheckCircle, Clock, Scissors, Flame } from 'lucide-react'

interface Coupon {
    id: string | number
    title: string
    description: string
    code?: string
    discount?: string
    expiryDate?: string
    verified?: boolean
    storeName: string
    storeLogo?: string
    affiliateUrl: string
    type: string
    isHot?: boolean
    isFeatured?: boolean
}

interface CouponCardProps {
    coupon: Coupon
    onOpenModal?: () => void
}

export default function CouponCard({ coupon, onOpenModal }: CouponCardProps) {
    const handleShowCode = async () => {
        // Track the click
        try {
            await fetch('http://localhost:3001/api/track/click', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    couponId: coupon.id,
                    storeId: coupon.storeName
                })
            })
        } catch (error) {
            console.error('Failed to track click', error)
        }

        // Open coupon reveal page in new tab
        window.open(`/coupon/${coupon.id}`, '_blank')
    }

    return (
        <div className="group relative bg-white dark:bg-gray-800 rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/30">
            {/* Gradient Border Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

            {/* Card Content */}
            <div className="relative bg-white dark:bg-gray-800 rounded-[22px] p-6 border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center space-y-4 h-full min-h-[380px]">
                {/* Hot/Featured Badge */}
                {(coupon.isHot || coupon.isFeatured) && (
                    <div className="absolute top-4 right-4">
                        {coupon.isHot && (
                            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold uppercase tracking-wide shadow-lg animate-pulse">
                                <Flame className="w-3.5 h-3.5" /> Hot
                            </span>
                        )}
                        {coupon.isFeatured && !coupon.isHot && (
                            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold uppercase tracking-wide shadow-lg">
                                ⭐ Featured
                            </span>
                        )}
                    </div>
                )}

                {/* Store Logo */}
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center p-3 shadow-xl border-2 border-gray-50 dark:border-gray-700 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    {coupon.storeLogo ? (
                        <img
                            src={coupon.storeLogo}
                            alt={coupon.storeName}
                            className="w-full h-full object-contain"
                        />
                    ) : (
                        <span className="text-3xl font-bold text-gray-300">{coupon.storeName[0]}</span>
                    )}
                </div>

                {/* Store Name */}
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    {coupon.storeName}
                </div>

                {/* Badges */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                    {coupon.verified && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-500/10 text-green-600 text-[10px] font-bold uppercase tracking-wide border border-green-500/20">
                            <CheckCircle className="w-3 h-3" /> Verified
                        </span>
                    )}
                    <span className="flex items-center gap-1 text-[10px] text-gray-400 font-medium bg-gray-50 dark:bg-gray-700/50 px-2.5 py-1 rounded-full">
                        <Clock className="w-3 h-3" />
                        {coupon.expiryDate ? new Date(coupon.expiryDate).toLocaleDateString() : 'Limited Time'}
                    </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 px-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-purple-600 transition-all duration-300">
                    {coupon.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed line-clamp-2 px-2 flex-grow">
                    {coupon.description}
                </p>

                {/* Action Button */}
                <button
                    onClick={handleShowCode}
                    className="w-full group/btn relative overflow-hidden rounded-xl bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl mt-auto"
                >
                    <div className="relative z-10 flex items-center justify-center gap-2 py-3.5 px-6 font-bold">
                        <Scissors className="w-4 h-4 transition-transform group-hover/btn:rotate-180 duration-500" />
                        <span>Show Code</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-600 to-pink-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                </button>

                {/* Helper Text */}
                <span className="text-xs text-gray-400 font-medium group-hover:text-primary transition-colors">
                    {coupon.type === 'deal' ? 'Click to view deal' : 'Click to reveal code'}
                </span>
            </div>
        </div>
    )
}
