'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { UpcomingProduct } from '@/data/new-arrivals'

const SmallCountdown = ({ targetDate }: { targetDate: string }) => {
    const [timeLeft, setTimeLeft] = useState<{ d: number, h: number, m: number, s: number } | null>(null)

    useEffect(() => {
        const target = new Date(targetDate).getTime()
        const interval = setInterval(() => {
            const now = new Date().getTime()
            const distance = target - now

            if (distance < 0) {
                clearInterval(interval)
                setTimeLeft(null)
                return
            }

            setTimeLeft({
                d: Math.floor(distance / (1000 * 60 * 60 * 24)),
                h: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                m: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                s: Math.floor((distance % (1000 * 60)) / 1000)
            })
        }, 1000)

        return () => clearInterval(interval)
    }, [targetDate])

    if (!timeLeft) return null

    return (
        <div className="flex gap-4 text-white font-mono text-xs">
            <div className="flex flex-col items-center">
                <span>{timeLeft.d}</span>
                <span className="text-[8px] uppercase opacity-50">Days</span>
            </div>
            <div className="flex flex-col items-center">
                <span>{timeLeft.h}</span>
                <span className="text-[8px] uppercase opacity-50">Hrs</span>
            </div>
            <div className="flex flex-col items-center">
                <span>{timeLeft.m}</span>
                <span className="text-[8px] uppercase opacity-50">Mins</span>
            </div>
            <div className="flex flex-col items-center">
                <span>{timeLeft.s}</span>
                <span className="text-[8px] uppercase opacity-50">Secs</span>
            </div>
        </div>
    )
}

export const ComingSoon = ({ upcomingProducts }: { upcomingProducts: UpcomingProduct[] }) => (
    <section className="py-20 px-8 bg-[#0a0a0a]" id="coming-soon">
        <div className="max-w-screen-xl mx-auto">

            <div className="text-center mb-12">
                <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase mb-3">Next Friday</p>
                <h2 className="font-serif text-white text-4xl">Coming Soon</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                {upcomingProducts.map((product, i) => (
                    <motion.div
                        key={product.id}
                        className="relative overflow-hidden group aspect-[3/4]"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                    >
                        {/* Blurred teaser image */}
                        <div className="relative w-full h-full">
                            <Image
                                src={product.teaserImage}
                                alt=""
                                fill
                                className="object-cover blur-md scale-110 group-hover:blur-sm transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-[#0a0a0a]/50" />

                            {/* Center overlay */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <p className="text-white/40 text-[9px] tracking-[0.3em] uppercase mb-3">Dropping</p>
                                <p className="text-white font-serif text-xl mb-6">{product.dropDate}</p>

                                <SmallCountdown targetDate={product.dropDate} />

                                <button
                                    className="mt-8 border border-white/30 text-white text-[9px] tracking-[0.25em] uppercase px-6 py-2.5 
                  pointer-events-auto hover:bg-white hover:text-[#0a0a0a] transition-all"
                                >
                                    Notify Me
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
)
