'use client'
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ProductWall, WallProduct } from '@/components/sections/ProductWall'
import { NewArrivalProduct } from '@/data/new-arrivals'

const FILTER_TABS = ['All', 'This Week', 'This Month', 'Men', 'Women', 'On Sale']

export const NewArrivalsGrid = ({ products }: { products: NewArrivalProduct[] }) => {
    const [activeTab, setActiveTab] = useState('All')

    const filtered = useMemo(() => {
        const now = Date.now()
        const week = 7 * 24 * 60 * 60 * 1000
        const month = 30 * 24 * 60 * 60 * 1000

        switch (activeTab) {
            case 'This Week':
                return products.filter(p => now - new Date(p.createdAt).getTime() < week)
            case 'This Month':
                return products.filter(p => now - new Date(p.createdAt).getTime() < month)
            case 'Men':
                return products.filter(p => p.gender === 'men')
            case 'Women':
                return products.filter(p => p.gender === 'women')
            case 'On Sale':
                return products.filter(p => p.onSale)
            default:
                return products
        }
    }, [products, activeTab])

    // Map to WallProduct format required by ProductWall
    const wallItems: WallProduct[] = filtered.map(p => ({
        id: typeof p.id === 'string' ? parseInt(p.id) : p.id, // Ensure ID handles string/number if needed, though Product usually number
        name: p.name,
        price: p.price,
        originalPrice: p.originalPrice,
        image: p.images[0],
        hoverImage: p.images[1],
        badge: p.isNew ? 'NEW' : (p.onSale ? 'SALE' : undefined),
        href: p.href || `/product/${p.id}`,
        sizes: p.sizes
    }))

    return (
        <section className="pt-16">
            {/* Section header */}
            <div className="px-8 mb-8">
                <div className="flex items-center justify-between">
                    <h2 className="font-serif text-3xl text-[#0a0a0a]">All New Arrivals</h2>
                    <p className="text-xs text-[#0a0a0a]/40 tracking-wider">{filtered.length} pieces</p>
                </div>
            </div>

            {/* Filter tabs */}
            <div className="px-8 mb-0">
                <div className="flex gap-0 border-b border-[#0a0a0a]/10 overflow-x-auto">
                    {FILTER_TABS.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`
                text-[9px] tracking-[0.25em] uppercase py-4 px-6 border-b-2 whitespace-nowrap transition-all
                ${activeTab === tab
                                    ? 'border-[#0a0a0a] text-[#0a0a0a]'
                                    : 'border-transparent text-[#0a0a0a]/40 hover:text-[#0a0a0a]'
                                }
              `}
                        >
                            {tab}
                            {tab === 'This Week' && (
                                <span className="ml-2 bg-[#0a0a0a] text-white text-[8px] px-1.5 py-0.5">
                                    {products.filter(p => Date.now() - new Date(p.createdAt).getTime() < 7 * 24 * 60 * 60 * 1000).length}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Gutterless product grid */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {/* Note: ProductWall internally handles the layout */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full">
                        {wallItems.map((item) => (
                            // map WallProduct back to ProductCard logic if needed, 
                            // or just use ProductWall if it exports single items.
                            // Actually ProductWall takes `items` and renders grid.
                            null
                        ))}
                    </div>
                    <ProductWall items={wallItems} columns={4} />
                </motion.div>
            </AnimatePresence>
        </section>
    )
}
