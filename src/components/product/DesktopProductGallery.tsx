'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Expand, ArrowRight, ArrowLeft } from 'lucide-react'

interface DesktopProductGalleryProps {
    images: string[]
    productName: string
}

export function DesktopProductGallery({ images, productName }: DesktopProductGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const [isZoomed, setIsZoomed] = useState(false)

    // Thumbnails
    const thumbnails = images.map((src, idx) => (
        <motion.button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            initial={{ opacity: 0.8 }}
            animate={{ opacity: activeIndex === idx ? 1 : 0.6 }}
            whileHover={{ scale: 1.05, opacity: 1 }}
            className={`w-20 h-24 relative rounded overflow-hidden border ${activeIndex === idx ? 'border-black' : 'border-transparent'}`}
        >
            <Image
                src={src}
                alt={`Thumbnail ${idx + 1}`}
                fill
                sizes="80px"
                className="object-cover"
            />
        </motion.button>
    ))

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % images.length)
    }

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
    }

    return (
        <div className="flex gap-6 w-full h-[600px] lg:h-[700px]">
            {/* Thumbnails (Left) */}
            <div className="hidden lg:flex flex-col gap-4 overflow-y-auto w-24 scrollbar-hide py-2">
                {thumbnails}
            </div>

            {/* Main Image */}
            <div className="relative flex-1 h-full bg-[#f8f8f8] rounded-lg overflow-hidden group">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="w-full h-full relative"
                    >
                        <Image
                            src={images[activeIndex]}
                            alt={`${productName} view`}
                            fill
                            className="object-cover"
                            sizes="(min-width: 1024px) 700px, 100vw"
                            priority
                            placeholder="blur"
                            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
                            style={{ objectFit: 'cover' }}
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Zoom Button */}
                <button
                    onClick={() => setIsZoomed(true)}
                    className="absolute bottom-4 right-4 bg-white/80 p-2 rounded-full hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                    aria-label="Zoom image"
                >
                    <Expand size={20} />
                </button>

                {/* Navigation Arrows (visible on hover) */}
                <button
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white transition-colors hover:scale-110"
                >
                    <ArrowLeft size={20} />
                </button>
                <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white transition-colors hover:scale-110"
                >
                    <ArrowRight size={20} />
                </button>
            </div>

            {/* Zoom Modal */}
            <AnimatePresence>
                {isZoomed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-white flex items-center justify-center p-4 lg:p-8"
                        onClick={() => setIsZoomed(false)}
                    >
                        <div className="relative w-full h-full max-w-7xl max-h-[90vh]">
                            <Image
                                src={images[activeIndex]}
                                alt="Zoomed view"
                                fill
                                className="object-contain"
                                quality={100}
                            />
                        </div>
                        <button
                            className="absolute top-6 right-6 p-2 bg-black/10 hover:bg-black/20 rounded-full"
                            onClick={(e) => { e.stopPropagation(); setIsZoomed(false); }}
                        >
                            <Expand size={24} className="rotate-45" /> {/* Close icon visual using Expand generic */}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
