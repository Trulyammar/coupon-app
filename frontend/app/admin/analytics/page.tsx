"use client"

import { useState, useEffect } from 'react'
import { BarChart, Activity, Smartphone, Globe, Clock } from 'lucide-react'


interface AnalyticsData {
    summary: {
        totalClicks: number
        totalStores: number
        totalCoupons: number
    }
    clicksByDevice: { name: string, value: number }[]
    recentClicks: any[]
    topStores: { name: string, clicks: number }[]
}

export default function AnalyticsPage() {
    const [data, setData] = useState<AnalyticsData | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await fetch('http://localhost:3001/api/analytics')
                const json = await res.json()
                setData(json)
            } catch (error) {
                console.error('Failed to fetch analytics', error)
            } finally {
                setLoading(false)
            }
        }
        fetchAnalytics()
    }, [])

    if (loading) return <div className="p-8">Loading analytics...</div>

    return (
        <div className="p-8 space-y-8">
            <h1 className="text-3xl font-bold">Analytics & Tracking</h1>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        <Activity className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Total Clicks</p>
                        <h3 className="text-2xl font-bold">{data?.summary.totalClicks}</h3>
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                        <Globe className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Active Stores</p>
                        <h3 className="text-2xl font-bold">{data?.summary.totalStores}</h3>
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                        <BarChart className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Active Coupons</p>
                        <h3 className="text-2xl font-bold">{data?.summary.totalCoupons}</h3>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Device Stats */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                        <Smartphone className="w-5 h-5 text-gray-500" /> Device Breakdown
                    </h3>
                    <div className="space-y-4">
                        {data?.clicksByDevice.map((item) => (
                            <div key={item.name} className="flex items-center justify-between">
                                <span className="capitalize text-gray-600 dark:text-gray-300">{item.name}</span>
                                <div className="flex items-center gap-3 w-1/2">
                                    <div className="flex-grow h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary rounded-full"
                                            style={{ width: `${(item.value / (data.summary.totalClicks || 1)) * 100}%` }}
                                        />
                                    </div>
                                    <span className="font-medium text-sm">{item.value}</span>
                                </div>
                            </div>
                        ))}
                        {data?.clicksByDevice.length === 0 && <p className="text-gray-500 text-sm">No data yet.</p>}
                    </div>
                </div>

                {/* Top Stores */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-gray-500" /> Top Performing Stores
                    </h3>
                    <div className="space-y-4">
                        {data?.topStores.map((store, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <span className="font-medium">{store.name}</span>
                                <span className="text-sm bg-white dark:bg-gray-600 px-2 py-1 rounded shadow-sm">
                                    {store.clicks} clicks
                                </span>
                            </div>
                        ))}
                        {data?.topStores.length === 0 && <p className="text-gray-500 text-sm">No data yet.</p>}
                    </div>
                </div>
            </div>

            {/* Recent Activity Log */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                    <h3 className="font-bold flex items-center gap-2">
                        <Clock className="w-5 h-5 text-gray-500" /> Recent Clicks
                    </h3>
                </div>
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-6 py-3 font-medium text-gray-500">Time</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Store</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Coupon</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Device</th>
                            <th className="px-6 py-3 font-medium text-gray-500">IP</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {data?.recentClicks.map((click) => (
                            <tr key={click.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                <td className="px-6 py-3 text-gray-500">
                                    {new Date(click.createdAt).toLocaleString()}
                                </td>
                                <td className="px-6 py-3 font-medium">{click.store?.name || '-'}</td>
                                <td className="px-6 py-3 text-gray-500 truncate max-w-[200px]">{click.coupon?.title || '-'}</td>
                                <td className="px-6 py-3 capitalize">{click.deviceType}</td>
                                <td className="px-6 py-3 font-mono text-xs text-gray-400">{click.ipAddress}</td>
                            </tr>
                        ))}
                        {data?.recentClicks.length === 0 && (
                            <tr><td colSpan={5} className="p-6 text-center text-gray-500">No recent activity.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
