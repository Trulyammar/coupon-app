"use client"

import Link from 'next/link'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'
import StoreCard from '@/components/StoreCard'
import CouponCard from '@/components/CouponCard'
import HotCouponsSection from '@/components/HotCouponsSection'
import FeaturedCouponsSection from '@/components/FeaturedCouponsSection'
import PartnersSection from '@/components/PartnersSection'

interface Store {
    id: number
    name: string
    slug: string
    logoUrl: string
    description?: string
    isFeatured?: boolean
    isPartner?: boolean
    _count?: { coupons: number }
}

interface Coupon {
    id: string
    title: string
    description: string
    code: string
    expiryDate: string
    verified: boolean
    isHot?: boolean
    isFeatured?: boolean
    storeId: number
    store?: {
        name: string
        logoUrl: string
    }
    affiliateUrl: string
    priority: number
    type: string
}

export default function Home() {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [stores, setStores] = useState<Store[]>([])
    const [featuredStores, setFeaturedStores] = useState<Store[]>([])
    const [partners, setPartners] = useState<Store[]>([])
    const [hotCoupons, setHotCoupons] = useState<Coupon[]>([])
    const [featuredCoupons, setFeaturedCoupons] = useState<Coupon[]>([])
    const [coupons, setCoupons] = useState<Coupon[]>([])
    const [loading, setLoading] = useState(true)

    const slides = [
        {
            title: "Black Friday Super Sale",
            subtitle: "Up to 80% Off on Electronics & Fashion",
            bg: "bg-gradient-to-r from-purple-600 to-blue-600",
            image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Cyber Monday Deals",
            subtitle: "Get the best tech deals of the year",
            bg: "bg-gradient-to-r from-pink-600 to-purple-600",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
        }
    ]

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [storesRes, couponsRes] = await Promise.all([
                    fetch('http://localhost:3001/api/stores'),
                    fetch('http://localhost:3001/api/coupons')
                ])

                const storesData = await storesRes.json()
                const couponsData = await couponsRes.json()

                setStores(storesData)
                setCoupons(couponsData)

                // TEMPORARY WORKAROUND: Show sections with sample data
                // This lets you see the sections immediately without running migration
                if (couponsData.length > 0) {
                    setHotCoupons(couponsData.slice(0, 5))
                    setFeaturedCoupons(couponsData.slice(0, 5))
                }
                if (storesData.length > 0) {
                    setFeaturedStores(storesData.slice(0, 6))
                    setPartners(storesData.slice(0, 12))
                }

            } catch (error) {
                console.error('Failed to fetch data', error)
            } finally {
                setLoading(false)
            }
        }
        fetchData()

        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="space-y-12">
            {/* Hero Slider */}
            <section className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px]">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <div className={`absolute inset-0 ${slide.bg} opacity-90`} />
                        <img src={slide.image} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay" alt="" />

                        <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                            <div className="max-w-3xl space-y-6">
                                <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight drop-shadow-lg animate-in slide-in-from-bottom-4 duration-700">
                                    {slide.title}
                                </h1>
                                <p className="text-xl text-white/90 font-medium animate-in slide-in-from-bottom-4 duration-700 delay-100">
                                    {slide.subtitle}
                                </p>
                                <div className="pt-4 animate-in slide-in-from-bottom-4 duration-700 delay-200">
                                    <div className="max-w-xl mx-auto relative">
                                        <input
                                            type="text"
                                            placeholder="Search for stores or brands..."
                                            className="w-full px-6 py-4 rounded-full border-0 focus:ring-4 focus:ring-white/30 text-lg shadow-xl bg-white/95 backdrop-blur-sm"
                                        />
                                        <button className="absolute right-2 top-2 bg-primary text-white p-2.5 rounded-full hover:bg-blue-700 transition shadow-lg">
                                            <Search className="w-6 h-6" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Slider Controls */}
                <button
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </section>

            {/* Hot Coupons */}
            {!loading && hotCoupons.length > 0 && (
                <HotCouponsSection
                    coupons={hotCoupons.map(c => ({
                        ...c,
                        storeName: c.store?.name || 'Unknown Store',
                        storeLogo: c.store?.logoUrl
                    }))}
                />
            )}

            {/* Featured Stores */}
            {!loading && featuredStores.length > 0 && (
                <section>
                    <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Featured Stores</span>
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {featuredStores.map((store) => (
                            <StoreCard
                                key={store.id}
                                store={{
                                    name: store.name,
                                    slug: store.slug,
                                    logo: store.logoUrl,
                                    couponCount: store._count?.coupons || 0
                                }}
                            />
                        ))}
                    </div>
                </section>
            )}

            {/* Featured Coupons */}
            {!loading && featuredCoupons.length > 0 && (
                <FeaturedCouponsSection
                    coupons={featuredCoupons.map(c => ({
                        ...c,
                        storeName: c.store?.name || 'Unknown Store',
                        storeLogo: c.store?.logoUrl
                    }))}
                />
            )}

            {/* Partners */}
            {!loading && partners.length > 0 && (
                <PartnersSection partners={partners} />
            )}

            {/* Trending Stores */}
            <section>
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Trending Stores</span>
                </h2>
                {loading ? (
                    <div className="text-center py-12 text-gray-500">Loading stores...</div>
                ) : stores.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">No stores added yet.</div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {stores.slice(0, 12).map((store) => (
                            <StoreCard
                                key={store.id}
                                store={{
                                    name: store.name,
                                    slug: store.slug,
                                    logo: store.logoUrl,
                                    couponCount: store._count?.coupons || 0
                                }}
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* Latest Coupons */}
            <section>
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Latest Coupons</span>
                </h2>
                {loading ? (
                    <div className="text-center py-12 text-gray-500">Loading coupons...</div>
                ) : coupons.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">No coupons available.</div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {coupons.map(c => (
                            <CouponCard
                                key={c.id}
                                coupon={{
                                    ...c,
                                    storeName: c.store?.name || 'Unknown Store',
                                    storeLogo: c.store?.logoUrl,
                                    type: c.type || 'code',
                                    priority: c.priority || 0
                                }}
                                onOpenModal={() => {
                                    window.open(c.affiliateUrl, '_blank')
                                }}
                            />
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}
