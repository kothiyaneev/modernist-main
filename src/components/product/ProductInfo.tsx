'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Minus, Plus, ShoppingBag, Heart, Share2, Ruler } from 'lucide-react'
import { Product } from '@/data/products'
import { useCartStore } from '@/store/cartStore'
import { useWishlist } from '@/context/WishlistContext'
import { toast } from 'sonner'
import { SizeRecommender } from '@/components/features/SizeRecommender'

interface ProductInfoProps {
    product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
    const [selectedSize, setSelectedSize] = useState<string>('')
    const [selectedColor, setSelectedColor] = useState<string>(product.colors ? product.colors[0] : '')
    const [quantity, setQuantity] = useState(1)
    const [isSizeChartOpen, setIsSizeChartOpen] = useState(false)

    const addToCart = useCartStore((state) => state.addToCart)
    const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist()
    const isWishlisted = isInWishlist(product.id)

    const handleAddToCart = () => {
        if (!selectedSize) {
            toast.error('Please select a size')
            return
        }
        const cartItem = {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            size: selectedSize,
            color: selectedColor,
            quantity,
        }
        addToCart(cartItem)
        toast.success('Added to bag', {
            description: `${product.name} - ${selectedSize}`,
            action: {
                label: 'View Cart',
                onClick: () => window.location.href = '/cart'
            }
        })
    }

    const handleWishlist = () => {
        if (isWishlisted) {
            removeFromWishlist(product.id)
        } else {
            addToWishlist({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0]
            })
        }
    }

    return (
        <div className="flex flex-col gap-6">
            {/* Title & Price */}
            <div>
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-serif text-[#0a0a0a] mb-2">{product.name}</h1>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex text-[#0a0a0a]">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} strokeWidth={1} />
                                ))}
                            </div>
                            <span className="text-xs text-[#0a0a0a]/50 underline underline-offset-2">{product.reviews} Reviews</span>
                        </div>
                    </div>
                    <button onClick={handleWishlist} className="p-2 -mr-2 text-[#0a0a0a] hover:bg-gray-50 rounded-full transition-colors">
                        <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} strokeWidth={1.5} />
                    </button>
                </div>
                <p className="text-xl font-medium text-[#0a0a0a]">${product.price.toFixed(2)}</p>
            </div>

            <hr className="border-[#0a0a0a]/10" />

            {/* Color Selection */}
            {product.colors && (
                <div>
                    <p className="text-xs tracking-widest uppercase mb-3">Color: <span className="text-[#0a0a0a]/50">{selectedColor}</span></p>
                    <div className="flex gap-3">
                        {product.colors.map((color) => (
                            <button
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${selectedColor === color ? 'border-[#0a0a0a] scale-110' : 'border-transparent hover:scale-105'
                                    }`}
                            >
                                <div
                                    className="w-8 h-8 rounded-full border border-[#0a0a0a]/10"
                                    style={{ backgroundColor: color.toLowerCase() }} // Ensure valid CSS color or map names
                                />
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Size Selection */}
            <div>
                <div className="flex justify-between items-center mb-3">
                    <p className="text-xs tracking-widest uppercase">Size: <span className="text-[#0a0a0a]/50">{selectedSize || 'Select'}</span></p>
                    <div className="flex items-center gap-4">
                        <SizeRecommender gender={product.category === 'Men' ? 'men' : 'women'} />
                        <button
                            onClick={() => setIsSizeChartOpen(true)}
                            className="text-xs text-[#0a0a0a]/50 underline underline-offset-2 hover:text-[#0a0a0a] flex items-center gap-1"
                        >
                            <Ruler size={12} /> Size Guide
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                    {product.sizes.map((size) => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`h-12 border flex items-center justify-center text-sm font-medium transition-all ${selectedSize === size
                                    ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white'
                                    : 'border-[#0a0a0a]/20 text-[#0a0a0a] hover:border-[#0a0a0a]'
                                }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex gap-4 pt-4">
                <div className="flex items-center border border-[#0a0a0a]/20 h-14 w-32 px-4 justify-between">
                    <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-full flex items-center justify-center hover:bg-gray-50"
                    >
                        <Minus size={16} />
                    </button>
                    <span className="font-medium">{quantity}</span>
                    <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-full flex items-center justify-center hover:bg-gray-50"
                    >
                        <Plus size={16} />
                    </button>
                </div>
                <button
                    onClick={handleAddToCart}
                    className="flex-1 h-14 bg-[#0a0a0a] text-white font-medium tracking-widest uppercase flex items-center justify-center gap-3 hover:bg-[#0a0a0a]/90 transition-colors"
                >
                    <ShoppingBag size={18} /> Add to Bag
                </button>
            </div>

            {/* Accordions for Details */}
            <div className="mt-8 space-y-4">
                <details className="group border-t border-[#0a0a0a]/10">
                    <summary className="flex justify-between items-center py-4 cursor-pointer list-none font-medium text-sm">
                        Description
                        <span className="transition group-open:rotate-180"><Plus size={16} /></span>
                    </summary>
                    <div className="text-[#0a0a0a]/70 text-sm leading-relaxed pb-4 animate-in fade-in slide-in-from-top-1">
                        {product.description}
                    </div>
                </details>
                <details className="group border-t border-[#0a0a0a]/10">
                    <summary className="flex justify-between items-center py-4 cursor-pointer list-none font-medium text-sm">
                        Material & Care
                        <span className="transition group-open:rotate-180"><Plus size={16} /></span>
                    </summary>
                    <div className="text-[#0a0a0a]/70 text-sm leading-relaxed pb-4 animate-in fade-in slide-in-from-top-1">
                        <p>{product.material}</p>
                        <p className="mt-2">Machine wash cold. Do not bleach. Tumble dry low.</p>
                    </div>
                </details>
                <details className="group border-t border-b border-[#0a0a0a]/10">
                    <summary className="flex justify-between items-center py-4 cursor-pointer list-none font-medium text-sm">
                        Shipping & Returns
                        <span className="transition group-open:rotate-180"><Plus size={16} /></span>
                    </summary>
                    <div className="text-[#0a0a0a]/70 text-sm leading-relaxed pb-4 animate-in fade-in slide-in-from-top-1">
                        <p>Free shipping on orders over $50. Returns accepted within 30 days of delivery.</p>
                    </div>
                </details>
            </div>

        </div>
    )
}
