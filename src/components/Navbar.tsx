'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
    Search, ShoppingBag, Menu, X, User, Heart,
    ChevronRight, LogOut, Package, IdCard, ArrowRight
} from 'lucide-react';

import { useCartStore } from '@/store/cartStore'; // Updated to use zustand
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import { allProducts, Product } from '@/data/products';
import { KineticLogo } from '@/components/ui/KineticLogo';
import { KineticNavLink } from '@/components/ui/KineticNavLink';
import { FullScreenNav } from '@/components/layout/FullScreenNav';

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/shop/kids', label: 'Kids' },
    { href: '/new-arrivals', label: 'New Arrivals' },
    { href: '/about', label: 'About' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Updated cart hook
    const count = useCartStore((state) => state.count);

    const { wishlist } = useWishlist();
    const { user, logout } = useAuth();
    const router = useRouter();

    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<Product[]>([]);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);

    const [isUserOpen, setIsUserOpen] = useState(false);
    const userRef = useRef<HTMLDivElement>(null);

    // FullScreenNav state
    const [fsNavOpen, setFsNavOpen] = useState(false);
    const [activeGender, setActiveGender] = useState<'men' | 'women' | null>(null);

    const wishlistCount = wishlist.length;

    const openGenderNav = (gender: 'men' | 'women') => {
        setFsNavOpen(true);
        setActiveGender(gender);
    };

    const closeFsNav = () => {
        setFsNavOpen(false);
        setActiveGender(null);
    };

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', onScroll, { passive: true });
        const onOutside = (e: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(e.target as Node)) setIsSearchOpen(false);
            if (userRef.current && !userRef.current.contains(e.target as Node)) setIsUserOpen(false);
        };
        document.addEventListener('mousedown', onOutside);
        return () => {
            window.removeEventListener('scroll', onScroll);
            document.removeEventListener('mousedown', onOutside);
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen || fsNavOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen, fsNavOpen]);

    const handleSearch = (q: string) => {
        setSearchQuery(q);
        const lq = q.toLowerCase().trim();
        setSearchResults(
            !lq
                ? allProducts.slice(0, 5)
                : allProducts.filter(p =>
                    p.name.toLowerCase().includes(lq) ||
                    p.category.toLowerCase().includes(lq) ||
                    p.description.toLowerCase().includes(lq)
                ).slice(0, 7)
        );
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    const gotoProduct = (id: number) => {
        router.push(`/product/${id}`);
        setIsSearchOpen(false);
        setSearchQuery('');
    };

    return (
        <nav
            className={`hidden lg:block fixed top-[40px] left-0 w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]
                ${isScrolled
                    ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-[#0a0a0a]/5 py-3'
                    : 'bg-transparent py-6'
                }
            `}
        >
            {/* Fullscreen Navigation Overlay */}
            <FullScreenNav isOpen={fsNavOpen} activeGender={activeGender} onClose={closeFsNav} />

            <div className="max-w-screen-2xl mx-auto px-6 flex items-center justify-between">

                {/* Left: Desktop Menu & Brand */}
                <div className="flex items-center gap-12">
                    <Link href="/" className="z-50 relative group" aria-label="Modernist Home">
                        <KineticLogo />
                    </Link>

                    {/* Desktop Center Links */}
                    <div className="hidden lg:flex items-center gap-8">
                        <div
                            onMouseEnter={() => { }} // Could trigger pre-fetch
                            onClick={() => openGenderNav('men')}
                            className="cursor-pointer text-xs font-medium tracking-[0.15em] uppercase text-[#0a0a0a]/70 hover:text-[#0a0a0a] transition-colors relative group py-2"
                        >
                            Men
                            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[#0a0a0a] transition-all duration-300 group-hover:w-full" />
                        </div>
                        <div
                            onClick={() => openGenderNav('women')}
                            className="cursor-pointer text-xs font-medium tracking-[0.15em] uppercase text-[#0a0a0a]/70 hover:text-[#0a0a0a] transition-colors relative group py-2"
                        >
                            Women
                            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[#0a0a0a] transition-all duration-300 group-hover:w-full" />
                        </div>

                        {NAV_LINKS.filter(l => l.href !== '/').map((link) => (
                            <KineticNavLink key={link.href} href={link.href}>
                                {link.label}
                            </KineticNavLink>
                        ))}
                    </div>
                </div>

                {/* Right: Icons */}
                <div className="flex items-center gap-6">

                    {/* Search - Expandable */}
                    <div ref={searchRef} className="relative hidden md:block">
                        <div className={`flex items-center transition-all duration-300 ${isSearchOpen ? 'w-64 border-b border-[#0a0a0a]' : 'w-8'}`}>
                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className="text-[#0a0a0a] hover:opacity-70 transition-opacity"
                            >
                                <Search size={20} strokeWidth={1.5} />
                            </button>
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => handleSearch(e.target.value)}
                                onKeyDown={handleKeyDown}
                                onFocus={() => setIsSearchOpen(true)}
                                className={`ml-3 bg-transparent text-sm focus:outline-none placeholder:text-[#0a0a0a]/30 transition-all duration-300 w-full
                                    ${isSearchOpen ? 'opacity-100 visible pb-1' : 'opacity-0 invisible w-0'}
                                `}
                            />
                            {isSearchOpen && (
                                <button onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }} className="ml-2 hover:bg-gray-100 rounded-full p-1">
                                    <X size={14} />
                                </button>
                            )}
                        </div>

                        {/* Search Results Dropdown */}
                        {isSearchOpen && searchQuery && (
                            <div className="absolute top-full right-0 mt-4 w-80 bg-white shadow-xl border border-[#0a0a0a]/5 p-4 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                                <p className="text-[10px] tracking-widest uppercase text-[#0a0a0a]/40 mb-3">
                                    {searchResults.length > 0 ? 'Suggestions' : 'No results found'}
                                </p>
                                <div className="space-y-3">
                                    {searchResults.map(p => (
                                        <div
                                            key={p.id}
                                            onClick={() => gotoProduct(p.id)}
                                            className="flex items-center gap-3 cursor-pointer group hover:bg-[#fafaf8] p-2 -mx-2 rounded transition-colors"
                                        >
                                            <div className="w-10 h-12 bg-[#f0f0f0] relative shrink-0">
                                                <Image src={p.images[0]} alt="" fill className="object-cover" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-[#0a0a0a] group-hover:underline decoration-1 underline-offset-2">{p.name}</p>
                                                <p className="text-xs text-[#0a0a0a]/50">${p.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                    {searchResults.length > 0 && (
                                        <Link
                                            href={`/search?q=${encodeURIComponent(searchQuery)}`}
                                            onClick={() => setIsSearchOpen(false)}
                                            className="block text-center mt-3 text-xs uppercase tracking-widest border-t border-[#0a0a0a]/10 pt-3 hover:text-[#0a0a0a]/60"
                                        >
                                            View All Results
                                        </Link>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* User */}
                    <div ref={userRef} className="relative hidden md:block">
                        <button
                            onClick={() => setIsUserOpen(!isUserOpen)}
                            className="text-[#0a0a0a] hover:scale-110 transition-transform duration-300"
                        >
                            <User size={20} strokeWidth={1.5} />
                        </button>
                        {isUserOpen && (
                            <div className="absolute top-full right-0 mt-4 w-48 bg-white shadow-xl border border-[#0a0a0a]/5 py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                                {user ? (
                                    <>
                                        <div className="px-4 py-3 border-b border-[#0a0a0a]/5 mb-1">
                                            <p className="text-xs text-[#0a0a0a]/50 mb-0.5">Signed in as</p>
                                            <p className="text-sm font-medium truncate">{user.name}</p>
                                        </div>
                                        <Link href="/account" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-[#fafaf8] transition-colors">
                                            <IdCard size={14} /> My Account
                                        </Link>
                                        <Link href="/account/orders" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-[#fafaf8] transition-colors">
                                            <Package size={14} /> Orders
                                        </Link>
                                        <button onClick={logout} className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors mt-1 border-t border-[#0a0a0a]/5">
                                            <LogOut size={14} /> Sign Out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" className="block px-4 py-2 text-sm hover:bg-[#fafaf8] transition-colors">Sign In</Link>
                                        <Link href="/register" className="block px-4 py-2 text-sm hover:bg-[#fafaf8] transition-colors">Create Account</Link>
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    <Link href="/wishlist" className="hidden md:block relative text-[#0a0a0a] hover:scale-110 transition-transform duration-300">
                        <Heart size={20} strokeWidth={1.5} />
                        {wishlistCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 bg-[#0a0a0a] text-white text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    <Link href="/cart" className="relative text-[#0a0a0a] hover:scale-110 transition-transform duration-300">
                        <ShoppingBag size={20} strokeWidth={1.5} />
                        {count > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 bg-[#0a0a0a] text-white text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full">
                                {count}
                            </span>
                        )}
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-[#0a0a0a]"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Backdrop */}
            <div className={`fixed inset-0 bg-[#0a0a0a]/50 z-40 transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsOpen(false)} />

            {/* Mobile Sidebar */}
            <div
                className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-50 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] md:hidden
                    ${isOpen ? 'translate-x-0' : 'translate-x-full'}
                `}
            >
                <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between p-6 border-b border-[#0a0a0a]/5">
                        <span className="font-playfair text-xl tracking-tight font-medium">Menu</span>
                        <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-[#fafaf8] rounded-full transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">
                        {/* Mobile Main Links */}
                        <div className="space-y-6">
                            <Link href="/shop/men" onClick={() => setIsOpen(false)} className="flex items-center justify-between text-2xl font-serif text-[#0a0a0a]">
                                Men <ArrowRight size={18} className="-rotate-45 text-[#0a0a0a]/30" />
                            </Link>
                            <Link href="/shop/women" onClick={() => setIsOpen(false)} className="flex items-center justify-between text-2xl font-serif text-[#0a0a0a]">
                                Women <ArrowRight size={18} className="-rotate-45 text-[#0a0a0a]/30" />
                            </Link>
                        </div>

                        <hr className="border-[#0a0a0a]/5" />

                        <div className="space-y-4">
                            {NAV_LINKS.map(link => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-sm tracking-widest uppercase text-[#0a0a0a]/70"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        <hr className="border-[#0a0a0a]/5" />

                        <div className="space-y-4">
                            <Link href="/wishlist" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-sm">
                                <Heart size={16} /> Wishlist ({wishlistCount})
                            </Link>
                            <Link href="/account" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-sm">
                                <User size={16} /> Account
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Footer */}
                    <div className="p-6 bg-[#fafaf8] border-t border-[#0a0a0a]/5">
                        {!user ? (
                            <Link href="/login" onClick={() => setIsOpen(false)} className="block w-full bg-[#0a0a0a] text-white text-center py-4 text-xs tracking-widest uppercase">
                                Sign In / Register
                            </Link>
                        ) : (
                            <button onClick={() => { logout(); setIsOpen(false); }} className="block w-full border border-[#0a0a0a]/20 text-[#0a0a0a] text-center py-4 text-xs tracking-widest uppercase">
                                Sign Out
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
