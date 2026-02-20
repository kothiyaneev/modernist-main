'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

type TimeLeft = {
    days: number
    hours: number
    minutes: number
    seconds: number
}

const getNextFridayNoon = (): Date => {
    const now = new Date()
    const result = new Date(now)

    // Find next Friday
    const dayOfWeek = now.getDay() // 0=Sun, 5=Fri
    let daysUntilFriday = (5 - dayOfWeek + 7) % 7

    // If it's Friday but past noon, go to next Friday
    if (daysUntilFriday === 0 && now.getHours() >= 12) {
        daysUntilFriday = 7
    }

    result.setDate(now.getDate() + daysUntilFriday)
    result.setHours(12, 0, 0, 0) // noon IST
    return result
}

const CountdownUnit = ({ value, label }: { value: number; label: string }) => {
    const display = String(value).padStart(2, '0')
    const [prev, setPrev] = useState(display)
    const [flip, setFlip] = useState(false)

    useEffect(() => {
        if (display !== prev) {
            setFlip(true)
            setTimeout(() => { setFlip(false); setPrev(display) }, 300)
        }
    }, [display, prev])

    return (
        <div className="flex flex-col items-center gap-3">
            <div className="relative w-20 h-20 lg:w-28 lg:h-28 bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
                <motion.span
                    key={display}
                    className="font-serif text-white text-4xl lg:text-5xl"
                    initial={{ y: flip ? -40 : 0, opacity: flip ? 0 : 1 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                    {display}
                </motion.span>
            </div>
            <p className="text-[#0a0a0a]/40 text-[9px] tracking-[0.3em] uppercase">{label}</p>
        </div>
    )
}

export const DropCountdown = ({
    nextDropProduct
}: {
    nextDropProduct: {
        name: string
        teaserImage: string
        category: string
    }
}) => {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
    const [isLive, setIsLive] = useState(false)

    useEffect(() => {
        const target = getNextFridayNoon()

        const calculate = () => {
            const now = new Date()
            const diff = target.getTime() - now.getTime()

            if (diff <= 0) {
                setIsLive(true)
                return
            }

            setTimeLeft({
                days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((diff % (1000 * 60)) / 1000),
            })
        }

        calculate()
        const interval = setInterval(calculate, 1000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section className="py-20 px-8 bg-[#fafaf8]">
            <div className="max-w-5xl mx-auto">

                {/* Section header */}
                <div className="text-center mb-12">
                    <p className="text-[#0a0a0a]/30 text-[9px] tracking-[0.4em] uppercase mb-3">Next Drop</p>
                    <h2 className="font-serif text-3xl lg:text-5xl text-[#0a0a0a]">
                        {isLive ? 'Now Live' : 'Dropping In'}
                    </h2>
                </div>

                {/* Countdown */}
                {!isLive ? (
                    <div className="flex justify-center gap-6 lg:gap-12 mb-16 scale-90 sm:scale-100">
                        <CountdownUnit value={timeLeft.days} label="Days" />
                        <div className="font-serif text-4xl text-[#0a0a0a]/20 self-center mb-8 hidden sm:block">:</div>
                        <CountdownUnit value={timeLeft.hours} label="Hours" />
                        <div className="font-serif text-4xl text-[#0a0a0a]/20 self-center mb-8 hidden sm:block">:</div>
                        <CountdownUnit value={timeLeft.minutes} label="Minutes" />
                        <div className="font-serif text-4xl text-[#0a0a0a]/20 self-center mb-8 hidden sm:block">:</div>
                        <CountdownUnit value={timeLeft.seconds} label="Seconds" />
                    </div>
                ) : (
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <p className="font-serif text-2xl text-[#0a0a0a]">The drop is live. Shop now before it sells out.</p>
                    </motion.div>
                )}

                {/* Teaser product — blurred until live */}
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="relative w-full lg:w-1/2 aspect-[3/4] overflow-hidden bg-[#f0f0ee]">
                        <Image
                            src={nextDropProduct.teaserImage}
                            alt="Next drop teaser"
                            fill
                            className={`object-cover transition-all duration-1000 ${isLive ? 'blur-0 scale-100' : 'blur-xl scale-110'}`}
                        />

                        {/* Overlay before live */}
                        {!isLive && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a]/20">
                                <div className="border border-white/30 px-6 py-3 backdrop-blur-sm">
                                    <p className="text-white text-[10px] tracking-[0.3em] uppercase">Reveal in</p>
                                    <p className="text-white font-serif text-2xl text-center mt-1">
                                        {timeLeft.days}d {timeLeft.hours}h
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* LIVE badge when active */}
                        {isLive && (
                            <motion.div
                                className="absolute top-4 left-4 bg-red-500 px-3 py-1 flex items-center gap-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                <span className="text-white text-[9px] tracking-widest uppercase">Live</span>
                            </motion.div>
                        )}
                    </div>

                    {/* Product teaser info */}
                    <div className="lg:w-1/2 text-center lg:text-left">
                        <p className="text-[#0a0a0a]/30 text-[9px] tracking-[0.35em] uppercase mb-4">
                            {nextDropProduct.category}
                        </p>
                        <h3 className={`font-serif text-3xl text-[#0a0a0a] mb-6 transition-all duration-700 ${isLive ? '' : 'blur-sm'}`}>
                            {isLive ? nextDropProduct.name : '████████████'}
                        </h3>
                        <p className="text-[#0a0a0a]/50 text-sm leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
                            {isLive
                                ? 'Available now. Limited pieces. Ships in 3–5 days.'
                                : 'A new piece is arriving this Friday. Be the first to know — join the drop list below.'
                            }
                        </p>

                        {isLive ? (
                            <a
                                href="#just-dropped"
                                className="inline-block bg-[#0a0a0a] text-white text-[10px] tracking-[0.3em] uppercase px-10 py-4 hover:bg-[#0a0a0a]/80 transition-colors"
                            >
                                Shop the Drop →
                            </a>
                        ) : (
                            <a
                                href="#notify"
                                className="inline-block border border-[#0a0a0a] text-[#0a0a0a] text-[10px] tracking-[0.3em] uppercase px-10 py-4 hover:bg-[#0a0a0a] hover:text-white transition-all"
                            >
                                Notify Me First →
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
