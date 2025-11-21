"use client"

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Copy, Check, ExternalLink, Tag, Clock, Loader2 } from 'lucide-react'

interface Coupon {
    id: number
    title: string
    code?: string
    type: string
    expiryDate?: string
    affiliateUrl?: string
    isVerified: boolean
    store?: {
        id: number
        name: string
        logoUrl?: string
    }
}

export default function CouponRevealPage() {
    const params = useParams()
    const couponId = params.id as string

    const [mainCoupon, setMainCoupon] = useState<Coupon | null>(null)
    const [otherCoupons, setOtherCoupons] = useState<Coupon[]>([])
    const [loading, setLoading] = useState(true)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        fetchCouponData()
    }, [couponId])

    const fetchCouponData = async () => {
        try {
            // Fetch the main coupon
            const couponRes = await fetch(`http://localhost:3001/api/coupons/${couponId}`)
            const coupon = await couponRes.json()
            setMainCoupon(coupon)

            // Fetch other coupons from the same store
            if (coupon.store?.id) {
                const storeRes = await fetch(`http://localhost:3001/api/coupons?storeId=${coupon.store.id}`)
                const allCoupons = await storeRes.json()
                // Filter out the current coupon
                const others = allCoupons.filter((c: Coupon) => c.id !== coupon.id)
                setOtherCoupons(others)
            }
        } catch (error) {
            console.error('Failed to fetch coupon data', error)
        } finally {
            setLoading(false)
        }
    }

    const copyCode = () => {
        if (mainCoupon?.code) {
            navigator.clipboard.writeText(mainCoupon.code)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    const handleCouponClick = (coupon: Coupon) => {
        if (coupon.affiliateUrl) {
            // Track the click
            fetch('http://localhost:3001/api/track/click', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    couponId: coupon.id,
                    storeId: coupon.store?.id
                })
            })

            // Open affiliate link in current window
            window.location.href = coupon.affiliateUrl

            // Open coupon reveal in new tab
            window.open(`/coupon/${coupon.id}`, '_blank')
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        )
    }

    if (!mainCoupon) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Coupon Not Found</h1>
                    <p className="text-gray-500">This coupon may have expired or been removed.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Main Coupon Reveal Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-12 border-4 border-primary/20 relative overflow-hidden">
                    {/* Decorative Background */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full blur-3xl -z-0"></div>

                    <div className="relative z-10">
                        {/* Store Info */}
                        <div className="flex items-center gap-4 mb-8">
                            {mainCoupon.store?.logoUrl && (
                                <div className="w-16 h-16 bg-white rounded-xl shadow-md p-2 flex items-center justify-center border border-gray-100">
                                    <img
                                        src={mainCoupon.store.logoUrl}
                                        alt={mainCoupon.store.name}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            )}
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">{mainCoupon.store?.name}</h2>
                                <p className="text-gray-500">Exclusive Coupon Code</p>
                            </div>
                        </div>

                        {/* Coupon Title */}
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            {mainCoupon.title}
                        </h1>

                        {/* Coupon Code Display */}
                        {mainCoupon.code ? (
                            <div className="mb-8">
                                <label className="block text-sm font-medium text-gray-600 mb-3">
                                    Your Coupon Code:
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="flex-grow bg-gradient-to-r from-primary/10 to-purple-500/10 border-2 border-dashed border-primary rounded-xl p-6 text-center">
                                        <code className="text-3xl md:text-4xl font-bold text-primary tracking-wider">
                                            {mainCoupon.code}
                                        </code>
                                    </div>
                                    <button
                                        onClick={copyCode}
                                        className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-6 py-4 rounded-xl transition shadow-lg hover:shadow-xl"
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="w-5 h-5" />
                                                Copied!
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-5 h-5" />
                                                Copy
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="mb-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
                                <p className="text-blue-900 font-medium flex items-center gap-2">
                                    <Tag className="w-5 h-5" />
                                    No code needed - Discount automatically applied!
                                </p>
                            </div>
                        )}

                        {/* Coupon Details */}
                        <div className="flex flex-wrap gap-4 mb-8">
                            {mainCoupon.isVerified && (
                                <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
                                    <Check className="w-4 h-4" />
                                    Verified
                                </span>
                            )}
                            {mainCoupon.expiryDate && (
                                <span className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-700 rounded-full text-sm font-medium border border-orange-200">
                                    <Clock className="w-4 h-4" />
                                    Expires: {new Date(mainCoupon.expiryDate).toLocaleDateString()}
                                </span>
                            )}
                        </div>

                        {/* Visit Store Button */}
                        {mainCoupon.affiliateUrl && (
                            <a
                                href={mainCoupon.affiliateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl transition shadow-lg hover:shadow-xl font-semibold text-lg"
                            >
                                <ExternalLink className="w-5 h-5" />
                                Visit {mainCoupon.store?.name} & Apply Code
                            </a>
                        )}
                    </div>
                </div>

                {/* Other Coupons from Same Store */}
                {otherCoupons.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">
                            More Coupons from {mainCoupon.store?.name}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {otherCoupons.map((coupon) => (
                                <div
                                    key={coupon.id}
                                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-6 border border-gray-100 cursor-pointer group"
                                    onClick={() => handleCouponClick(coupon)}
                                >
                                    <h3 className="font-bold text-lg text-gray-900 mb-3 group-hover:text-primary transition">
                                        {coupon.title}
                                    </h3>

                                    {coupon.code ? (
                                        <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 border border-dashed border-primary/30 rounded-lg p-3 mb-4">
                                            <code className="text-primary font-bold text-lg">
                                                {coupon.code}
                                            </code>
                                        </div>
                                    ) : (
                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                                            <span className="text-blue-700 text-sm font-medium">
                                                No code needed
                                            </span>
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between">
                                        {coupon.isVerified && (
                                            <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                                                <Check className="w-3 h-3" />
                                                Verified
                                            </span>
                                        )}
                                        <button className="text-primary font-semibold text-sm group-hover:underline">
                                            Show Code →
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
