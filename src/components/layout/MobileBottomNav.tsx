'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { useWishlist } from '@/context/WishlistContext' // Use context

const TABS = [
    {
        href: '/',
        exact: true,
        label: 'Home',
        icon: (
            <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
    },
    {
        href: '/shop/men',
        exact: false,
        label: 'Shop',
        icon: (
            <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
        ),
    },
    {
        href: '/new-arrivals',
        exact: false,
        label: 'New In',
        icon: (
            <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
        ),
    },
    {
        href: '/wishlist',
        exact: false,
        label: 'Saved',
        badge: true,
        icon: (
            <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
    },
    {
        href: '/profile', // Correct path for profile
        exact: false,
        label: 'Account',
        icon: (
            <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
    },
] as const

export const MobileBottomNav = () => {
    const pathname = usePathname()
    const { wishlist } = useWishlist() // Context use
    const wishlistCount = wishlist.length

    const isActive = (tab: typeof TABS[number]) =>
        tab.exact ? pathname === tab.href : pathname.startsWith(tab.href)

    return (
        <nav
            className="lg:hidden fixed bottom-0 inset-x-0 z-[190]"
            style={{
                background: 'rgba(250, 250, 248, 0.96)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderTop: '1px solid rgba(10,10,10,0.07)',
                paddingBottom: 'calc(env(safe-area-inset-bottom) + 8px)',
                paddingTop: '8px'
            }}
        >
            <div className="grid grid-cols-5 h-12 items-center">
                {TABS.map((tab) => {
                    const active = isActive(tab)
                    return (
                        <Link
                            key={tab.href}
                            href={tab.href}
                            aria-label={tab.label}
                            aria-current={active ? 'page' : undefined}
                            className="relative flex flex-col items-center justify-center gap-[3px]"
                        >
                            {/* Active indicator — top line with spring animation */}
                            {active && (
                                <motion.div
                                    layoutId="bottomNavActive"
                                    className="absolute -top-[10px] inset-x-0 flex justify-center pointer-events-none"
                                    transition={{ type: 'spring', stiffness: 700, damping: 50 }}
                                >
                                    <div className="w-5 h-[2px] bg-[#0a0a0a] rounded-full" />
                                </motion.div>
                            )}

                            {/* Icon */}
                            <div className="relative">
                                <span className={`transition-colors duration-200 block ${active ? 'text-[#0a0a0a]' : 'text-[#0a0a0a]/28'}`}>
                                    {tab.icon}
                                </span>
                                {/* Wishlist badge */}
                                {'badge' in tab && tab.badge && wishlistCount > 0 && (
                                    <motion.span
                                        key={wishlistCount}
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', stiffness: 600, damping: 25 }}
                                        className="absolute -top-1 -right-1.5 min-w-[14px] h-[14px] bg-[#0a0a0a] text-white text-[8px] rounded-full flex items-center justify-center font-medium px-[3px]"
                                    >
                                        {wishlistCount > 9 ? '9+' : wishlistCount}
                                    </motion.span>
                                )}
                            </div>

                            {/* Label */}
                            <span className={`text-[9px] tracking-wider font-medium transition-colors duration-200 ${active ? 'text-[#0a0a0a]' : 'text-[#0a0a0a]/28'}`}>
                                {tab.label}
                            </span>
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}
