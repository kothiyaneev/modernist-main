'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { X } from 'lucide-react'

type NavCategory = {
    label: string
    href: string
    image: string
    subcategories: string[]
}

const MEN_CATEGORIES: NavCategory[] = [
    {
        label: 'SHIRTS',
        href: '/shop/men?category=shirts',
        image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Casual', 'Formal', 'Linen', 'Oxford'],
    },
    {
        label: 'PANTS',
        href: '/shop/men?category=pants',
        image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Chinos', 'Trousers', 'Denim', 'Linen'],
    },
    {
        label: 'JACKETS',
        href: '/shop/men?category=jackets',
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Blazers', 'Bombers', 'Overcoats'],
    },
    {
        label: 'SUITS',
        href: '/shop/men?category=suits',
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Two-Piece', 'Three-Piece', 'Tuxedo'],
    },
    {
        label: 'ACCESSORIES',
        href: '/shop/men?category=accessories',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Belts', 'Watches', 'Bags'],
    },
    {
        label: 'NEW ARRIVALS',
        href: '/new-arrivals',
        image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=800&auto=format&fit=crop',
        subcategories: [],
    },
]

const WOMEN_CATEGORIES: NavCategory[] = [
    {
        label: 'DRESSES',
        href: '/shop/women?category=dresses',
        image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Midi', 'Maxi', 'Mini', 'Wrap'],
    },
    {
        label: 'TOPS',
        href: '/shop/women?category=tops',
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Blouses', 'T-Shirts', 'Tanks', 'Shirts'],
    },
    {
        label: 'PANTS',
        href: '/shop/women?category=pants',
        image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4691?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Wide Leg', 'Straight', 'Cropped'],
    },
    {
        label: 'SKIRTS',
        href: '/shop/women?category=skirts',
        image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Mini', 'Midi', 'Maxi', 'Pleated'],
    },
    {
        label: 'OUTERWEAR',
        href: '/shop/women?category=outerwear',
        image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Coats', 'Blazers', 'Vests'],
    },
    {
        label: 'ACCESSORIES',
        href: '/shop/women?category=accessories',
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop',
        subcategories: ['Bags', 'Scarves', 'Jewelry'],
    },
    {
        label: 'NEW ARRIVALS',
        href: '/new-arrivals',
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
        subcategories: [],
    },
]

type Props = {
    isOpen: boolean
    activeGender: 'men' | 'women' | null
    onClose: () => void
}

export const FullScreenNav = ({ isOpen, activeGender, onClose }: Props) => {
    const [hoveredCategory, setHoveredCategory] = useState<NavCategory | null>(null)
    const categories = activeGender === 'men' ? MEN_CATEGORIES : WOMEN_CATEGORIES
    const defaultCategory = categories[0]
    const displayCategory = hoveredCategory || defaultCategory

    // ESC key to close
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        if (isOpen) window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    }, [isOpen, onClose])

    // Reset hovered category when closed
    useEffect(() => {
        if (!isOpen) setHoveredCategory(null)
    }, [isOpen])

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.055, delayChildren: 0.15 },
        },
        exit: {
            opacity: 0,
            transition: { staggerChildren: 0.03, staggerDirection: -1 as const },
        },
    }

    const itemVariants = {
        hidden: { x: -50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number], duration: 0.45 },
        },
        exit: { x: -30, opacity: 0, transition: { duration: 0.25 } },
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 z-[200] bg-[#fafaf8]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                    />

                    {/* Content */}
                    <motion.div
                        className="fixed inset-0 z-[201] flex"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* Left: Categories */}
                        <div className="flex-1 flex flex-col justify-center pl-10 md:pl-16 lg:pl-24 pr-8 overflow-y-auto py-20">
                            {/* Gender label */}
                            <motion.p
                                className="text-[10px] tracking-[0.35em] text-[#0a0a0a]/40 mb-8 uppercase"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.08, duration: 0.4 }}
                            >
                                {activeGender === 'men' ? "Men's Collection" : "Women's Collection"}
                            </motion.p>

                            {/* Main category list */}
                            <motion.nav
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                            >
                                {categories.map((cat) => (
                                    <motion.div key={cat.label} variants={itemVariants}>
                                        <Link
                                            href={cat.href}
                                            onClick={onClose}
                                            onMouseEnter={() => setHoveredCategory(cat)}
                                            onMouseLeave={() => setHoveredCategory(null)}
                                            className="group block py-1.5"
                                        >
                                            <motion.span
                                                className="font-playfair font-bold block"
                                                style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', lineHeight: 1.1 }}
                                                animate={{
                                                    color:
                                                        hoveredCategory && hoveredCategory.label !== cat.label
                                                            ? 'rgba(10,10,10,0.18)'
                                                            : 'rgba(10,10,10,1)',
                                                }}
                                                transition={{ duration: 0.25 }}
                                            >
                                                {cat.label}
                                            </motion.span>

                                            {/* Subcategories on hover */}
                                            <AnimatePresence>
                                                {hoveredCategory?.label === cat.label && cat.subcategories.length > 0 && (
                                                    <motion.div
                                                        className="flex flex-wrap gap-4 mt-1 mb-1"
                                                        initial={{ opacity: 0, y: 4 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: 4 }}
                                                        transition={{ duration: 0.18 }}
                                                    >
                                                        {cat.subcategories.map((sub) => (
                                                            <Link
                                                                key={sub}
                                                                href={`${cat.href}&sub=${sub.toLowerCase()}`}
                                                                onClick={onClose}
                                                                className="text-[10px] tracking-widest text-[#0a0a0a]/45 hover:text-[#0a0a0a] transition-colors uppercase border-b border-[#0a0a0a]/0 hover:border-[#0a0a0a]/30"
                                                            >
                                                                {sub}
                                                            </Link>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </Link>
                                    </motion.div>
                                ))}
                            </motion.nav>

                            {/* Bottom links */}
                            <motion.div
                                className="flex gap-7 mt-10"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.55, duration: 0.4 }}
                            >
                                {[
                                    { href: '/about', label: 'Our Story' },
                                    { href: '/new-arrivals', label: 'New In' },
                                    { href: '/shop', label: 'All Collections' },
                                ].map(({ href, label }) => (
                                    <Link
                                        key={href}
                                        href={href}
                                        onClick={onClose}
                                        className="text-[10px] tracking-widest uppercase text-[#0a0a0a]/40 hover:text-[#0a0a0a] transition-colors border-b border-transparent hover:border-[#0a0a0a]/30 pb-0.5"
                                    >
                                        {label}
                                    </Link>
                                ))}
                            </motion.div>
                        </div>

                        {/* Right: Editorial Image (desktop only) */}
                        <div className="hidden lg:block w-[38%] relative overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={displayCategory.label}
                                    className="absolute inset-0"
                                    initial={{ opacity: 0, scale: 1.04 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.98 }}
                                    transition={{ duration: 0.38, ease: 'easeInOut' }}
                                >
                                    <Image
                                        src={displayCategory.image}
                                        alt={displayCategory.label}
                                        fill
                                        className="object-cover"
                                        sizes="40vw"
                                        priority
                                    />
                                    {/* Subtle overlay */}
                                    <div className="absolute inset-0 bg-[#0a0a0a]/15" />

                                    {/* Category label on image */}
                                    <motion.div
                                        className="absolute bottom-10 left-8"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.28 }}
                                    >
                                        <p className="text-white/50 text-[10px] tracking-[0.3em] uppercase mb-1">Explore</p>
                                        <p className="text-white font-playfair font-bold text-2xl">{displayCategory.label}</p>
                                    </motion.div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* MODERNIST logo top left */}
                        <motion.div
                            className="absolute top-6 left-8 lg:left-10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.05 }}
                        >
                            <span className="font-playfair font-bold text-lg tracking-[0.28em] uppercase text-[#0a0a0a]">
                                MODERNIST
                            </span>
                        </motion.div>

                        {/* Close button */}
                        <motion.button
                            className="absolute top-5 right-7 flex items-center gap-2 text-[#0a0a0a]/40 hover:text-[#0a0a0a] transition-colors text-[10px] tracking-widest uppercase"
                            onClick={onClose}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.25 }}
                            onMouseEnter={() => window.__setCursorVariant?.('hover')}
                            onMouseLeave={() => window.__setCursorVariant?.('default')}
                        >
                            <span>Close</span>
                            <X size={14} strokeWidth={1.5} />
                        </motion.button>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
