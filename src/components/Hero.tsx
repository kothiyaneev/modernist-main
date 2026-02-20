'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useMagneticCursor } from '@/hooks/useMagneticCursor';

const slides = [
    {
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2076&auto=format&fit=crop',
        tag: 'SS 2025 Collection',
        title: ['Timeless', 'by Design.'],
        sub: 'Premium essentials crafted for a life well-lived.',
        cta: { label: 'Explore Collection', href: '/shop' },
    },
    {
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop',
        tag: 'New Arrivals',
        title: ['Wear the', 'Difference.'],
        sub: 'Curated fabrics. Flawless silhouettes. Enduring style.',
        cta: { label: 'Shop New In', href: '/new-arrivals' },
    },
    {
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop',
        tag: "Men's Edit",
        title: ['The Modern', 'Wardrobe.'],
        sub: 'Refined classics for the discerning gentleman.',
        cta: { label: 'Shop Men', href: '/shop/men' },
    },
];

// Word-by-word reveal animation variants
const wordVariants = {
    hidden: { y: 90, opacity: 0 },
    visible: (i: number) => ({
        y: 0,
        opacity: 1,
        transition: {
            delay: i * 0.15 + 0.2,
            duration: 0.75,
            ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
        },
    }),
};

function SlideText({ slide, visible }: { slide: typeof slides[0]; visible: boolean }) {
    const primaryBtnRef = useMagneticCursor(0.35);

    return (
        <motion.div
            className="absolute inset-x-0 bottom-0 z-20 px-10 md:px-16 lg:px-24 pb-20 md:pb-28"
            animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
            {/* Tag line */}
            <motion.div
                className="flex items-center gap-3 mb-5"
                animate={{ opacity: visible ? 1 : 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
            >
                <div className="h-px w-8 bg-white/40" />
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/50 font-semibold">{slide.tag}</p>
            </motion.div>

            {/* Headline — word-by-word reveal */}
            <div style={{ perspective: '1200px' }}>
                {slide.title.map((line, lineIdx) => (
                    <div key={lineIdx} className="overflow-hidden">
                        {line.split(' ').map((word, wordIdx) => (
                            <div key={wordIdx} className="overflow-hidden inline-block mr-4 mb-1">
                                <motion.span
                                    className={`block font-playfair font-bold text-white leading-[0.92]`}
                                    style={{ fontSize: 'clamp(2.8rem, 8vw, 7rem)' }}
                                    custom={lineIdx * 2 + wordIdx}
                                    variants={wordVariants}
                                    initial="hidden"
                                    animate={visible ? 'visible' : 'hidden'}
                                >
                                    {lineIdx === 1 && wordIdx === slide.title[1].split(' ').length - 1
                                        ? <em className="not-italic font-light text-white/80">{word}</em>
                                        : word}
                                </motion.span>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {/* Subtext */}
            <motion.p
                className="text-white/50 text-sm md:text-base font-light tracking-wide mb-9 max-w-sm leading-relaxed mt-5"
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.8, duration: 0.55, ease: 'easeOut' }}
            >
                {slide.sub}
            </motion.p>

            {/* CTAs */}
            <motion.div
                className="flex flex-wrap items-center gap-5"
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 1.0, duration: 0.55, ease: 'easeOut' }}
            >
                {/* Magnetic primary CTA */}
                <Link
                    href={slide.cta.href}
                    ref={primaryBtnRef as React.Ref<HTMLAnchorElement>}
                    onMouseEnter={() => window.__setCursorVariant?.('hover')}
                    onMouseLeave={() => window.__setCursorVariant?.('default')}
                    className="group inline-flex items-center gap-3 bg-white text-black text-[11px] font-bold uppercase tracking-[0.2em] px-7 py-3.5 hover:bg-gray-100 transition-all duration-300 hover:gap-5"
                >
                    {slide.cta.label}
                    <span className="text-gray-400 group-hover:translate-x-1 transition-transform inline-block">→</span>
                </Link>
                <Link
                    href="/shop"
                    onMouseEnter={() => window.__setCursorVariant?.('hover')}
                    onMouseLeave={() => window.__setCursorVariant?.('default')}
                    className="inline-flex items-center gap-2 text-white/60 hover:text-white text-[11px] font-medium uppercase tracking-[0.2em] transition-colors group"
                >
                    All Collections
                    <span className="h-px w-5 bg-current group-hover:w-8 transition-all duration-300 inline-block" />
                </Link>
            </motion.div>
        </motion.div>
    );
}

export default function Hero() {
    const [current, setCurrent] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    const goTo = (idx: number) => {
        if (idx === current) return;
        setIsVisible(false);
        setTimeout(() => { setCurrent(idx); setIsVisible(true); }, 480);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            const next = (current + 1) % slides.length;
            goTo(next);
        }, 6500);
        return () => clearInterval(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [current]);

    const slide = slides[current];

    return (
        <section className="relative h-screen w-full overflow-hidden bg-black">

            {/* ── Slide Images ── */}
            {slides.map((s, idx) => (
                <div
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === current ? 'opacity-100' : 'opacity-0'}`}
                >
                    <Image
                        src={s.image}
                        alt={s.title.join(' ')}
                        fill
                        priority={idx === 0}
                        className="object-cover"
                        style={{ animation: idx === current ? 'ken-burns 18s ease-in-out infinite alternate' : 'none' }}
                    />
                </div>
            ))}

            {/* ── Gradient overlays ── */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20 z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent z-10" />

            {/* ── Kinetic Text Content ── */}
            <SlideText slide={slide} visible={isVisible} />

            {/* ── Slide Indicators — right edge ── */}
            <div className="absolute right-8 md:right-14 bottom-1/2 translate-y-1/2 z-20 flex flex-col gap-3">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => goTo(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        onMouseEnter={() => window.__setCursorVariant?.('hover')}
                        onMouseLeave={() => window.__setCursorVariant?.('default')}
                        className={`rounded-full transition-all duration-400 ${idx === current ? 'h-8 w-[3px] bg-white' : 'h-3 w-[3px] bg-white/30 hover:bg-white/60'}`}
                    />
                ))}
            </div>

            {/* ── Slide Number ── */}
            <div className="absolute left-10 md:left-16 lg:left-24 bottom-10 z-20 flex items-center gap-2">
                <span className="text-white font-bold text-sm tabular-nums">{String(current + 1).padStart(2, '0')}</span>
                <div className="w-12 h-px bg-white/20 relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 bg-white/60 animate-[slideProgress_6.5s_linear_infinite]" key={current} />
                </div>
                <span className="text-white/30 text-sm tabular-nums">{String(slides.length).padStart(2, '0')}</span>
            </div>
        </section>
    );
}
