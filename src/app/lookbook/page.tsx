'use client';
import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Use same image domain as rest of app
const LOOKBOOK_ITEMS = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop',
        title: 'The Modernist Coat',
        description: 'Structured elegance for the urban nomad.',
        href: '/shop/women'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2020&auto=format&fit=crop',
        title: 'Silk & Stone',
        description: 'Contrasting textures defining the new season.',
        href: '/shop/women'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
        title: 'Noir Essentials',
        description: 'Timeless pieces in pure black.',
        href: '/shop/men'
    },
    {
        id: 4,
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1887&auto=format&fit=crop',
        title: 'Summer Solstice',
        description: 'Lightweight linens for the warmest days.',
        href: '/shop/women'
    },
    {
        id: 5,
        image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1887&auto=format&fit=crop',
        title: 'The Men\'s Edit',
        description: 'Redefining modern masculinity.',
        href: '/shop/men'
    }
];

export default function LookbookPage() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ['0%', '-300%']);

    return (
        <main className="bg-[#0a0a0a] text-white min-h-screen overflow-x-hidden">
            <Navbar />

            {/* Hero Section */}
            <section className="h-screen flex flex-col items-center justify-center text-center px-4 relative">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="font-serif text-6xl md:text-9xl mb-6 relative z-10 mix-blend-difference"
                >
                    LOOKBOOK
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-sm tracking-[0.3em] uppercase opacity-70 max-w-md"
                >
                    Spring / Summer 2026 Collection
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-12 flex flex-col items-center gap-2"
                >
                    <span className="text-[10px] tracking-widest uppercase">Scroll to Explore</span>
                    <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-white animate-scroll-down" />
                    </div>
                </motion.div>
            </section>

            {/* Horizontal Scroll Section */}
            <section ref={targetRef} className="relative h-[400vh]">
                <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                    <motion.div style={{ x }} className="flex gap-24 pl-24 pr-[80vw]">
                        {LOOKBOOK_ITEMS.map((item, index) => (
                            <div key={item.id} className="relative w-[30vw] min-w-[300px] h-[70vh] group flex-shrink-0">
                                {/* Number */}
                                <span className="absolute -top-12 left-0 text-[120px] font-serif text-white/5 leading-none select-none z-0">
                                    0{index + 1}
                                </span>

                                {/* Image Container */}
                                <div className="relative w-full h-full overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 ease-out">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                    />

                                    {/* Overlay Content */}
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-center p-8">
                                        <Link
                                            href={item.href}
                                            className="inline-block border border-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
                                        >
                                            Shop Look
                                        </Link>
                                    </div>
                                </div>

                                {/* Caption */}
                                <div className="mt-8">
                                    <h3 className="font-serif text-3xl mb-2">{item.title}</h3>
                                    <p className="text-white/60 text-sm tracking-wide">{item.description}</p>
                                </div>
                            </div>
                        ))}

                        {/* End Card */}
                        <div className="relative w-[30vw] h-[70vh] flex flex-col items-center justify-center text-center shrink-0">
                            <h3 className="font-serif text-4xl mb-6">Explore Full Collection</h3>
                            <div className="flex gap-4">
                                <Link href="/shop/men" className="text-xs tracking-widest uppercase border-b border-white pb-1 hover:opacity-70">Men</Link>
                                <Link href="/shop/women" className="text-xs tracking-widest uppercase border-b border-white pb-1 hover:opacity-70">Women</Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Credits / Footer */}
            <section className="h-screen flex items-center justify-center bg-white text-[#0a0a0a]">
                <div className="text-center">
                    <p className="text-xs tracking-widest uppercase mb-4 opacity-50">Campaign Credits</p>
                    <h2 className="font-serif text-4xl md:text-5xl mb-8">Capturing the Essence of Now</h2>
                    <Link
                        href="/new-arrivals"
                        className="bg-[#0a0a0a] text-white px-10 py-4 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/80 transition-colors"
                    >
                        Shop New Arrivals
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
