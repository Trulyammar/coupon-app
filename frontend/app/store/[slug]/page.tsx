import CouponList from '@/components/CouponList'
import { Star, MapPin, Globe } from 'lucide-react'

// Mock data fetcher
async function getStore(slug: string) {
    try {
        const res = await fetch(`http://localhost:3001/api/stores/${slug}`, { cache: 'no-store' })
        if (!res.ok) return null
        const store = await res.json()
        return {
            ...store,
            rating: 4.8, // Mock rating for now
            coupons: store.coupons || []
        }
    } catch (error) {
        console.error('Failed to fetch store', error)
        return null
    }
}

export default async function StorePage({ params }: { params: { slug: string } }) {
    const store = await getStore(params.slug)

    if (!store) {
        return <div className="p-8 text-center">Store not found</div>
    }

    return (
        <div className="space-y-8">
            {/* Store Header */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center p-2 border border-gray-100 text-3xl font-bold text-gray-400 overflow-hidden shadow-sm">
                        {store.logoUrl ? (
                            <img src={store.logoUrl} alt={store.name} className="w-full h-full object-contain" />
                        ) : (
                            store.name?.[0] || '?'
                        )}
                    </div>
                    <div className="flex-grow space-y-2">
                        <h1 className="text-3xl font-bold">{store.name} Coupons & Promo Codes</h1>
                        <p className="text-gray-600 dark:text-gray-300 max-w-2xl">
                            {store.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-medium text-gray-900 dark:text-white">{store.rating}</span>
                                <span>(1.2k ratings)</span>
                            </div>
                            <a href={store.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary">
                                <Globe className="w-4 h-4" />
                                Visit Website
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Coupons List */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-2xl font-bold">Active Coupons ({store.coupons.length})</h2>
                    <CouponList coupons={store.coupons.map((c: any) => ({
                        ...c,
                        storeName: store.name || 'Unknown Store',
                        type: c.type || 'code',
                        priority: c.priority ?? 0,
                        affiliateUrl: c.affiliateUrl || store.affiliateUrl || '#'
                    }))} storeLogo={store.logoUrl} />
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                        <h3 className="font-bold mb-4">Store Stats</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Best Discount</span>
                                <span className="font-medium">50% Off</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Active Coupons</span>
                                <span className="font-medium">{store.coupons.length}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Last Update</span>
                                <span className="font-medium">Today</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
