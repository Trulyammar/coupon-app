"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                            C
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">
                            CouponMaster
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                            Home
                        </Link>
                        <Link href="/stores" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                            Stores
                        </Link>
                        <Link href="/categories" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                            Categories
                        </Link>
                        <Link href="/blog" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                            Blog
                        </Link>
                    </div>

                    {/* Search and Actions */}
                    <div className="hidden md:flex items-center space-x-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search stores..."
                                className="w-64 pl-10 pr-4 py-2 rounded-full bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                            />
                            <svg
                                className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>
                        <Link
                            href="/login"
                            className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
                        >
                            Sign In
                        </Link>
                        <Link
                            href="/register"
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-colors shadow-lg shadow-blue-600/20"
                        >
                            Join Free
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <svg
                            className="w-6 h-6 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white">
                    <div className="px-4 py-4 space-y-4">
                        <Link href="/" className="block text-gray-600 hover:text-blue-600 font-medium">
                            Home
                        </Link>
                        <Link href="/stores" className="block text-gray-600 hover:text-blue-600 font-medium">
                            Stores
                        </Link>
                        <Link href="/categories" className="block text-gray-600 hover:text-blue-600 font-medium">
                            Categories
                        </Link>
                        <Link href="/blog" className="block text-gray-600 hover:text-blue-600 font-medium">
                            Blog
                        </Link>
                        <div className="pt-4 border-t border-gray-100 space-y-4">
                            <Link href="/login" className="block text-center text-gray-600 font-medium">
                                Sign In
                            </Link>
                            <Link href="/register" className="block text-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium">
                                Join Free
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
