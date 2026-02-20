// components/layout/MobileTopBar.tsx
'use client'
import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'
import { MobileMenuButton } from '@/components/layout/MobileMenuButton'
import { Search, ShoppingBag } from 'lucide-react'

export const MobileTopBar = () => {
    const count = useCartStore((state) => state.count);
    const [isVisible, setIsVisible] = useState(true)
    const [isScrolled, setIsScrolled] = useState(false)
    const lastScrollY = useRef(0)

    useEffect(() => {
        const onScroll = () => {
            const current = window.scrollY
            const direction = current > lastScrollY.current ? 'down' : 'up'

            // Hide when scrolling DOWN and past 80px
            // Show when scrolling UP (any amount)
            if (direction === 'down' && current > 80) {
                setIsVisible(false)
            } else if (direction === 'up') {
                setIsVisible(true)
            }

            // Add glass effect after scrolling 10px
            setIsScrolled(current > 10)
            lastScrollY.current = current
        }

        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <motion.header
            className="lg:hidden fixed top-0 inset-x-0 z-50"
            animate={{ y: isVisible ? 0 : '-100%' }}
            transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
        >
            {/* Announcement strip */}
            <div className="bg-[#0a0a0a] text-center py-2 h-8 flex items-center justify-center">
                <p className="text-white text-[9px] tracking-[0.22em] uppercase">
                    Free shipping over ₹2,999 · New drops every Friday
                </p>
            </div>

            {/* Main bar */}
            <div
                className={`
            h-14 flex items-center justify-between px-4
            transition-all duration-200
            ${isScrolled
                        ? 'bg-white/92 backdrop-blur-xl shadow-[0_1px_0_rgba(10,10,10,0.07)]'
                        : 'bg-white'
                    }
            `}
            >
                {/* Menu — left */}
                <MobileMenuButton />

                {/* Logo — absolute center (not flex center, truly centered) */}
                <Link
                    href="/"
                    className="absolute left-1/2 -translate-x-1/2 font-serif text-[13px] tracking-[0.28em] uppercase text-[#0a0a0a]"
                >
                    MODERNIST
                </Link>

                {/* Search + Cart — right */}
                <div className="flex items-center -mr-1 gap-2">
                    <Link href="/search" className="w-10 h-10 flex items-center justify-center" aria-label="Search">
                        <Search size={18} strokeWidth={1.5} />
                    </Link>

                    <Link href="/cart" className="w-10 h-10 flex items-center justify-center relative" aria-label={`Cart, ${count} items`}>
                        <ShoppingBag size={18} strokeWidth={1.5} />
                        {count > 0 && (
                            <motion.span
                                key={count}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="absolute top-2 right-1 min-w-[14px] h-[14px] bg-[#0a0a0a] text-white text-[8px] rounded-full flex items-center justify-center font-medium px-[3px]"
                            >
                                {count > 9 ? '9+' : count}
                            </motion.span>
                        )}
                    </Link>
                </div>
            </div>
        </motion.header>
    )
}
