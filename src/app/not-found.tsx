'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
    return (
        <main className="min-h-screen bg-white flex flex-col">
            <Navbar />

            <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#0a0a0a]/40 mb-4">
                        404 Error
                    </p>
                    <h1 className="font-serif text-6xl md:text-9xl text-[#0a0a0a] mb-6">
                        Lost?
                    </h1>
                    <p className="text-lg text-[#0a0a0a]/60 max-w-md mx-auto mb-10 leading-relaxed font-light">
                        The page you are looking for has been moved, deleted, or possibly never existed.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/"
                            className="bg-[#0a0a0a] text-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/80 transition-all"
                        >
                            Return Home
                        </Link>
                        <Link
                            href="/shop"
                            className="border border-[#0a0a0a]/20 text-[#0a0a0a] px-8 py-4 text-xs tracking-widest uppercase hover:border-[#0a0a0a] transition-all"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
