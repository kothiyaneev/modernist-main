'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'
import { NewArrivalProduct } from '@/data/new-arrivals'

const StockBadge = ({ count }: { count: number | undefined }) => {
    if (!count || count > 10) return null
    return (
        <div className={`
      absolute bottom-3 left-3 text-white text-[9px] tracking-widest uppercase px-2 py-1
      ${count <= 3 ? 'bg-red-500' : 'bg-amber-500'}
    `}>
            {count <= 3 ? `${count} left — almost gone` : `Only ${count} left`}
        </div>
    )
}

const JustDroppedCard = ({ product }: { product: NewArrivalProduct }) => {
    const [hovered, setIsHovered] = useState(false)
    const [selectedSize, setSelectedSize] = useState<string | null>(null)

    // Safe date parsing
    const droppedDate = new Date(product.droppedAt)
    const timeAgo = !isNaN(droppedDate.getTime())
        ? formatDistanceToNow(droppedDate, { addSuffix: true })
        : 'recently'

    const isVeryNew = !isNaN(droppedDate.getTime()) && (Date.now() - droppedDate.getTime()) < 1000 * 60 * 60 * 48 // < 48hrs

    return (
        <motion.div
            className="relative overflow-hidden group cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsHovered(false); setSelectedSize(null) }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            {/* Image container */}
            <div className="relative aspect-[3/4] bg-[#f5f5f3] overflow-hidden">

                {/* Primary image */}
                <motion.div
                    className="absolute inset-0"
                    animate={{ opacity: hovered && product.images[1] ? 0 : 1 }}
                    transition={{ duration: 0.4 }}
                >
                    <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                </motion.div>

                {/* Hover image */}
                {product.images[1] && (
                    <motion.div
                        className="absolute inset-0"
                        animate={{ opacity: hovered ? 1 : 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <Image src={product.images[1]} alt="" fill className="object-cover" />
                    </motion.div>
                )}

                {/* NEW badge with pulse for very new items */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 bg-[#0a0a0a] px-2.5 py-1">
                    {isVeryNew && (
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    )}
                    <span className="text-white text-[9px] tracking-widest uppercase">New</span>
                </div>

                {/* Stock badge */}
                <StockBadge count={product.stockCount} />

                {/* Wishlist */}
                <button className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>

                {/* Hover overlay */}
                <motion.div
                    className="absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-sm p-4"
                    initial={{ y: '100%' }}
                    animate={{ y: hovered ? 0 : '100%' }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                >
                    {/* Size quick select */}
                    <div className="flex gap-1.5 flex-wrap mb-3">
                        {product.sizes.map(size => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`text-[9px] px-2.5 py-1 border transition-all ${selectedSize === size
                                        ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                                        : 'border-[#0a0a0a]/20 hover:border-[#0a0a0a]'
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>

                    {/* Quick View + Add to Cart */}
                    <div className="flex gap-2">
                        <Link
                            href={product.href || `#`}
                            className="flex-1 text-center text-[9px] tracking-widest uppercase border border-[#0a0a0a]/20 py-2 hover:border-[#0a0a0a] transition-colors"
                        >
                            Quick View
                        </Link>
                        {selectedSize && (
                            <motion.button
                                className="flex-1 text-[9px] tracking-widest uppercase bg-[#0a0a0a] text-white py-2"
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                + Bag
                            </motion.button>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Product info below image */}
            <div className="pt-4 pb-2">
                <div className="flex items-start justify-between mb-1">
                    <div>
                        <p className="font-serif text-sm text-[#0a0a0a]">{product.name}</p>
                        <p className="text-[9px] text-[#0a0a0a]/30 tracking-wider mt-0.5 uppercase">
                            {product.fabric}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-[#0a0a0a]">${product.price}</p>
                        {product.originalPrice && (
                            <p className="text-xs text-[#0a0a0a]/30 line-through">${product.originalPrice}</p>
                        )}
                    </div>
                </div>

                {/* Drop time ago */}
                <p className="text-[9px] text-[#0a0a0a]/30 tracking-wider">
                    Dropped {timeAgo}
                </p>
            </div>
        </motion.div>
    )
}

export const JustDropped = ({ products }: { products: NewArrivalProduct[] }) => {
    // Only show products dropped in last 7 days
    const newProducts = products.filter(p => {
        const droppedDate = new Date(p.droppedAt)
        if (isNaN(droppedDate.getTime())) return false
        const daysDiff = (Date.now() - droppedDate.getTime()) / (1000 * 60 * 60 * 24)
        return daysDiff <= 7
    })

    return (
        <section id="just-dropped" className="py-20 px-8">
            <div className="max-w-screen-xl mx-auto">

                {/* Section header */}
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <p className="text-[#0a0a0a]/30 text-[9px] tracking-[0.4em] uppercase mb-2">
                            This Week
                        </p>
                        <h2 className="font-serif text-4xl text-[#0a0a0a]">Just Dropped</h2>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#0a0a0a] rounded-full animate-pulse" />
                        <p className="text-[9px] tracking-widest uppercase text-[#0a0a0a]/50">
                            {newProducts.length} new pieces
                        </p>
                    </div>
                </div>

                {/* Gutterless grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
                    {newProducts.map(product => (
                        <JustDroppedCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    )
}
