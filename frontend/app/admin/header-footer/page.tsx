"use client"

import { useState, useEffect } from 'react'
import { Layout, Menu, Plus, Trash2, Move, Save, Loader2 } from 'lucide-react'

interface HeaderLink {
    label: string
    url: string
}

interface FooterColumn {
    title: string
    links: { label: string; url: string }[]
}

export default function HeaderFooterManagement() {
    const [activeTab, setActiveTab] = useState('header')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [headerLinks, setHeaderLinks] = useState<HeaderLink[]>([])
    const [footerLinks, setFooterLinks] = useState<FooterColumn[]>([])

    useEffect(() => {
        fetchSettings()
    }, [])

    const fetchSettings = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/settings')
            const data = await res.json()

            // Parse JSON strings if they exist
            const parsedHeaderLinks = data.headerLinks ?
                (typeof data.headerLinks === 'string' ? JSON.parse(data.headerLinks) : data.headerLinks) :
                [
                    { label: 'Home', url: '/' },
                    { label: 'Stores', url: '/stores' },
                    { label: 'Categories', url: '/categories' },
                ]

            const parsedFooterLinks = data.footerLinks ?
                (typeof data.footerLinks === 'string' ? JSON.parse(data.footerLinks) : data.footerLinks) :
                [
                    {
                        title: 'Quick Links',
                        links: [
                            { label: 'About Us', url: '/about' },
                            { label: 'Contact', url: '/contact' },
                        ]
                    }
                ]

            setHeaderLinks(parsedHeaderLinks)
            setFooterLinks(parsedFooterLinks)
        } catch (error) {
            console.error('Failed to fetch settings', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async () => {
        setSaving(true)
        try {
            const res = await fetch('http://localhost:3001/api/settings', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    headerLinks: JSON.stringify(headerLinks),
                    footerLinks: JSON.stringify(footerLinks)
                })
            })
            if (res.ok) {
                alert('Navigation settings saved successfully!')
            } else {
                alert('Failed to save settings')
            }
        } catch (error) {
            console.error('Failed to save settings', error)
            alert('Failed to save settings')
        } finally {
            setSaving(false)
        }
    }

    // Header Link Functions
    const addHeaderLink = () => {
        setHeaderLinks([...headerLinks, { label: 'New Link', url: '/' }])
    }

    const updateHeaderLink = (index: number, field: 'label' | 'url', value: string) => {
        const updated = [...headerLinks]
        updated[index][field] = value
        setHeaderLinks(updated)
    }

    const removeHeaderLink = (index: number) => {
        setHeaderLinks(headerLinks.filter((_, i) => i !== index))
    }

    // Footer Link Functions
    const addFooterColumn = () => {
        setFooterLinks([...footerLinks, { title: 'New Column', links: [] }])
    }

    const updateFooterColumnTitle = (columnIndex: number, title: string) => {
        const updated = [...footerLinks]
        updated[columnIndex].title = title
        setFooterLinks(updated)
    }

    const addFooterLink = (columnIndex: number) => {
        const updated = [...footerLinks]
        updated[columnIndex].links.push({ label: 'New Link', url: '/' })
        setFooterLinks(updated)
    }

    const updateFooterLink = (columnIndex: number, linkIndex: number, field: 'label' | 'url', value: string) => {
        const updated = [...footerLinks]
        updated[columnIndex].links[linkIndex][field] = value
        setFooterLinks(updated)
    }

    const removeFooterLink = (columnIndex: number, linkIndex: number) => {
        const updated = [...footerLinks]
        updated[columnIndex].links = updated[columnIndex].links.filter((_, i) => i !== linkIndex)
        setFooterLinks(updated)
    }

    const removeFooterColumn = (columnIndex: number) => {
        setFooterLinks(footerLinks.filter((_, i) => i !== columnIndex))
    }

    if (loading) {
        return (
            <div className="p-8 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Header & Footer</h1>
                    <p className="text-gray-500 mt-1">Manage site navigation and footer content</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition shadow-lg shadow-primary/25 disabled:opacity-50"
                >
                    {saving ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="w-4 h-4" />
                            Save Changes
                        </>
                    )}
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar */}
                <div className="w-full lg:w-64 flex-shrink-0">
                    <nav className="space-y-1">
                        <button
                            onClick={() => setActiveTab('header')}
                            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition ${activeTab === 'header'
                                ? 'bg-primary text-white shadow-md'
                                : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                                }`}
                        >
                            <Layout className="w-4 h-4" />
                            Header Navigation
                        </button>
                        <button
                            onClick={() => setActiveTab('footer')}
                            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition ${activeTab === 'footer'
                                ? 'bg-primary text-white shadow-md'
                                : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                                }`}
                        >
                            <Menu className="w-4 h-4" />
                            Footer Content
                        </button>
                    </nav>
                </div>

                {/* Content */}
                <div className="flex-grow">
                    {activeTab === 'header' && (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-semibold">Header Links</h2>
                                <button
                                    onClick={addHeaderLink}
                                    className="flex items-center gap-2 text-sm text-primary font-medium hover:text-blue-700 transition"
                                >
                                    <Plus className="w-4 h-4" />
                                    Add Link
                                </button>
                            </div>

                            <div className="space-y-3">
                                {headerLinks.map((link, index) => (
                                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700 group">
                                        <div className="cursor-move text-gray-400 hover:text-gray-600">
                                            <Move className="w-4 h-4" />
                                        </div>
                                        <div className="flex-grow grid grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                value={link.label}
                                                onChange={(e) => updateHeaderLink(index, 'label', e.target.value)}
                                                placeholder="Link Label"
                                                className="px-3 py-1.5 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-primary/20"
                                            />
                                            <input
                                                type="text"
                                                value={link.url}
                                                onChange={(e) => updateHeaderLink(index, 'url', e.target.value)}
                                                placeholder="/path"
                                                className="px-3 py-1.5 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-500 focus:ring-2 focus:ring-primary/20"
                                            />
                                        </div>
                                        <button
                                            onClick={() => removeHeaderLink(index)}
                                            className="text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                {headerLinks.length === 0 && (
                                    <p className="text-center text-gray-500 py-8">No header links. Add one to get started!</p>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'footer' && (
                        <div className="space-y-6">
                            {footerLinks.map((column, columnIndex) => (
                                <div key={columnIndex} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <input
                                            type="text"
                                            value={column.title}
                                            onChange={(e) => updateFooterColumnTitle(columnIndex, e.target.value)}
                                            className="font-semibold bg-transparent border-none focus:ring-0 p-0 text-lg focus:outline-none focus:border-b-2 focus:border-primary"
                                        />
                                        <button
                                            onClick={() => removeFooterColumn(columnIndex)}
                                            className="text-sm text-red-600 hover:text-red-700 transition"
                                        >
                                            Remove Column
                                        </button>
                                    </div>

                                    <div className="space-y-3 pl-4 border-l-2 border-gray-100 dark:border-gray-700">
                                        {column.links.map((link, linkIndex) => (
                                            <div key={linkIndex} className="flex items-center gap-4">
                                                <input
                                                    type="text"
                                                    value={link.label}
                                                    onChange={(e) => updateFooterLink(columnIndex, linkIndex, 'label', e.target.value)}
                                                    placeholder="Link Label"
                                                    className="flex-grow px-3 py-1.5 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-primary/20"
                                                />
                                                <input
                                                    type="text"
                                                    value={link.url}
                                                    onChange={(e) => updateFooterLink(columnIndex, linkIndex, 'url', e.target.value)}
                                                    placeholder="/path"
                                                    className="flex-grow px-3 py-1.5 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-500 focus:ring-2 focus:ring-primary/20"
                                                />
                                                <button
                                                    onClick={() => removeFooterLink(columnIndex, linkIndex)}
                                                    className="text-gray-400 hover:text-red-600 transition"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                        <button
                                            onClick={() => addFooterLink(columnIndex)}
                                            className="flex items-center gap-2 text-sm text-primary font-medium hover:text-blue-700 mt-2 transition"
                                        >
                                            <Plus className="w-3 h-3" />
                                            Add Link
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <button
                                onClick={addFooterColumn}
                                className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl text-gray-500 hover:border-primary hover:text-primary transition flex items-center justify-center gap-2 font-medium"
                            >
                                <Plus className="w-5 h-5" />
                                Add Footer Column
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
