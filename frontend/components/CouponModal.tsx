"use client"

import { X, Copy, CheckCircle, ExternalLink } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Coupon {
    id: string
    title: string
    description: string
    code?: string
    storeName: string
    storeLogo?: string
    affiliateUrl: string
}

interface CouponModalProps {
    coupon: Coupon
    isOpen: boolean
    onClose: () => void
}

export default function CouponModal({ coupon, isOpen, onClose }: CouponModalProps) {
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    const handleCopy = () => {
        navigator.clipboard.writeText(coupon.code || '')
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const handleGoToStore = () => {
        // Just close the modal - the affiliate URL is already open in another tab
        onClose()
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            {/* Backdrop with blur */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
                {/* Decorative Header Background */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-primary via-purple-600 to-pink-600 opacity-10" />

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-white/50 dark:bg-black/50 hover:bg-white dark:hover:bg-black rounded-full backdrop-blur-md transition-all z-10"
                >
                    <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </button>

                <div className="relative pt-12 px-8 pb-8 flex flex-col items-center text-center space-y-6">
                    {/* Store Logo */}
                    <div className="w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center p-2 border-4 border-white dark:border-gray-800 relative z-10">
                        {coupon.storeLogo ? (
                            <img src={coupon.storeLogo} alt={coupon.storeName} className="w-full h-full object-contain" />
                        ) : (
                            <span className="text-3xl font-bold text-gray-300">{coupon.storeName?.[0] || '?'}</span>
                        )}
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                            {coupon.title}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">
                            {coupon.description}
                        </p>
                    </div>

                    {/* Code Section */}
                    <div className="w-full space-y-4">
                        <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Copy this code and use at checkout</div>

                        <div
                            onClick={handleCopy}
                            className="group relative w-full bg-gray-50 dark:bg-gray-800 border-2 border-dashed border-primary/30 hover:border-primary rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:bg-primary/5"
                        >
                            <div className="text-3xl font-mono font-bold text-primary tracking-widest">
                                {coupon.code || 'NO CODE NEEDED'}
                            </div>

                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl">
                                <span className="text-lg font-bold text-primary flex items-center gap-2">
                                    {copied ? <CheckCircle className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                                    {copied ? 'Copied!' : 'Click to Copy'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="w-full pt-4">
                        <button
                            onClick={handleGoToStore}
                            className="w-full py-4 px-6 bg-gradient-to-r from-primary to-purple-600 text-white font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            <span>Continue Shopping at {coupon.storeName}</span>
                            <ExternalLink className="w-5 h-5" />
                        </button>
                        <p className="mt-4 text-xs text-gray-400">
                            * The store is already open in another tab. Use the code there!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
