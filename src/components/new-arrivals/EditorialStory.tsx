'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export const EditorialStory = () => (
    <section className="w-full flex flex-col lg:flex-row min-h-[70vh]">
        {/* Left: editorial image */}
        <div className="lg:w-3/5 relative min-h-[50vh] lg:min-h-0">
            <Image
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1500&auto=format&fit=crop"
                alt="SS25 Story"
                fill
                className="object-cover"
            />
        </div>

        {/* Right: story text */}
        <div className="lg:w-2/5 bg-[#0a0a0a] flex flex-col justify-center px-12 lg:px-16 py-16">
            <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <p className="text-white/30 text-[9px] tracking-[0.4em] uppercase mb-6">The Story</p>
                <h2 className="font-serif text-white text-4xl lg:text-5xl mb-8 leading-tight">
                    Dressed for<br />
                    <em>Everywhere</em>
                </h2>
                <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-sm">
                    This season, we stripped everything back to the essentials.
                    Premium linen, natural cotton, sustainable fabrics —
                    pieces that move with you, not against you.
                    Designed for the person who does everything.
                </p>
                <div className="flex gap-4">
                    <Link
                        href="/lookbook"
                        className="text-white text-[9px] tracking-[0.3em] uppercase border-b border-white/30 pb-1 hover:border-white transition-colors"
                    >
                        View Lookbook →
                    </Link>
                    <Link
                        href="/about"
                        className="text-white/40 text-[9px] tracking-[0.3em] uppercase border-b border-white/10 pb-1 hover:border-white/40 transition-colors"
                    >
                        Our Story
                    </Link>
                </div>
            </motion.div>
        </div>
    </section>
)
