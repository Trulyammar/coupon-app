"use client"

import { useState, useEffect } from 'react'
import { Plus, Search, Edit, Trash2, X, Upload } from 'lucide-react'


interface Store {
    id: number
    name: string
    slug: string
    websiteUrl: string
    logoUrl: string
    description?: string
    isFeatured: boolean
    isPartner?: boolean
    affiliateUrl?: string
    _count?: {
        coupons: number
    }
}

export default function AdminStores() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingStore, setEditingStore] = useState<Store | null>(null)
    const [stores, setStores] = useState<Store[]>([])
    const [loading, setLoading] = useState(true)

    const [formData, setFormData] = useState({
        name: '',
        websiteUrl: '',
        logoUrl: '',
        description: '',
        isFeatured: false,
        isPartner: false,
        affiliateUrl: ''
    })

    useEffect(() => {
        fetchStores()
    }, [])

    const fetchStores = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/stores')
            const data = await res.json()
            setStores(data)
        } catch (error) {
            console.error('Failed to fetch stores', error)
        } finally {
            setLoading(false)
        }
    }

    const handleEdit = (store: Store) => {
        setEditingStore(store)
        setFormData({
            name: store.name,
            websiteUrl: store.websiteUrl,
            logoUrl: store.logoUrl,
            description: store.description || '',
            isFeatured: store.isFeatured,
            isPartner: store.isPartner || false,
            affiliateUrl: store.affiliateUrl || ''
        })
        setIsModalOpen(true)
    }

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure?')) return
        try {
            await fetch(`http://localhost:3001/api/stores/${id}`, { method: 'DELETE' })
            fetchStores()
        } catch (error) {
            console.error('Failed to delete store', error)
        }
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setEditingStore(null)
        setFormData({
            name: '',
            websiteUrl: '',
            logoUrl: '',
            description: '',
            isFeatured: false,
            isPartner: false,
            affiliateUrl: ''
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

        const payload = { ...formData, slug }

        try {
            let res;
            if (editingStore) {
                res = await fetch(`http://localhost:3001/api/stores/${editingStore.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                })
            } else {
                res = await fetch('http://localhost:3001/api/stores', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                })
            }

            if (res.ok) {
                closeModal()
                fetchStores()
            } else {
                const text = await res.text()
                try {
                    const json = JSON.parse(text)
                    alert(`Failed to save store: ${json.error || 'Unknown error'}`)
                } catch (e) {
                    alert(`Failed to save store (Server Error): ${text.substring(0, 200)}`)
                }
            }
        } catch (error) {
            console.error('Failed to save store', error)
            alert(`Failed to save store. Network/Client Error: ${error instanceof Error ? error.message : String(error)}`)
        }
    }

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Manage Stores</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-primary/20"
                >
                    <Plus className="w-5 h-5" /> Add Store
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-6 py-4 font-medium text-gray-500">Store</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Slug</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Coupons</th>
                            <th className="px-6 py-4 font-medium text-gray-500 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {loading ? (
                            <tr><td colSpan={4} className="text-center p-8">Loading...</td></tr>
                        ) : stores.length === 0 ? (
                            <tr><td colSpan={4} className="text-center p-8">No stores found. Add one!</td></tr>
                        ) : (
                            stores.map((store) => (
                                <tr key={store.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 p-1 flex items-center justify-center overflow-hidden">
                                                {store.logoUrl ? (
                                                    <img src={store.logoUrl} alt={store.name} className="w-full h-full object-contain" />
                                                ) : (
                                                    <span className="font-bold text-gray-400">{store.name[0]}</span>
                                                )}
                                            </div>
                                            <span className="font-medium">{store.name}</span>
                                            {store.isFeatured && <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">Featured</span>}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">{store.slug}</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-bold">
                                            {store._count?.coupons || 0}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <button onClick={() => handleEdit(store)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-primary">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => handleDelete(store.id)} className="p-2 hover:bg-red-100 rounded-lg text-gray-500 hover:text-red-500">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl w-full max-w-md relative shadow-2xl">
                        <button onClick={closeModal} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
                            <X className="w-5 h-5" />
                        </button>
                        <h2 className="text-2xl font-bold mb-6">{editingStore ? 'Edit Store' : 'Add New Store'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Store Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Store Logo URL</label>
                                <input
                                    type="url"
                                    value={formData.logoUrl}
                                    onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                    placeholder="https://example.com/logo.png"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Website URL</label>
                                <input
                                    type="url"
                                    value={formData.websiteUrl}
                                    onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                    placeholder="https://store.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Default Affiliate URL (Optional)</label>
                                <input
                                    type="url"
                                    value={formData.affiliateUrl}
                                    onChange={(e) => setFormData({ ...formData, affiliateUrl: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                    placeholder="https://shareasale.com/..."
                                />
                            </div>

                            {/* Checkboxes Section */}
                            <div className="space-y-3 pt-4 border-t dark:border-gray-700">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={formData.isFeatured}
                                        onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                                        className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
                                    />
                                    <span className="flex items-center gap-2 text-sm font-medium group-hover:text-blue-500 transition-colors">
                                        ⭐ Mark as Featured Store
                                        <span className="text-xs text-gray-400">(Shows in Featured Stores section)</span>
                                    </span>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={formData.isPartner}
                                        onChange={(e) => setFormData({ ...formData, isPartner: e.target.checked })}
                                        className="w-5 h-5 text-purple-500 rounded focus:ring-purple-500"
                                    />
                                    <span className="flex items-center gap-2 text-sm font-medium group-hover:text-purple-500 transition-colors">
                                        🤝 Mark as Partner
                                        <span className="text-xs text-gray-400">(Shows in Partners section)</span>
                                    </span>
                                </label>
                            </div>

                            {formData.logoUrl && (
                                <div className="flex justify-center p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                    <img src={formData.logoUrl} alt="Preview" className="h-16 object-contain" />
                                </div>
                            )}

                            <div className="flex justify-end gap-3 mt-6">
                                <button type="button" onClick={closeModal} className="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-lg">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg shadow-lg shadow-primary/20">
                                    {editingStore ? 'Save Changes' : 'Create Store'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
