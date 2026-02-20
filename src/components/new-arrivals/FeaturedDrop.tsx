'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FeaturedProduct } from '@/data/new-arrivals'

export const FeaturedDrop = ({ product }: { product: FeaturedProduct }) => {
    const [activeImage, setActiveImage] = useState(0)
    const [selectedSize, setSelectedSize] = useState<string | null>(null)

    // Mock availability for sizes since our data is simple string[]
    const sizesWithAvailability = product.sizes.map(size => ({
        size,
        available: size !== 'L' // Mock: L is out of stock for demo
    }))

    return (
        <section className="py-16 px-8 bg-[#fafaf8]">
            <div className="max-w-screen-xl mx-auto">

                {/* Header */}
                <div className="flex items-center gap-4 mb-12">
                    <div className="h-px flex-1 bg-[#0a0a0a]/10" />
                    <p className="text-[9px] tracking-[0.4em] uppercase text-[#0a0a0a]/40">
                        Drop Highlight
                    </p>
                    <div className="h-px flex-1 bg-[#0a0a0a]/10" />
                </div>

                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Left: Images */}
                    <div className="lg:w-3/5">
                        {/* Main image */}
                        <div className="relative aspect-[4/5] bg-[#f0f0ee] mb-4 overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeImage}
                                    className="absolute inset-0"
                                    initial={{ opacity: 0, scale: 1.03 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <Image src={product.images[activeImage]} alt={product.name} fill className="object-cover" />
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Thumbnail strip */}
                        <div className="flex gap-2">
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveImage(i)}
                                    className={`relative w-20 h-24 overflow-hidden border-2 transition-all ${activeImage === i ? 'border-[#0a0a0a]' : 'border-transparent opacity-50'
                                        }`}
                                >
                                    <Image src={img} alt="" fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Product details */}
                    <div className="lg:w-2/5">
                        <div className="inline-flex items-center gap-2 mb-6">
                            <div className="w-1.5 h-1.5 bg-[#0a0a0a] rounded-full animate-pulse" />
                            <p className="text-[9px] tracking-[0.3em] uppercase text-[#0a0a0a]/50">
                                Drop Highlight · Limited Stock
                            </p>
                        </div>

                        <h2 className="font-serif text-4xl text-[#0a0a0a] mb-2">{product.name}</h2>
                        <p className="text-[#0a0a0a]/40 text-xs tracking-wider mb-6 uppercase">{product.fabric}</p>

                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-2xl text-[#0a0a0a]">${product.price}</span>
                            {product.originalPrice && (
                                <>
                                    <span className="text-lg text-[#0a0a0a]/30 line-through">${product.originalPrice}</span>
                                    <span className="text-sm text-red-500">
                                        -{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Stock meter */}
                        <div className="mb-8">
                            <div className="flex justify-between mb-2">
                                <p className="text-[9px] tracking-wider uppercase text-[#0a0a0a]/50">
                                    Stock remaining
                                </p>
                                <p className="text-[9px] tracking-wider text-amber-600">
                                    {product.stockCount} pieces left
                                </p>
                            </div>
                            <div className="h-px bg-[#0a0a0a]/10 relative">
                                <motion.div
                                    className="h-px bg-amber-500 absolute left-0 top-0"
                                    initial={{ width: '100%' }}
                                    animate={{ width: `${((product.stockCount || 0) / (product.totalStock || 10)) * 100}%` }}
                                    transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
                                />
                            </div>
                        </div>

                        {/* Size selection */}
                        <div className="mb-8">
                            <div className="flex justify-between mb-3">
                                <p className="text-xs tracking-widest uppercase">Size</p>
                                <button className="text-xs text-[#0a0a0a]/40 underline underline-offset-2">Guide</button>
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                {sizesWithAvailability.map(({ size, available }) => (
                                    <button
                                        key={size}
                                        disabled={!available}
                                        onClick={() => setSelectedSize(available ? size : null)}
                                        className={`w-14 h-14 text-xs border transition-all ${!available
                                            ? 'border-[#0a0a0a]/10 text-[#0a0a0a]/20 cursor-not-allowed relative overflow-hidden'
                                            : selectedSize === size
                                                ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                                                : 'border-[#0a0a0a]/20 hover:border-[#0a0a0a]'
                                            }`}
                                    >
                                        {size}
                                        {!available && (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-full h-px bg-[#0a0a0a]/20 rotate-45" />
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <motion.button
                                whileTap={{ scale: 0.99 }}
                                className="w-full bg-[#0a0a0a] text-white text-[10px] tracking-widest uppercase py-5 hover:bg-[#0a0a0a]/80 transition-colors"
                                disabled={!selectedSize}
                                style={{ opacity: selectedSize ? 1 : 0.5 }}
                            >
                                {selectedSize ? '+ Add to Bag' : 'Select Size'}
                            </motion.button>
                            <Link
                                href={product.href || '#'}
                                className="w-full text-center border border-[#0a0a0a]/20 text-[10px] tracking-widest uppercase py-5 hover:border-[#0a0a0a] transition-colors"
                            >
                                View Full Details →
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
