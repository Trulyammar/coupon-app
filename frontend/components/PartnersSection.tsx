"use client"

import { Users, ChevronRight } from 'lucide-react'

interface Store {
    id: number
    name: string
    slug: string
    logoUrl: string
    description?: string
}

interface PartnersSectionProps {
    partners: Store[]
}

export default function PartnersSection({ partners }: PartnersSectionProps) {
    if (partners.length === 0) return null

    return (
        <section>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-2xl">
                        <Users className="w-7 h-7 text-white" />
                    </span>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
                        Our Trusted Partners
                    </span>
                </h2>
                <a
                    href="/partners"
                    className="flex items-center gap-1 text-primary hover:gap-2 transition-all font-semibold"
                >
                    View All <ChevronRight className="w-5 h-5" />
                </a>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {partners.slice(0, 12).map((partner) => (
                    <a
                        key={partner.id}
                        href={`/store/${partner.slug}`}
                        className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 border-2 border-gray-100 dark:border-gray-700 hover:border-primary transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                    >
                        <div className="aspect-square flex items-center justify-center">
                            {partner.logoUrl ? (
                                <img
                                    src={partner.logoUrl}
                                    alt={partner.name}
                                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                                />
                            ) : (
                                <span className="text-4xl font-bold text-gray-300 group-hover:text-primary transition-colors">
                                    {partner.name[0]}
                                </span>
                            )}
                        </div>
                        <div className="mt-3 text-center">
                            <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 group-hover:text-primary transition-colors line-clamp-1">
                                {partner.name}
                            </p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    )
}
