import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About MODERNIST | Our Story, Vision & Craftsmanship',
    description: 'Discover the story behind MODERNIST — a fashion house built on the foundations of timeless design, premium materials, and conscious craftsmanship.',
};

const values = [
    {
        icon: '✦',
        title: 'Timeless Design',
        description: 'We reject fleeting trends. Every piece in our collection is designed to endure — to be worn, loved, and passed on.',
    },
    {
        icon: '◆',
        title: 'Premium Craft',
        description: 'From Italian linens to Japanese denim, we source only materials that meet our exacting standards for quality and feel.',
    },
    {
        icon: '●',
        title: 'Conscious Fashion',
        description: 'We believe in doing less, but doing it better. Fewer collections. Longer production runs. Less waste.',
    },
    {
        icon: '▲',
        title: 'Inclusive Sizing',
        description: 'Fashion is for everyone. Our collections span XS to XXL, with thoughtful cuts for all body types.',
    },
];

const milestones = [
    { year: '2018', event: 'MODERNIST founded in London with a capsule collection of 12 pieces.' },
    { year: '2019', event: 'Expanded to include Women\'s and Kids\' collections, reaching 20 countries.' },
    { year: '2021', event: 'Launched our sustainability initiative — 100% recycled packaging across all orders.' },
    { year: '2023', event: 'Opened flagship stores in New York, Paris, and Tokyo.' },
    { year: '2024', event: 'Introduced the MODERNIST Loyalty Programme, rewarding our most dedicated community members.' },
    { year: '2025', event: 'Now serving over 500,000 customers globally, with our online store generating 60% of revenue.' },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white font-sans text-gray-900">
            <Navbar />

            {/* Hero */}
            <section className="relative min-h-[70vh] flex items-end overflow-hidden bg-gray-900">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2074&auto=format&fit=crop)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
                <div className="relative z-10 container mx-auto px-6 pb-20 pt-40">
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Est. 2018 — London</p>
                    <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mb-6 max-w-3xl leading-tight">
                        Fashion Built to<br />Last a Lifetime.
                    </h1>
                    <p className="text-gray-300 text-lg max-w-xl leading-relaxed">
                        MODERNIST was born from a single conviction: that great style should outlast any season.
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-24 container mx-auto px-6 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Our Story</p>
                        <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-6 leading-tight">
                            A Vision of Enduring Elegance
                        </h2>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                MODERNIST began in 2018, in a small Shoreditch studio, with a resolute belief that the fashion industry needed to slow down. Our founder, having spent 15 years at luxury fashion houses in Paris and Milan, saw firsthand the damage that seasonal overconsumption was doing — to creativity, to craftsmanship, and to our planet.
                            </p>
                            <p>
                                The answer was MODERNIST: a house that would release fewer pieces, make them better, price them fairly, and design them to be worn for decades. Not for a season. Not for an influencer campaign. For a life.
                            </p>
                            <p>
                                Today, we dress a global community of over half a million people who believe, as we do, that what you wear says something about who you are — and that choosing quality over quantity is one of the most powerful statements you can make.
                            </p>
                        </div>
                    </div>
                    <div className="relative h-[500px]">
                        <div className="absolute inset-0 bg-gray-100 rounded-2xl overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop"
                                alt="MODERNIST atelier"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gray-900 rounded-xl overflow-hidden border-4 border-white shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=400&auto=format&fit=crop"
                                alt="MODERNIST craftsmanship"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Banner */}
            <section className="bg-gray-900 text-white py-16">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { number: '500K+', label: 'Customers Worldwide' },
                            { number: '120+', label: 'Countries Served' },
                            { number: '7', label: 'Years of Excellence' },
                            { number: '98%', label: 'Customer Satisfaction' },
                        ].map(stat => (
                            <div key={stat.label}>
                                <div className="text-4xl md:text-5xl font-playfair font-bold text-white mb-2">{stat.number}</div>
                                <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-24 container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-16">
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">What We Stand For</p>
                    <h2 className="text-4xl font-playfair font-bold text-gray-900">Our Principles</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((value, idx) => (
                        <div key={idx} className="group p-8 border border-gray-100 rounded-2xl hover:border-gray-900 hover:shadow-lg transition-all duration-300">
                            <div className="text-3xl text-gray-300 group-hover:text-gray-900 transition-colors mb-6">{value.icon}</div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">{value.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Craftsmanship Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="h-64 bg-gray-200 rounded-xl overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=800&auto=format&fit=crop" alt="fabric" className="w-full h-full object-cover" />
                            </div>
                            <div className="h-64 bg-gray-200 rounded-xl overflow-hidden mt-8">
                                <img src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop" alt="craftsmanship" className="w-full h-full object-cover" />
                            </div>
                            <div className="h-48 bg-gray-200 rounded-xl overflow-hidden -mt-8">
                                <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop" alt="details" className="w-full h-full object-cover" />
                            </div>
                            <div className="h-48 bg-gray-200 rounded-xl overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&auto=format&fit=crop" alt="collection" className="w-full h-full object-cover" />
                            </div>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">The Process</p>
                            <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-6 leading-tight">
                                Crafted with Intention, Worn with Pride.
                            </h2>
                            <div className="space-y-6">
                                {[
                                    { step: '01', title: 'Material Selection', desc: 'Every thread is chosen with the same care as the final design. We partner with certified mills across Europe and Japan.' },
                                    { step: '02', title: 'Ethical Production', desc: 'All MODERNIST pieces are manufactured in certified factories in Portugal, Turkey, and Vietnam — where workers are paid fairly.' },
                                    { step: '03', title: 'Quality Control', desc: 'Each garment passes through a rigorous 3-stage quality check before leaving our warehouse.' },
                                ].map(item => (
                                    <div key={item.step} className="flex gap-5">
                                        <span className="text-xs font-bold text-gray-300 pt-1 shrink-0">/{item.step}</span>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                                            <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-24 container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-16">
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Our Journey</p>
                    <h2 className="text-4xl font-playfair font-bold text-gray-900">Milestones</h2>
                </div>
                <div className="relative">
                    <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gray-200 hidden md:block" />
                    <div className="space-y-10">
                        {milestones.map((milestone, idx) => (
                            <div key={idx} className={`flex items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                <div className={`flex-1 ${idx % 2 === 0 ? 'md:text-right' : ''}`}>
                                    <div className="inline-block bg-gray-900 text-white text-sm font-bold px-4 py-1 rounded-full mb-2">{milestone.year}</div>
                                    <p className="text-gray-600 text-sm leading-relaxed max-w-xs">{milestone.event}</p>
                                </div>
                                <div className="hidden md:flex w-4 h-4 rounded-full bg-gray-900 border-4 border-white shadow-md shrink-0 z-10" />
                                <div className="flex-1" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-playfair font-bold mb-4">Ready to Dress with Intention?</h2>
                    <p className="text-gray-400 mb-8 max-w-md mx-auto text-sm">
                        Explore our latest collections and find pieces that will stand the test of time.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            href="/shop"
                            className="px-8 py-3 bg-white text-gray-900 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors"
                        >
                            Shop Now
                        </Link>
                        <Link
                            href="/new-arrivals"
                            className="px-8 py-3 border border-gray-600 text-white rounded-lg font-semibold text-sm hover:border-white transition-colors"
                        >
                            New Arrivals
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
