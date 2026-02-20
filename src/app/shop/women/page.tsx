'use client'
import { useFilters } from '@/hooks/useFilters'
import { FilterSidebar } from '@/components/shop/FilterSidebar'
import { MobileFilterDrawer } from '@/components/shop/MobileFilterDrawer'
import { ActiveFilterChips } from '@/components/shop/ActiveFilterChips'
import { SortBy } from '@/components/shop/SortBy'
import { ProductWall, WallProduct } from '@/components/sections/ProductWall'
import { allProducts } from '@/data/products'
import { useMemo } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AnnouncementBar from '@/components/AnnouncementBar'

// Filter initial set
const WOMEN_PRODUCTS = allProducts.filter(p => p.category === 'Women')

export default function WomenCollectionPage() {
    const {
        filters, filteredProducts, activeFilterCount,
        toggleFabric, toggleSize, toggleColor, setPriceRange,
        setSort, toggleInStock, toggleOnSale, clearAll, removeFilter
    } = useFilters(WOMEN_PRODUCTS)

    // Map to WallProduct format
    const wallItems: WallProduct[] = useMemo(() => filteredProducts.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        originalPrice: p.originalPrice,
        image: p.images[0],
        hoverImage: p.images[1],
        badge: p.status === 'new' ? 'NEW' : (p.sale ? 'SALE' : (p.stockCount && p.stockCount < 5 ? 'LOW STOCK' : undefined)),
        href: `/product/${p.id}`,
        sizes: p.sizes
    })), [filteredProducts])

    return (
        <main className="min-h-screen bg-white">
            <AnnouncementBar />
            <Navbar />

            {/* Page Header */}
            <div className="text-center py-16 bg-[#fafaf8]">
                <h1 className="font-serif text-5xl text-[#0a0a0a] mb-3">Women's Collection</h1>
                <p className="text-sm text-[#0a0a0a]/50 max-w-md mx-auto">
                    Elegance and versatility for every occasion.
                </p>
            </div>

            <div className="flex gap-12 px-8 py-8 max-w-screen-2xl mx-auto items-start">
                {/* Sidebar - Desktop */}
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
                    totalProducts={WOMEN_PRODUCTS.length}
                    filteredCount={filteredProducts.length}
                    gender="women"
                />

                {/* Main content */}
                <div className="flex-1 w-full">
                    {/* Toolbar */}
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
                                    totalProducts={WOMEN_PRODUCTS.length}
                                    filteredCount={filteredProducts.length}
                                    gender="women"
                                />
                            </div>

                            <ActiveFilterChips
                                filters={filters}
                                onRemove={removeFilter}
                                onClearAll={clearAll}
                                activeFilterCount={activeFilterCount}
                            />
                        </div>

                        <div className="flex items-center justify-between w-full md:w-auto">
                            {/* Product count visible on mobile */}
                            <p className="text-xs text-[#0a0a0a]/40 tracking-wider md:hidden">
                                {filteredProducts.length} products
                            </p>
                            <SortBy value={filters.sortBy} onChange={setSort} />
                        </div>
                    </div>

                    {/* Product count - desktop only */}
                    <p className="text-xs text-[#0a0a0a]/40 mb-6 tracking-wider hidden md:block">
                        {filteredProducts.length} products found
                    </p>

                    {/* Product grid or empty state */}
                    {filteredProducts.length === 0 ? (
                        <EmptyFilterState onClearAll={clearAll} />
                    ) : (
                        <ProductWall items={wallItems} columns={3} />
                    )}
                </div>
            </div>

            <Footer />
        </main>
    )
}

// Empty state component
const EmptyFilterState = ({ onClearAll }: { onClearAll: () => void }) => (
    <div className="flex flex-col items-center justify-center py-24 text-center w-full">
        <div className="w-16 h-16 border border-[#0a0a0a]/10 rounded-full flex items-center justify-center mb-6">
            <svg className="w-6 h-6 text-[#0a0a0a]/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        </div>
        <p className="font-serif text-xl text-[#0a0a0a] mb-2">No products found</p>
        <p className="text-sm text-[#0a0a0a]/40 mb-8">Try adjusting your filters</p>
        <button
            onClick={onClearAll}
            className="text-[10px] tracking-widest uppercase border border-[#0a0a0a] px-6 py-3 hover:bg-[#0a0a0a] hover:text-white transition-colors"
        >
            Clear All Filters
        </button>
    </div>
)
