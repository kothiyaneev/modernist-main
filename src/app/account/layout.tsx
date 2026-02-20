'use client';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { User, Package, MapPin, LogOut } from 'lucide-react';

export default function AccountLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, logout } = useAuth();
    const pathname = usePathname();

    const links = [
        { href: '/account', label: 'Profile', icon: User },
        { href: '/account/orders', label: 'Order History', icon: Package },
        { href: '/account/addresses', label: 'Addresses', icon: MapPin },
    ];

    return (
        <div className="bg-white min-h-screen flex flex-col">
            <Navbar />

            <div className="flex-1 pt-32 pb-20 container mx-auto px-6 max-w-screen-xl">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar */}
                    <aside className="lg:w-64 shrink-0">
                        <div className="mb-8">
                            <h2 className="font-serif text-2xl text-[#0a0a0a] mb-1">My Account</h2>
                            <p className="text-xs text-[#0a0a0a]/50">Welcome back, {user?.name?.split(' ')[0]}</p>
                        </div>

                        <nav className="space-y-1">
                            {links.map(link => {
                                const isActive = pathname === link.href;
                                const Icon = link.icon;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors rounded-lg
                                        ${isActive ? 'bg-[#0a0a0a] text-white' : 'text-[#0a0a0a]/70 hover:bg-gray-50'}
                                    `}
                                    >
                                        <Icon size={16} />
                                        {link.label}
                                    </Link>
                                );
                            })}
                            <button
                                onClick={logout}
                                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors rounded-lg mt-4"
                            >
                                <LogOut size={16} />
                                Sign Out
                            </button>
                        </nav>
                    </aside>

                    {/* Content */}
                    <main className="flex-1 min-h-[50vh]">
                        {children}
                    </main>
                </div>
            </div>

            <Footer />
        </div>
    );
}
