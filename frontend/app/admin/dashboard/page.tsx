"use client"

import { useState, useEffect } from 'react'
import { ShoppingBag, Ticket, Users, MousePointer, Activity } from 'lucide-react'


interface DashboardData {
    summary: {
        totalClicks: number
        totalStores: number
        totalCoupons: number
        totalUsers: number
    }
    recentClicks: any[]
}

export default function AdminDashboard() {
    const [data, setData] = useState<DashboardData | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('http://localhost:3001/api/analytics')
                const json = await res.json()
                setData(json)
            } catch (error) {
                console.error('Failed to fetch dashboard data', error)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    const stats = [
        {
            title: 'Total Stores',
            value: data?.summary.totalStores || 0,
            icon: ShoppingBag,
            color: 'bg-blue-500',
            desc: 'Active partners'
        },
        {
            title: 'Active Coupons',
            value: data?.summary.totalCoupons || 0,
            icon: Ticket,
            color: 'bg-purple-500',
            desc: 'Verified offers'
        },
        {
            title: 'Total Clicks',
            value: data?.summary.totalClicks || 0,
            icon: MousePointer,
            color: 'bg-green-500',
            desc: 'User interactions'
        },
        {
            title: 'Users',
            value: data?.summary.totalUsers || 0,
            icon: Users,
            color: 'bg-orange-500',
            desc: 'Registered admins'
        },
    ]

    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back, Admin</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
                    <Activity className="w-4 h-4 text-green-500" />
                    System Status: Operational
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
                                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                                    {loading ? '-' : stat.value.toLocaleString()}
                                </h3>
                                <p className="text-xs text-gray-400 mt-1">{stat.desc}</p>
                            </div>
                            <div className={`p-3 rounded-xl ${stat.color} bg-opacity-10`}>
                                <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="font-bold text-lg">Recent Activity</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 dark:bg-gray-700/50">
                            <tr>
                                <th className="px-6 py-4 font-medium text-gray-500">Action</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Store</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Details</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Time</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {loading ? (
                                <tr><td colSpan={4} className="p-8 text-center text-gray-500">Loading activity...</td></tr>
                            ) : data?.recentClicks.length === 0 ? (
                                <tr><td colSpan={4} className="p-8 text-center text-gray-500">No recent activity found.</td></tr>
                            ) : (
                                data?.recentClicks.map((click: any, i: number) => (
                                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                                                <MousePointer className="w-3 h-3" /> Click
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                            {click.store?.name || 'Unknown Store'}
                                        </td>
                                        <td className="px-6 py-4 text-gray-500 max-w-xs truncate">
                                            {click.coupon?.title || 'Store Visit'}
                                        </td>
                                        <td className="px-6 py-4 text-gray-400">
                                            {new Date(click.createdAt).toLocaleTimeString()}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
