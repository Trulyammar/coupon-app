import Link from 'next/link'
import { Star, TrendingUp } from 'lucide-react'

interface Store {
    name: string
    slug: string
    logo?: string
    couponCount: number
}

export default function StoreCard({ store }: { store: Store }) {
    return (
        <Link
            href={`/store/${store.slug}`}
            className="group relative flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 overflow-hidden"
        >
            {/* Background Gradient Blob */}
            <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-gray-50 to-transparent dark:from-gray-700/20 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="w-24 h-24 bg-white rounded-2xl mb-4 flex items-center justify-center p-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                {store.logo ? (
                    <img
                        src={store.logo}
                        alt={store.name}
                        className="w-full h-full object-contain"
                    />
                ) : (
                    <span className="text-3xl font-bold text-gray-300">{store.name[0]}</span>
                )}
            </div>

            <h3 className="font-bold text-lg mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-purple-600 transition-all duration-300 relative z-10">
                {store.name}
            </h3>

            <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-gray-50 dark:bg-gray-700/50 px-3 py-1.5 rounded-full group-hover:bg-primary/5 group-hover:text-primary transition-colors duration-300 relative z-10">
                <TrendingUp className="w-3 h-3" />
                <span>{store.couponCount} Active Offers</span>
            </div>
        </Link>
    )
}
