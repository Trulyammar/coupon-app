"use client"

import { useState, useEffect } from 'react'
import { Save, Globe, Mail, Lock, Bell, Palette, Image as ImageIcon, Loader2 } from 'lucide-react'

interface Settings {
    id?: number
    logoUrl?: string
    logoText?: string
    primaryColor?: string
    secondaryColor?: string
    footerText?: string
    headerLinks?: any
    footerLinks?: any
}

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('general')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [settings, setSettings] = useState<Settings>({
        logoText: 'CouponMaster',
        primaryColor: '#2563EB',
        secondaryColor: '#8b5cf6',
        footerText: '© 2024 CouponMaster. All rights reserved.',
    })

    useEffect(() => {
        fetchSettings()
    }, [])

    const fetchSettings = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/settings')
            const data = await res.json()
            setSettings(data)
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
                body: JSON.stringify(settings)
            })
            if (res.ok) {
                alert('Settings saved successfully!')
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

    const updateSetting = (key: keyof Settings, value: any) => {
        setSettings(prev => ({ ...prev, [key]: value }))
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
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
                    <p className="text-gray-500 mt-1">Manage your site configuration</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed"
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
                {/* Sidebar Navigation */}
                <div className="w-full lg:w-64 flex-shrink-0">
                    <nav className="space-y-1">
                        {[
                            { id: 'general', name: 'General', icon: Globe },
                            { id: 'appearance', name: 'Appearance', icon: Palette },
                            { id: 'email', name: 'Email', icon: Mail },
                            { id: 'security', name: 'Security', icon: Lock },
                            { id: 'notifications', name: 'Notifications', icon: Bell },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition ${activeTab === item.id
                                    ? 'bg-primary text-white shadow-md'
                                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                                    }`}
                            >
                                <item.icon className="w-4 h-4" />
                                {item.name}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content Area */}
                <div className="flex-grow space-y-6">
                    {/* General Settings */}
                    {activeTab === 'general' && (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                            <h2 className="text-xl font-semibold mb-4">General Information</h2>

                            <div className="grid gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Site Name
                                    </label>
                                    <input
                                        type="text"
                                        value={settings.logoText || ''}
                                        onChange={(e) => updateSetting('logoText', e.target.value)}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Footer Text
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={settings.footerText || ''}
                                        onChange={(e) => updateSetting('footerText', e.target.value)}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Appearance Settings */}
                    {activeTab === 'appearance' && (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                            <h2 className="text-xl font-semibold mb-4">Appearance</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Logo URL
                                    </label>
                                    <div className="flex items-center gap-4">
                                        <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden">
                                            {settings.logoUrl ? (
                                                <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                                            ) : (
                                                <ImageIcon className="w-8 h-8 text-gray-400" />
                                            )}
                                        </div>
                                        <div className="flex-grow">
                                            <input
                                                type="url"
                                                value={settings.logoUrl || ''}
                                                onChange={(e) => updateSetting('logoUrl', e.target.value)}
                                                placeholder="https://example.com/logo.png"
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Primary Color
                                    </label>
                                    <div className="flex gap-3 items-center">
                                        {['#2563EB', '#7C3AED', '#DB2777', '#059669', '#D97706'].map((color) => (
                                            <button
                                                key={color}
                                                onClick={() => updateSetting('primaryColor', color)}
                                                className={`w-10 h-10 rounded-full border-4 shadow-sm transition ${settings.primaryColor === color
                                                        ? 'border-white ring-2 ring-gray-400 scale-110'
                                                        : 'border-white hover:scale-105'
                                                    }`}
                                                style={{ backgroundColor: color }}
                                            />
                                        ))}
                                        <input
                                            type="color"
                                            value={settings.primaryColor || '#2563EB'}
                                            onChange={(e) => updateSetting('primaryColor', e.target.value)}
                                            className="h-10 w-10 rounded cursor-pointer border-2 border-gray-300"
                                        />
                                        <span className="ml-2 text-sm font-mono text-gray-600 dark:text-gray-400">
                                            {settings.primaryColor}
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Secondary Color
                                    </label>
                                    <div className="flex gap-3 items-center">
                                        {['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'].map((color) => (
                                            <button
                                                key={color}
                                                onClick={() => updateSetting('secondaryColor', color)}
                                                className={`w-10 h-10 rounded-full border-4 shadow-sm transition ${settings.secondaryColor === color
                                                        ? 'border-white ring-2 ring-gray-400 scale-110'
                                                        : 'border-white hover:scale-105'
                                                    }`}
                                                style={{ backgroundColor: color }}
                                            />
                                        ))}
                                        <input
                                            type="color"
                                            value={settings.secondaryColor || '#8b5cf6'}
                                            onChange={(e) => updateSetting('secondaryColor', e.target.value)}
                                            className="h-10 w-10 rounded cursor-pointer border-2 border-gray-300"
                                        />
                                        <span className="ml-2 text-sm font-mono text-gray-600 dark:text-gray-400">
                                            {settings.secondaryColor}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Email Settings */}
                    {activeTab === 'email' && (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                            <h2 className="text-xl font-semibold mb-4">Email Configuration</h2>
                            <p className="text-gray-500">Email settings coming soon...</p>
                        </div>
                    )}

                    {/* Security Settings */}
                    {activeTab === 'security' && (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                            <h2 className="text-xl font-semibold mb-4">Security Settings</h2>
                            <p className="text-gray-500">Security settings coming soon...</p>
                        </div>
                    )}

                    {/* Notifications Settings */}
                    {activeTab === 'notifications' && (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                            <h2 className="text-xl font-semibold mb-4">Notification Preferences</h2>
                            <p className="text-gray-500">Notification settings coming soon...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
