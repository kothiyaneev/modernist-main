import Link from 'next/link';
import { Twitter, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#0a0a0a] text-white pt-24 pb-12">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">

                {/* Brand Column */}
                <div className="space-y-8">
                    <Link href="/" className="text-2xl font-serif font-bold tracking-tight block">
                        MODERNIST.
                    </Link>
                    <p className="text-white/40 text-sm leading-relaxed max-w-xs mx-auto md:mx-0 font-light">
                        Redefining everyday fashion with timeless essentials.
                    </p>
                    <div className="flex justify-center md:justify-start gap-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white hover:text-black transition-all duration-300">
                            <Instagram size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white hover:text-black transition-all duration-300">
                            <Facebook size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white hover:text-black transition-all duration-300">
                            <Twitter size={18} />
                        </a>
                    </div>
                </div>

                {/* Shop Column */}
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-8">Shop</h4>
                    <ul className="space-y-4">
                        <li><Link href="/shop/men" className="text-white/60 hover:text-white transition-colors text-sm font-light">Men</Link></li>
                        <li><Link href="/shop/women" className="text-white/60 hover:text-white transition-colors text-sm font-light">Women</Link></li>
                        <li><Link href="/new-arrivals" className="text-white/60 hover:text-white transition-colors text-sm font-light">New Arrivals</Link></li>
                        <li><Link href="/lookbook" className="text-white/60 hover:text-white transition-colors text-sm font-light">Lookbook</Link></li>
                    </ul>
                </div>

                {/* Help Column */}
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-8">Help</h4>
                    <ul className="space-y-4">
                        <li><Link href="/customer-service" className="text-white/60 hover:text-white transition-colors text-sm font-light">Customer Service</Link></li>
                        <li><Link href="/returns-exchanges" className="text-white/60 hover:text-white transition-colors text-sm font-light">Returns & Exchanges</Link></li>
                        <li><Link href="/shipping-info" className="text-white/60 hover:text-white transition-colors text-sm font-light">Shipping Info</Link></li>
                        <li><Link href="/size-guide" className="text-white/60 hover:text-white transition-colors text-sm font-light">Size Guide</Link></li>
                    </ul>
                </div>

                {/* Legal Column */}
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-8">Legal</h4>
                    <ul className="space-y-4 mb-8">
                        <li><Link href="/privacy-policy" className="text-white/60 hover:text-white transition-colors text-sm font-light">Privacy Policy</Link></li>
                        <li><Link href="/terms-of-service" className="text-white/60 hover:text-white transition-colors text-sm font-light">Terms of Service</Link></li>
                    </ul>
                </div>
            </div>

            <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/20 gap-4 container mx-auto px-6">
                <p>&copy; {currentYear} MODERNIST using Next.js & Tailwind.</p>
                <p className="font-serif tracking-widest uppercase">Designed by DeepMind</p>
            </div>
        </footer>
    );
}
