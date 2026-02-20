'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { allProducts } from '@/data/products';

const getNextFridayNoon = (): Date => {
    const now = new Date();
    const result = new Date(now);
    const dayOfWeek = now.getDay();
    let daysUntilFriday = (5 - dayOfWeek + 7) % 7;
    if (daysUntilFriday === 0 && now.getHours() >= 12) {
        daysUntilFriday = 7;
    }
    result.setDate(now.getDate() + daysUntilFriday);
    result.setHours(12, 0, 0, 0);
    return result;
};

const MiniCountdown = () => {
    const [timeLeft, setTimeLeft] = useState<{ d: number, h: number, m: number, s: number } | null>(null);

    useEffect(() => {
        const target = getNextFridayNoon().getTime();
        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = target - now;
            if (distance < 0) {
                // Determine next friday again if needed, or just show 0
                // For simplicity, just reset to next friday logic on page refresh or component remount
                const newTarget = getNextFridayNoon().getTime();
                if (newTarget > now) {
                    // Recalculate
                }
            } else {
                setTimeLeft({
                    d: Math.floor(distance / (1000 * 60 * 60 * 24)),
                    h: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    m: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                    s: Math.floor((distance % (1000 * 60)) / 1000)
                });
            }
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    if (!timeLeft) return <div className="h-10"></div>;

    return (
        <div className="flex gap-8 justify-center items-center">
            {[
                { v: timeLeft.d, l: 'Days' },
                { v: timeLeft.h, l: 'Hours' },
                { v: timeLeft.m, l: 'Mins' }
            ].map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                    <span className="font-serif text-3xl md:text-4xl text-[#0a0a0a]">{String(item.v).padStart(2, '0')}</span>
                    <span className="text-[9px] uppercase tracking-widest text-gray-400 mt-1">{item.l}</span>
                </div>
            ))}
        </div>
    );
};

export default function TheDropSection() {
    // Show newest 4 products
    const thisWeeksProducts = allProducts
        .filter(p => p.status === 'new')
        .slice(0, 4);

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                {/* Header with live indicator */}
                <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-1.5 h-1.5 bg-[#0a0a0a] rounded-full animate-pulse" />
                            <p className="text-[9px] tracking-[0.3em] uppercase text-[#0a0a0a]/50">
                                Dropped This Week
                            </p>
                        </div>
                        <h2 className="font-playfair font-bold text-3xl md:text-4xl text-[#0a0a0a]">New In</h2>
                    </div>
                    <Link
                        href="/new-arrivals"
                        className="text-[9px] tracking-[0.3em] uppercase text-[#0a0a0a]/50 hover:text-[#0a0a0a] border-b border-[#0a0a0a]/20 pb-1 transition-colors"
                    >
                        See All New Arrivals →
                    </Link>
                </div>

                {/* Product Grid (Simulating AutoScrollCarousel for now with Grid) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {thisWeeksProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={{
                                id: product.id,
                                name: product.name,
                                price: product.price.toFixed(2),
                                originalPrice: product.originalPrice?.toFixed(2),
                                image: product.images[0],
                                hoverImage: product.images[1],
                                sale: product.sale,
                                isNew: product.status === 'new',
                                stockCount: product.stockCount,
                                sizes: product.sizes,
                                rating: product.rating,
                            }}
                        />
                    ))}
                </div>

                {/* "Next drop" mini countdown on homepage */}
                <div className="text-center py-12 border-t border-b border-[#0a0a0a]/5 max-w-3xl mx-auto">
                    <p className="text-[9px] tracking-[0.35em] uppercase text-[#0a0a0a]/40 mb-8">
                        Next drop countdown
                    </p>
                    <MiniCountdown />
                    <div className="mt-10">
                        <Link
                            href="/new-arrivals#notify"
                            className="inline-block text-[10px] tracking-[0.3em] uppercase border-b border-[#0a0a0a]/30 pb-1 hover:border-[#0a0a0a] transition-colors"
                        >
                            Get Early Access →
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
