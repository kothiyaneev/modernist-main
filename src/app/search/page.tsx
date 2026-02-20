'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Search, X, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { allProducts } from '@/data/products';
import Link from 'next/link';

// New Architecture Imports
import { useFilters } from '@/hooks/useFilters';
import { FilterSidebar } from '@/components/shop/FilterSidebar';
import { MobileFilterDrawer } from '@/components/shop/MobileFilterDrawer';
import { ActiveFilterChips } from '@/components/shop/ActiveFilterChips';
import { SortBy } from '@/components/shop/SortBy';
import { ProductWall, WallProduct } from '@/components/sections/ProductWall';

function SearchContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const initialQuery = searchParams.get('q') || '';
    const [inputValue, setInputValue] = useState(initialQuery);

    // 1. First layer: Search Query Filtering
    const searchResults = useMemo(() => {
        const lowerQuery = initialQuery.toLowerCase().trim();
        if (!lowerQuery) return allProducts; // Show all if no query, or maybe empty? sticking to all for exploration

        return allProducts.filter(p =>
            p.name.toLowerCase().includes(lowerQuery) ||
            p.category.toLowerCase().includes(lowerQuery) ||
            p.description.toLowerCase().includes(lowerQuery) ||
            p.material?.toLowerCase().includes(lowerQuery) ||
            p.type?.toLowerCase().includes(lowerQuery)
        );
    }, [initialQuery]);

    // 2. Second layer: Advanced Filters (Size, Color, Price, etc.)
    const {
        filters, filteredProducts, activeFilterCount,
        toggleFabric, toggleSize, toggleColor, setPriceRange,
        setSort, toggleInStock, toggleOnSale, clearAll, removeFilter
    } = useFilters(searchResults);

    // Update input when URL changes
    useEffect(() => {
        setInputValue(initialQuery);
    }, [initialQuery]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;
        router.push(`/search?q=${encodeURIComponent(inputValue.trim())}`);
    };

    // Map to WallProduct
    const wallItems: WallProduct[] = useMemo(() => filteredProducts.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        originalPrice: p.originalPrice,
        image: p.images[0],
        hoverImage: p.images[1],
        badge: p.status === 'new' ? 'NEW' : (p.sale ? 'SALE' : (p.stockCount && p.stockCount < 5 ? 'LOW STOCK' : undefined)),
        href: `/product/${p.id}`,
        sizes: p.sizes,
        colors: p.colors?.map(c => ({ name: c, hex: c })),
        description: p.description,
        fabric: p.material
    })), [filteredProducts]);

    const popularSearches = ['Men Shirts', 'Summer Dresses', 'Denim Jackets', 'Linen', 'Silk', 'Suits'];

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Search Hero */}
            <div className="pt-28 pb-12 bg-[#fafaf8] border-b border-[#0a0a0a]/5">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h1 className="text-3xl font-serif font-bold text-[#0a0a0a] text-center mb-6">
                        {initialQuery ? `Results for "${initialQuery}"` : 'Search Collection'}
                    </h1>
                    <form onSubmit={handleSearch} className="relative mb-6">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0a0a0a]/40" />
                        <input
                            type="text"
                            value={inputValue}
                            onChange={e => setInputValue(e.target.value)}
                            placeholder="Type to search..."
                            className="w-full pl-12 pr-16 py-4 text-base bg-white border border-[#0a0a0a]/10 rounded-sm shadow-sm focus:outline-none focus:border-[#0a0a0a] transition-all font-serif placeholder:font-sans"
                        />
                        {inputValue && (
                            <button
                                type="button"
                                onClick={() => { setInputValue(''); router.push('/search'); }}
                                className="absolute right-14 top-1/2 -translate-y-1/2 p-1 text-[#0a0a0a]/40 hover:text-[#0a0a0a]"
                            >
                                <X size={18} />
                            </button>
                        )}
                        <button
                            type="submit"
                            className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#0a0a0a] text-white px-6 py-2 rounded-sm text-xs uppercase tracking-widest hover:bg-[#0a0a0a]/80 transition-colors"
                        >
                            Search
                        </button>
                    </form>

                    {!initialQuery && (
                        <div className="flex flex-wrap gap-3 justify-center">
                            <span className="text-xs uppercase tracking-widest text-[#0a0a0a]/40 pt-1.5">Trending:</span>
                            {popularSearches.map(s => (
                                <button
                                    key={s}
                                    onClick={() => { setInputValue(s); router.push(`/search?q=${encodeURIComponent(s)}`); }}
                                    className="text-xs text-[#0a0a0a]/60 bg-white border border-[#0a0a0a]/10 px-4 py-1.5 rounded-full hover:border-[#0a0a0a] hover:text-[#0a0a0a] transition-colors"
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <section className="max-w-screen-2xl mx-auto px-6 py-12">
                <div className="flex gap-12 items-start">

                    {/* Sidebar - Desktop (Only show if we have results or filters active) */}
                    {(searchResults.length > 0 || activeFilterCount > 0) && (
                        <FilterSidebar
                            filters={filters}
                            onToggleFabric={toggleFabric}
                            onToggleSize={toggleSize}
                            onToggleColor={toggleColor}
                            onSetPriceRange={setPriceRange}
                            onToggleInStock={toggleInStock}
                            onToggleOnSale={toggleOnSale}
                            onClearAll={clearAll}
                            activeFilterCount={activeFilterCount}
                            totalProducts={searchResults.length}
                            filteredCount={filteredProducts.length}
                            gender="men" // Helper for strict mock filtering if needed, largely ignored by generic logic
                        />
                    )}

                    <div className="flex-1 w-full">
                        {/* Toolbar */}
                        {searchResults.length > 0 && (
                            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between mb-8 gap-4">
                                <div className="flex flex-wrap items-center gap-4">
                                    {/* Mobile Filter Trigger */}
                                    <div className="lg:hidden">
                                        <MobileFilterDrawer
                                            filters={filters}
                                            onToggleFabric={toggleFabric}
                                            onToggleSize={toggleSize}
                                            onToggleColor={toggleColor}
                                            onSetPriceRange={setPriceRange}
                                            onToggleInStock={toggleInStock}
                                            onToggleOnSale={toggleOnSale}
                                            onClearAll={clearAll}
                                            activeFilterCount={activeFilterCount}
                                            totalProducts={searchResults.length}
                                            filteredCount={filteredProducts.length}
                                            gender="men"
                                        />
                                    </div>

                                    <ActiveFilterChips
                                        filters={filters}
                                        onRemove={removeFilter}
                                        onClearAll={clearAll}
                                        activeFilterCount={activeFilterCount}
                                    />
                                </div>

                                <div className="flex items-center justify-between w-full md:w-auto gap-6">
                                    <p className="text-xs text-[#0a0a0a]/40 tracking-wider hidden md:block">
                                        {filteredProducts.length} results
                                    </p>
                                    <SortBy value={filters.sortBy} onChange={setSort} />
                                </div>
                            </div>
                        )}

                        {/* Results */}
                        {filteredProducts.length > 0 ? (
                            <ProductWall items={wallItems} columns={3} />
                        ) : (
                            searchResults.length > 0 ? (
                                // No results after filtering, but initial query had hits
                                <div className="flex flex-col items-center justify-center py-24 text-center w-full bg-[#fafaf8] rounded-lg border border-[#0a0a0a]/5">
                                    <SlidersHorizontal size={32} className="text-[#0a0a0a]/20 mb-4" />
                                    <p className="font-serif text-xl text-[#0a0a0a] mb-2">No matches found</p>
                                    <p className="text-sm text-[#0a0a0a]/40 mb-8">Try adjusting your filters to see more results.</p>
                                    <button
                                        onClick={clearAll}
                                        className="text-[10px] tracking-widest uppercase border border-[#0a0a0a] px-6 py-3 hover:bg-[#0a0a0a] hover:text-white transition-colors"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            ) : (
                                // Initial query had no hits
                                <div className="text-center py-24">
                                    <div className="w-16 h-16 mx-auto mb-6 bg-[#fafaf8] rounded-full flex items-center justify-center">
                                        <Search size={24} className="text-[#0a0a0a]/20" />
                                    </div>
                                    <h2 className="text-2xl font-serif text-[#0a0a0a] mb-2">No results found</h2>
                                    <p className="text-[#0a0a0a]/50 mb-8 max-w-sm mx-auto text-sm">
                                        We couldn&apos;t find anything matching &quot;<strong>{initialQuery}</strong>&quot;.
                                    </p>
                                    <Link href="/shop" className="inline-block bg-[#0a0a0a] text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/80 transition-colors">
                                        Browse All
                                    </Link>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-6 h-6 border-2 border-[#0a0a0a] border-t-transparent rounded-full animate-spin"></div></div>}>
            <SearchContent />
        </Suspense>
    );
}
