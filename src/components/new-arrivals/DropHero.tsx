'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

export const DropHero = () => {
    const dateRef = useRef<HTMLDivElement>(null)

    // Get current drop date (every Friday)
    const getNextFriday = () => {
        const now = new Date()
        const day = now.getDay()
        const diff = day <= 5 ? 5 - day : 7 - day + 5
        const friday = new Date(now)
        friday.setDate(now.getDate() + (diff === 0 ? 0 : diff))
        return friday.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    return (
        <section className="relative w-full h-screen bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden">

            {/* Background: slow zoom editorial image */}
            <motion.div
                className="absolute inset-0 opacity-30"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 8, ease: 'easeOut' }}
            >
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop')" }}
                />
            </motion.div>

            {/* Grain texture overlay */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Content */}
            <div className="relative z-10 text-center px-8">

                {/* Drop number / edition */}
                <motion.p
                    className="text-white/40 text-[10px] tracking-[0.5em] uppercase mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    MODERNIST · DROP 001 · SS25
                </motion.p>

                {/* Main title — split word animation */}
                <div className="overflow-hidden mb-4">
                    {'THE DROP'.split('').map((char, i) => (
                        <motion.span
                            key={i}
                            className="inline-block font-serif text-white"
                            style={{ fontSize: 'clamp(4rem, 12vw, 10rem)', letterSpacing: '-0.02em' }}
                            initial={{ y: 120, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                delay: 0.4 + i * 0.04,
                                duration: 0.8,
                                ease: [0.25, 0.1, 0.25, 1]
                            }}
                        >
                            {char === ' ' ? '\u00A0' : char}
                        </motion.span>
                    ))}
                </div>

                {/* Season subtitle */}
                <motion.p
                    className="text-white/50 font-serif text-xl italic mb-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                >
                    Spring / Summer 2025
                </motion.p>

                {/* Drop date */}
                <motion.p
                    ref={dateRef}
                    className="text-white/30 text-xs tracking-[0.3em] uppercase mb-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4, duration: 0.6 }}
                >
                    {getNextFriday()}
                </motion.p>

                {/* CTA */}
                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.6, duration: 0.6 }}
                >
                    <a
                        href="#just-dropped"
                        className="border border-white text-white text-[10px] tracking-[0.3em] uppercase px-10 py-4 hover:bg-white hover:text-[#0a0a0a] transition-all duration-300"
                    >
                        Shop Now
                    </a>
                    <a
                        href="#notify"
                        className="border border-white/30 text-white/60 text-[10px] tracking-[0.3em] uppercase px-10 py-4 hover:border-white hover:text-white transition-all duration-300"
                    >
                        Notify Next Drop
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 0.6 }}
            >
                <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase">Scroll</p>
                <motion.div
                    className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"
                    animate={{ scaleY: [1, 0.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: 'top' }}
                />
            </motion.div>

            {/* Corner details — editorial feel */}
            <div className="absolute top-6 left-8 text-white/20 text-[9px] tracking-widest uppercase hidden md:block">
                Limited Pieces
            </div>
            <div className="absolute top-6 right-8 text-white/20 text-[9px] tracking-widest uppercase hidden md:block">
                New Every Friday
            </div>
            <div className="absolute bottom-6 left-8 text-white/20 text-[9px] tracking-widest hidden md:block">
                001 / 024
            </div>
            <div className="absolute bottom-6 right-8 text-white/20 text-[9px] tracking-widest uppercase hidden md:block">
                SS25
            </div>
        </section>
    )
}
