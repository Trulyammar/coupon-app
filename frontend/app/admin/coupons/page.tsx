"use client"

import { useState, useEffect } from 'react'
import { Plus, Search, Edit, Trash2, X } from 'lucide-react'


interface Store {
    id: number
    name: string
}

interface Coupon {
    id: number
    title: string
    code?: string
    storeId: number
    store?: Store
    type: string
    expiryDate?: string
    affiliateUrl?: string
    priority: number
    isVerified: boolean
    isHot?: boolean
    isFeatured?: boolean
}

export default function AdminCoupons() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null)
    const [coupons, setCoupons] = useState<Coupon[]>([])
    const [stores, setStores] = useState<Store[]>([])
    const [loading, setLoading] = useState(true)

    const [formData, setFormData] = useState({
        title: '',
        storeId: '',
        type: 'code',
        code: '',
        affiliateUrl: '',
        priority: 0,
        expiryDate: '',
        isVerified: true,
        isHot: false,
        isFeatured: false
    })

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            const [couponsRes, storesRes] = await Promise.all([
                fetch('http://localhost:3001/api/coupons'),
                fetch('http://localhost:3001/api/stores')
            ])
            const couponsData = await couponsRes.json()
            const storesData = await storesRes.json()

            setCoupons(couponsData)
            setStores(storesData)
        } catch (error) {
            console.error('Failed to fetch data', error)
        } finally {
            setLoading(false)
        }
    }

    const handleEdit = (coupon: Coupon) => {
        setEditingCoupon(coupon)
        setFormData({
            title: coupon.title,
            storeId: coupon.storeId.toString(),
            type: coupon.type,
            code: coupon.code || '',
            affiliateUrl: coupon.affiliateUrl || '',
            priority: coupon.priority,
            expiryDate: coupon.expiryDate ? new Date(coupon.expiryDate).toISOString().split('T')[0] : '',
            isVerified: coupon.isVerified,
            isHot: coupon.isHot || false,
            isFeatured: coupon.isFeatured || false
        })
        setIsModalOpen(true)
    }

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this coupon?')) return
        try {
            await fetch(`http://localhost:3001/api/coupons/${id}`, { method: 'DELETE' })
            fetchData()
        } catch (error) {
            console.error('Failed to delete coupon', error)
        }
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setEditingCoupon(null)
        setFormData({
            title: '',
            storeId: stores.length > 0 ? stores[0].id.toString() : '',
            type: 'code',
            code: '',
            affiliateUrl: '',
            priority: 0,
            expiryDate: '',
            isVerified: true,
            isHot: false,
            isFeatured: false
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const payload = {
            ...formData,
            storeId: Number(formData.storeId),
            priority: Number(formData.priority)
        }

        try {
            let res;
            if (editingCoupon) {
                res = await fetch(`http://localhost:3001/api/coupons/${editingCoupon.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                })
            } else {
                res = await fetch('http://localhost:3001/api/coupons', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                })
            }

            if (res.ok) {
                closeModal()
                fetchData()
            } else {
                const text = await res.text()
                try {
                    const json = JSON.parse(text)
                    alert(`Failed to save coupon: ${json.error || 'Unknown error'}`)
                } catch (e) {
                    alert(`Failed to save coupon (Server Error): ${text.substring(0, 200)}`)
                }
            }
        } catch (error) {
            console.error('Failed to save coupon', error)
            alert(`Failed to save coupon. Network/Client Error: ${error instanceof Error ? error.message : String(error)}`)
        }
    }

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Manage Coupons</h1>
                <button
                    onClick={() => {
                        setFormData(prev => ({ ...prev, storeId: stores.length > 0 ? stores[0].id.toString() : '' }))
                        setIsModalOpen(true)
                    }}
                    className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-primary/20"
                >
                    <Plus className="w-5 h-5" /> Add Coupon
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-6 py-4 font-medium text-gray-500">Priority</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Title</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Store</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Code</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Type</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Expiry</th>
                            <th className="px-6 py-4 font-medium text-gray-500 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {loading ? (
                            <tr><td colSpan={7} className="p-8 text-center">Loading...</td></tr>
                        ) : coupons.length === 0 ? (
                            <tr><td colSpan={7} className="p-8 text-center">No coupons found.</td></tr>
                        ) : (
                            coupons.map((coupon) => (
                                <tr key={coupon.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="px-6 py-4 text-gray-500">{coupon.priority}</td>
                                    <td className="px-6 py-4 font-medium max-w-xs truncate">{coupon.title}</td>
                                    <td className="px-6 py-4">{coupon.store?.name}</td>
                                    <td className="px-6 py-4 font-mono font-bold text-primary">
                                        {coupon.code || <span className="text-gray-400 italic">None</span>}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold capitalize ${coupon.type === 'code' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                            }`}>
                                            {coupon.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {coupon.expiryDate ? new Date(coupon.expiryDate).toLocaleDateString() : '-'}
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <button onClick={() => handleEdit(coupon)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-primary">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => handleDelete(coupon.id)} className="p-2 hover:bg-red-50 rounded-lg text-gray-500 hover:text-red-600">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Add/Edit Coupon Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl w-full max-w-lg relative shadow-2xl max-h-[90vh] overflow-y-auto">
                        <button onClick={closeModal} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
                            <X className="w-5 h-5" />
                        </button>
                        <h2 className="text-2xl font-bold mb-6">{editingCoupon ? 'Edit Coupon' : 'Add New Coupon'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Coupon Title</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                    placeholder="e.g. 20% Off Everything"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Store</label>
                                    <select
                                        value={formData.storeId}
                                        onChange={(e) => setFormData({ ...formData, storeId: e.target.value })}
                                        className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                                        required
                                    >
                                        <option value="">Select Store</option>
                                        {stores.map(store => (
                                            <option key={store.id} value={store.id}>{store.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Type</label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600"
                                    >
                                        <option value="code">Coupon Code</option>
                                        <option value="deal">Deal / Offer</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Coupon Code</label>
                                <input
                                    type="text"
                                    value={formData.code}
                                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                    placeholder="Leave empty if it's a deal"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Tracking Link (Affiliate URL)</label>
                                <input
                                    type="url"
                                    value={formData.affiliateUrl}
                                    onChange={(e) => setFormData({ ...formData, affiliateUrl: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                    placeholder="https://shareasale.com/..."
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Priority</label>
                                    <input
                                        type="number"
                                        value={formData.priority}
                                        onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) })}
                                        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                        placeholder="0"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Expiry Date</label>
                                    <input
                                        type="date"
                                        value={formData.expiryDate}
                                        onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                                        className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                    />
                                </div>
                            </div>

                            {/* Checkboxes Section */}
                            <div className="space-y-3 pt-4 border-t dark:border-gray-700">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={formData.isHot}
                                        onChange={(e) => setFormData({ ...formData, isHot: e.target.checked })}
                                        className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
                                    />
                                    <span className="flex items-center gap-2 text-sm font-medium group-hover:text-orange-500 transition-colors">
                                        🔥 Mark as Hot Coupon
                                        <span className="text-xs text-gray-400">(Shows in Hot Coupons section)</span>
                                    </span>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={formData.isFeatured}
                                        onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                                        className="w-5 h-5 text-yellow-500 rounded focus:ring-yellow-500"
                                    />
                                    <span className="flex items-center gap-2 text-sm font-medium group-hover:text-yellow-500 transition-colors">
                                        ⭐ Mark as Featured
                                        <span className="text-xs text-gray-400">(Shows in Featured Coupons section)</span>
                                    </span>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={formData.isVerified}
                                        onChange={(e) => setFormData({ ...formData, isVerified: e.target.checked })}
                                        className="w-5 h-5 text-green-500 rounded focus:ring-green-500"
                                    />
                                    <span className="flex items-center gap-2 text-sm font-medium group-hover:text-green-500 transition-colors">
                                        ✓ Verified Coupon
                                        <span className="text-xs text-gray-400">(Shows verified badge)</span>
                                    </span>
                                </label>
                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <button type="button" onClick={closeModal} className="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-lg">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg shadow-lg shadow-primary/20">
                                    {editingCoupon ? 'Save Changes' : 'Create Coupon'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>

    )
}
