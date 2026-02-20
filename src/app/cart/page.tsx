'use client'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, Heart, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useWishlist } from '@/context/WishlistContext'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import AnnouncementBar from '@/components/AnnouncementBar'
import { CartItem } from '@/store/cartStore'

const FREE_SHIPPING_THRESHOLD = 50

const VALID_CODES: Record<string, number> = {
    'MODERNIST15': 15,
    'WELCOME10': 10,
    'SUMMER20': 20,
}

export default function CartPage() {
    // Migrated to Zustand store
    const { items: cart, updateQuantity, removeItem, clearCart, total: subtotal } = useCartStore()
    const { addToWishlist } = useWishlist() // Keep wishlist context for now

    // Promo code state
    const [promoCode, setPromoCode] = useState('')
    const [discountDetails, setDiscountDetails] = useState<{ code: string, percent: number } | null>(null)
    const [promoError, setPromoError] = useState('')

    // Client-side hydration check to prevent mismatch
    const [isClient, setIsClient] = useState(false)
    useEffect(() => { setIsClient(true) }, [])

    const discountAmount = discountDetails ? (subtotal * discountDetails.percent / 100) : 0
    const total = subtotal - discountAmount

    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
    const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

    const handleApplyPromo = () => {
        const code = promoCode.toUpperCase().trim()
        if (!code) return

        if (VALID_CODES[code]) {
            setDiscountDetails({ code, percent: VALID_CODES[code] })
            setPromoError('')
            toast.success(`${VALID_CODES[code]}% discount applied!`)
        } else {
            setPromoError('Invalid promo code')
            setDiscountDetails(null)
            toast.error('Invalid promo code')
        }
    }

    const moveToWishlist = (item: CartItem) => {
        addToWishlist({
            id: Number(item.id), // Ensure ID type compatibility
            name: item.name,
            price: item.price,
            image: item.image
        })
        removeItem(item.id, item.selectedSize)
        toast.info("Moved to wishlist")
    }

    if (!isClient) {
        return (
            <main className="min-h-screen bg-white flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-[#0a0a0a]/20 border-t-[#0a0a0a] rounded-full animate-spin" />
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-white">
            <AnnouncementBar />
            <Navbar />

            <div className="pt-32 pb-16 container mx-auto px-6 max-w-screen-xl">
                <h1 className="font-serif text-4xl text-[#0a0a0a] mb-8">Your Bag ({cart.length})</h1>

                {cart.length > 0 ? (
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Cart Items */}
                        <div className="flex-1">
                            {/* Free Shipping Bar */}
                            <div className="mb-8 bg-[#fafaf8] p-4 border border-[#0a0a0a]/5">
                                {remaining > 0 ? (
                                    <p className="text-xs text-[#0a0a0a]/60 mb-2 tracking-wide">
                                        Add <span className="text-[#0a0a0a] font-medium">${remaining.toFixed(2)}</span> more for free shipping
                                    </p>
                                ) : (
                                    <p className="text-xs text-green-700 mb-2 tracking-wide flex items-center gap-2">
                                        <span>✓</span> You qualify for free shipping!
                                    </p>
                                )}
                                <div className="h-1 bg-[#0a0a0a]/10 relative overflow-hidden">
                                    <motion.div
                                        className="h-full bg-[#0a0a0a]"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.8, ease: 'easeOut' }}
                                    />
                                </div>
                            </div>

                            <div className="space-y-6">
                                <AnimatePresence>
                                    {cart.map((item, idx) => (
                                        <motion.div
                                            key={`${item.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                                            layout
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                            className="flex gap-6 py-6 border-b border-[#0a0a0a]/10"
                                        >
                                            {/* Image */}
                                            <div className="w-24 h-32 bg-[#f5f5f3] relative shrink-0">
                                                <Image src={item.image} alt={item.name} fill className="object-cover" />
                                            </div>

                                            <div className="flex-1 flex flex-col justify-between">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h3 className="font-serif text-lg text-[#0a0a0a]">{item.name}</h3>
                                                        <div className="flex flex-col gap-0.5 mt-1">
                                                            <p className="text-xs text-[#0a0a0a]/50 uppercase tracking-wider">Size: {item.selectedSize || 'One Size'}</p>
                                                            {item.selectedColor && (
                                                                <p className="text-xs text-[#0a0a0a]/50 uppercase tracking-wider">Color: {item.selectedColor}</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <p className="font-medium text-[#0a0a0a]">${item.price.toFixed(2)}</p>
                                                </div>

                                                <div className="flex items-center justify-between mt-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex items-center border border-[#0a0a0a]/20">
                                                            <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)} disabled={item.quantity <= 1} className="p-2 hover:bg-[#fafaf8] disabled:opacity-30">
                                                                <Minus size={12} />
                                                            </button>
                                                            <span className="w-8 text-center text-xs">{item.quantity}</span>
                                                            <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)} className="p-2 hover:bg-[#fafaf8]">
                                                                <Plus size={12} />
                                                            </button>
                                                        </div>

                                                        <button onClick={() => moveToWishlist(item)} className="text-xs text-[#0a0a0a]/50 hover:text-[#0a0a0a] underline underline-offset-4 flex items-center gap-1">
                                                            <Heart size={12} /> Save for Later
                                                        </button>
                                                    </div>

                                                    <button onClick={() => removeItem(item.id, item.selectedSize)} className="text-xs text-[#0a0a0a]/40 hover:text-red-600 transition-colors">
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            <div className="mt-8">
                                <Link href="/shop/men" className="text-xs tracking-widest uppercase border-b border-[#0a0a0a] pb-1 hover:opacity-60 transition-opacity inline-flex items-center gap-2">
                                    <ArrowRight className="rotate-180" size={12} /> Continue Shopping
                                </Link>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:w-96 shrink-0 h-fit sticky top-32">
                            <div className="bg-[#fafaf8] p-8 border border-[#0a0a0a]/5">
                                <h3 className="font-serif text-xl mb-6">Summary</h3>

                                <div className="space-y-3 text-sm text-[#0a0a0a]/60 mb-6">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span>${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Shipping</span>
                                        <span className={subtotal >= FREE_SHIPPING_THRESHOLD ? "text-green-700" : ""}>
                                            {subtotal >= FREE_SHIPPING_THRESHOLD ? 'Free' : '$10.00'}
                                        </span>
                                    </div>
                                    {discountDetails && (
                                        <div className="flex justify-between text-green-700">
                                            <span>Discount ({discountDetails.code})</span>
                                            <span>-${discountAmount.toFixed(2)}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="border-t border-[#0a0a0a]/10 pt-4 mb-6">
                                    <div className="flex justify-between font-medium text-lg text-[#0a0a0a]">
                                        <span>Total</span>
                                        <span>${(total + (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 10)).toFixed(2)}</span>
                                    </div>
                                </div>

                                {/* Promo Code */}
                                <div className="mb-6">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={promoCode}
                                            onChange={(e) => setPromoCode(e.target.value)}
                                            placeholder="Promo Code"
                                            className="flex-1 border border-[#0a0a0a]/20 bg-white px-3 py-2 text-xs outline-none focus:border-[#0a0a0a] placeholder:uppercase placeholder:text-[#0a0a0a]/30 uppercase"
                                        />
                                        <button
                                            onClick={handleApplyPromo}
                                            className="px-4 py-2 bg-[#0a0a0a] text-white text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/80 transition-colors"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                    {promoError && <p className="text-xs text-red-500 mt-2">{promoError}</p>}
                                </div>

                                <Link href="/checkout" className="block w-full bg-[#0a0a0a] text-white py-4 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/90 transition-colors mb-4 text-center">
                                    Checkout
                                </Link>

                                <p className="text-[10px] text-center text-[#0a0a0a]/40 uppercase tracking-widest">
                                    Secure Checkout
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="py-24 text-center">
                        <p className="font-serif text-2xl text-[#0a0a0a] mb-4">Your bag is empty.</p>
                        <Link href="/shop/men" className="inline-block bg-[#0a0a0a] text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/80 transition-colors">
                            Start Shopping
                        </Link>
                    </div>
                )}
            </div>

            <Footer />
        </main>
    )
}
