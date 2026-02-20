'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { KineticLogo } from '@/components/ui/KineticLogo';
import Image from 'next/image';

type Props = {
    children: React.ReactNode;
    image?: string;
    title: string;
    subtitle?: string;
}

export const AuthLayout = ({ children, image, title, subtitle }: Props) => {
    return (
        <main className="min-h-screen grid lg:grid-cols-2 bg-white">
            {/* Left Panel: Form */}
            <div className="flex flex-col justify-center px-8 sm:px-12 lg:px-24 xl:px-32 relative py-12 lg:py-0">
                <div className="absolute top-8 left-8 sm:left-12 lg:left-24 xl:left-32">
                    <Link href="/" className="inline-block" aria-label="Home">
                        {/* Placeholder for KineticLogo if not available, using simple text for now to be safe, or just the component if reliable */}
                        <span className="font-serif text-2xl tracking-tight font-bold text-[#0a0a0a]">MODERNIST.</span>
                    </Link>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <h1 className="font-serif text-3xl sm:text-4xl text-[#0a0a0a] mb-3">{title}</h1>
                    {subtitle && <p className="text-[#0a0a0a]/50 text-sm mb-10">{subtitle}</p>}

                    {children}
                </motion.div>

                <div className="mt-12 text-xs text-[#0a0a0a]/30 text-center lg:text-left">
                    &copy; {new Date().getFullYear()} Modernist. All rights reserved.
                </div>
            </div>

            {/* Right Panel: Image/Editorial */}
            <div className="hidden lg:block relative bg-[#f5f5f3] overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src={image || "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=2073&auto=format&fit=crop"}
                        alt="Editorial"
                        fill
                        className="object-cover opacity-90"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/10" />
                </div>

                <div className="absolute bottom-12 left-12 right-12 text-white">
                    <p className="text-xs tracking-[0.3em] uppercase mb-4 opacity-80">The Edit</p>
                    <p className="font-serif text-4xl leading-tight max-w-lg">
                        "Fashion is the armor to survive the reality of everyday life."
                    </p>
                    <p className="mt-4 text-xs opacity-60">— Bill Cunningham</p>
                </div>
            </div>
        </main>
    )
}
