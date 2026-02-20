'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

const MESSAGES = [
    '✦ New drop every Friday at 12:00 PM IST',
    '✦ Free shipping on orders over $50',
    '✦ SS25 Collection — Now Live',
    '✦ Limited pieces — Shop before they sell out',
]

export default function AnnouncementBar() {
    const [index, setIndex] = useState(0)
    const pathname = usePathname()
    const isNewArrivals = pathname === '/new-arrivals'

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex(prev => (prev + 1) % MESSAGES.length)
        }, 3500)
        return () => clearInterval(interval)
    }, [])

    if (isNewArrivals) {
        return (
            <div className="w-full bg-gradient-to-r from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] py-2.5 overflow-hidden z-[60] relative">
                <div className="relative h-4 flex items-center justify-center">
                    <p className="text-white text-[10px] tracking-[0.25em] uppercase font-medium">
                        ✦ THE DROP — SS25 New Arrivals Now Live — Friday, Every Week
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full bg-[#0a0a0a] py-2.5 overflow-hidden z-[60] relative">
            <div className="relative h-4 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={index}
                        className="absolute text-white text-[10px] tracking-[0.25em] uppercase"
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                    >
                        {MESSAGES[index]}
                    </motion.p>
                </AnimatePresence>
            </div>
        </div>
    )
}
