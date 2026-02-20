'use client'

import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Play } from 'lucide-react'

interface MobileProductGalleryProps {
    images: string[]
    productName: string
}

export function MobileProductGallery({ images, productName }: MobileProductGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const scrollRef = useRef<HTMLDivElement>(null)

    // Handle scroll snapping detection
    useEffect(() => {
        const el = scrollRef.current
        if (!el) return

        const handleScroll = () => {
            const scrollLeft = el.scrollLeft
            const width = el.offsetWidth
            const index = Math.round(scrollLeft / width)
            setActiveIndex(index)
        }

        el.addEventListener('scroll', handleScroll, { passive: true })
        return () => el.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div className="relative w-full aspect-[3/4] bg-[#f0f0f0] overflow-hidden">
            {/* Scrollable Container */}
            <div
                ref={scrollRef}
                className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide touch-pan-x"
                style={{ scrollSnapType: 'x mandatory', scrollBehavior: 'smooth' }}
            >
                {images.map((src, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0 w-full h-full snap-center relative"
                    >
                        <Image
                            src={src}
                            alt={`${productName} view ${index + 1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            priority={index === 0}
                            placeholder="blur"
                            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=" // Generic light gray blur
                        />
                    </div>
                ))}
            </div>

            {/* Pagination dots container */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 pointer-events-none">
                {images.map((_, index) => (
                    <motion.div
                        key={index}
                        initial={false}
                        animate={{
                            width: activeIndex === index ? 24 : 6,
                            opacity: activeIndex === index ? 1 : 0.5,
                            backgroundColor: activeIndex === index ? '#0a0a0a' : '#0a0a0a'
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="h-1.5 rounded-full"
                    />
                ))}
            </div>

            {/* Image Counter (Top Right) */}
            <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-medium text-[#0a0a0a]">
                {activeIndex + 1} / {images.length}
            </div>
        </div>
    )
}
