'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Package, Truck, Home, MapPin } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const STEPS = [
    { icon: Check, label: 'Confirmed', date: 'Today', status: 'completed' },
    { icon: Package, label: 'Processing', date: 'Tomorrow', status: 'current' },
    { icon: Truck, label: 'Shipped', date: 'Wed, Oct 24', status: 'upcoming' },
    { icon: Home, label: 'Delivered', date: 'Fri, Oct 26', status: 'upcoming' },
];

import { Suspense } from 'react';

function OrderConfirmationContent() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get('id');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-6 max-w-screen-lg">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                        <Check size={40} />
                    </motion.div>
                    <h1 className="font-serif text-4xl mb-4">Order Confirmed</h1>
                    <p className="text-[#0a0a0a]/60">Thank you for your purchase. Your order <span className="text-[#0a0a0a] font-medium">#{orderId}</span> has been received.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    {/* Timeline */}
                    <div className="md:col-span-2 space-y-12">
                        <div className="bg-[#fafaf8] p-8 border border-[#0a0a0a]/5 rounded-xl">
                            <h3 className="font-serif text-xl mb-8">Order Status</h3>
                            <div className="relative">
                                {/* Vertical Line */}
                                <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-[#0a0a0a]/10" />

                                <div className="space-y-8">
                                    {STEPS.map((step, idx) => {
                                        const Icon = step.icon;
                                        const isCompleted = step.status === 'completed';
                                        const isCurrent = step.status === 'current';

                                        return (
                                            <motion.div
                                                key={step.label}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: idx * 0.2 }}
                                                className="relative flex items-center gap-6"
                                            >
                                                <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors duration-500
                                                    ${isCompleted ? 'bg-[#0a0a0a] border-[#0a0a0a] text-white' : ''}
                                                    ${isCurrent ? 'bg-white border-[#0a0a0a] text-[#0a0a0a] animate-pulse' : ''}
                                                    ${!isCompleted && !isCurrent ? 'bg-white border-[#0a0a0a]/10 text-[#0a0a0a]/20' : ''}
                                                `}>
                                                    <Icon size={20} />
                                                </div>
                                                <div>
                                                    <p className={`text-sm font-medium tracking-wide uppercase ${!isCompleted && !isCurrent ? 'text-[#0a0a0a]/40' : 'text-[#0a0a0a]'}`}>
                                                        {step.label}
                                                    </p>
                                                    <p className="text-xs text-[#0a0a0a]/40 mt-1">{step.date}</p>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center text-sm border-t border-[#0a0a0a]/10 pt-8">
                            <Link href="/account/orders" className="text-[#0a0a0a]/60 hover:text-[#0a0a0a] underline underline-offset-4">
                                View Order Details
                            </Link>
                            <Link href="/" className="bg-[#0a0a0a] text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/80 transition-colors">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>

                    {/* Fake Map */}
                    <div className="bg-[#fafaf8] border border-[#0a0a0a]/5 rounded-xl overflow-hidden h-fit">
                        <div className="h-64 relative bg-gray-200">
                            {/* Placeholder Map Image */}
                            <div className="absolute inset-0 opacity-50 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center" />

                            {/* Pin */}
                            <motion.div
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 1 }}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-red-500"
                            >
                                <MapPin size={40} className="fill-current animate-bounce" />
                            </motion.div>
                        </div>
                        <div className="p-6">
                            <h4 className="font-serif text-lg mb-2">Shipping To</h4>
                            <p className="text-sm text-[#0a0a0a]/60">
                                123 Fashion Ave<br />
                                New York, NY 10001
                            </p>
                            <div className="mt-4 pt-4 border-t border-[#0a0a0a]/10 flex items-center gap-3 text-xs text-[#0a0a0a]/60">
                                <Truck size={14} />
                                <span>Estimated Arrival: Oct 26</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}

export default function OrderConfirmationPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-6 h-6 border-2 border-[#0a0a0a] border-t-transparent rounded-full animate-spin"></div></div>}>
            <OrderConfirmationContent />
        </Suspense>
    );
}
