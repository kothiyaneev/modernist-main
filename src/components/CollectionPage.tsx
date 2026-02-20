'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { Filter, X, ChevronDown, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import { allProducts, Product } from '@/data/products';

interface CollectionPageProps {
    category: string;
    title: string;
    description: string;
    subCategories: string[];
    fabrics: string[];
}

const ITEMS_PER_PAGE = 9;

const priceRanges = [
    { label: 'Under $50', value: '0-50', min: 0, max: 50 },
    { label: '$50 - $100', value: '50-100', min: 50, max: 100 },
    { label: '$100 - $200', value: '100-200', min: 100, max: 200 },
    { label: '$200+', value: '200+', min: 200, max: Infinity },
];

const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const sortOptions = [
    { label: 'Featured', value: 'featured' },
    { label: 'Price: Low to High', value: 'low-high' },
    { label: 'Price: High to Low', value: 'high-low' },
    { label: 'Newest', value: 'newest' },
    { label: 'Best Selling', value: 'best-selling' },
    { label: 'On Sale', value: 'on-sale' },
];

export default function CollectionPage({ category, title, description, subCategories, fabrics }: CollectionPageProps) {
    const [selectedType, setSelectedType] = useState('All');
    const [priceFilters, setPriceFilters] = useState<string[]>([]);
    const [materialFilters, setMaterialFilters] = useState<string[]>([]);
    const [sizeFilters, setSizeFilters] = useState<string[]>([]);
    const [colorFilter, setColorFilter] = useState<string | null>(null);
    const [inStockOnly, setInStockOnly] = useState(false);
    const [sortOption, setSortOption] = useState('featured');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [currentPage, setCurrentPage] = useState(1);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    // Get products for this category
    const categoryProducts = useMemo(() => {
        return allProducts.filter(p => p.category === category);
    }, [category]);

    // Collect available colors
    const availableColors = useMemo(() => {
        const colors = new Set<string>();
        categoryProducts.forEach(p => {
            p.colors?.forEach(c => colors.add(c));
        });
        return Array.from(colors);
    }, [categoryProducts]);

    // Filter logic
    const filteredProducts = useMemo(() => {
        let result = categoryProducts.filter(product => {
            // Type filter
            if (selectedType !== 'All' && product.type !== selectedType) return false;

            // Price filter
            if (priceFilters.length > 0) {
                const price = product.price;
                const matchesPrice = priceFilters.some(range => {
                    const r = priceRanges.find(pr => pr.value === range);
                    if (!r) return false;
                    return price >= r.min && price < (r.max === Infinity ? 999999 : r.max + 0.01);
                });
                if (!matchesPrice) return false;
            }

            // Material filter
            if (materialFilters.length > 0) {
                const mat = product.material ? product.material.toLowerCase() : '';
                const matchesMat = materialFilters.some(m => mat.includes(m.toLowerCase()));
                if (!matchesMat) return false;
            }

            // Size filter
            if (sizeFilters.length > 0) {
                const hasSize = sizeFilters.some(s => product.sizes.includes(s));
                if (!hasSize) return false;
            }

            // Color filter
            if (colorFilter) {
                if (!product.colors?.includes(colorFilter)) return false;
            }

            // In stock filter
            if (inStockOnly && product.inStock === false) return false;

            return true;
        });

        // Sorting
        switch (sortOption) {
            case 'low-high':
                result = [...result].sort((a, b) => a.price - b.price);
                break;
            case 'high-low':
                result = [...result].sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                result = [...result].sort((a, b) => {
                    const dateA = a.dateAdded ? new Date(a.dateAdded).getTime() : 0;
                    const dateB = b.dateAdded ? new Date(b.dateAdded).getTime() : 0;
                    return dateB - dateA;
                });
                break;
            case 'best-selling':
                result = [...result].sort((a, b) => b.reviews - a.reviews);
                break;
            case 'on-sale':
                result = [...result].sort((a, b) => (b.sale ? 1 : 0) - (a.sale ? 1 : 0));
                break;
            default:
                // Featured: status=featured first, then bestseller, then new
                result = [...result].sort((a, b) => {
                    const statusOrder = { featured: 0, bestseller: 1, new: 2 };
                    const aOrder = a.status ? (statusOrder[a.status] ?? 3) : 3;
                    const bOrder = b.status ? (statusOrder[b.status] ?? 3) : 3;
                    return aOrder - bOrder;
                });
        }

        return result;
    }, [categoryProducts, selectedType, priceFilters, materialFilters, sizeFilters, colorFilter, inStockOnly, sortOption]);

    // Pagination
    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    const paginatedProducts = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredProducts, currentPage]);

    // Reset page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedType, priceFilters, materialFilters, sizeFilters, colorFilter, inStockOnly, sortOption]);

    // Active filters
    const activeFilters = useMemo(() => {
        const filters: { label: string; onRemove: () => void }[] = [];

        if (selectedType !== 'All') {
            filters.push({ label: selectedType, onRemove: () => setSelectedType('All') });
        }

        priceFilters.forEach(pf => {
            const range = priceRanges.find(r => r.value === pf);
            if (range) {
                filters.push({
                    label: range.label,
                    onRemove: () => setPriceFilters(prev => prev.filter(p => p !== pf))
                });
            }
        });

        materialFilters.forEach(mat => {
            filters.push({
                label: mat,
                onRemove: () => setMaterialFilters(prev => prev.filter(m => m !== mat))
            });
        });

        sizeFilters.forEach(size => {
            filters.push({
                label: `Size: ${size}`,
                onRemove: () => setSizeFilters(prev => prev.filter(s => s !== size))
            });
        });

        if (colorFilter) {
            filters.push({
                label: 'Color',
                onRemove: () => setColorFilter(null)
            });
        }

        if (inStockOnly) {
            filters.push({
                label: 'In Stock',
                onRemove: () => setInStockOnly(false)
            });
        }

        return filters;
    }, [selectedType, priceFilters, materialFilters, sizeFilters, colorFilter, inStockOnly]);

    const clearAllFilters = useCallback(() => {
        setSelectedType('All');
        setPriceFilters([]);
        setMaterialFilters([]);
        setSizeFilters([]);
        setColorFilter(null);
        setInStockOnly(false);
        setSortOption('featured');
    }, []);

    const togglePrice = (range: string) => {
        setPriceFilters(prev => prev.includes(range) ? prev.filter(p => p !== range) : [...prev, range]);
    };

    const toggleMaterial = (mat: string) => {
        setMaterialFilters(prev => prev.includes(mat) ? prev.filter(m => m !== mat) : [...prev, mat]);
    };

    const toggleSize = (size: string) => {
        setSizeFilters(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
    };

    // Check if product is "new" (added in last 7 days)
    const isNewProduct = (product: Product) => {
        if (!product.dateAdded) return false;
        const addedDate = new Date(product.dateAdded);
        const now = new Date();
        const diffDays = Math.floor((now.getTime() - addedDate.getTime()) / (1000 * 60 * 60 * 24));
        return diffDays <= 7;
    };

    // Sidebar filter component (reused for desktop & mobile)
    const FilterSidebar = ({ isMobile = false }: { isMobile?: boolean }) => (
        <div className={`space-y-8 ${isMobile ? '' : ''}`}>
            {/* Price */}
            <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 border-b border-gray-200 pb-2 mb-4">Price</h3>
                <div className="space-y-2.5">
                    {priceRanges.map(range => (
                        <label key={range.value} className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={priceFilters.includes(range.value)}
                                onChange={() => togglePrice(range.value)}
                                className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900 cursor-pointer"
                            />
                            <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{range.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Fabric */}
            <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 border-b border-gray-200 pb-2 mb-4">Fabric</h3>
                <div className="space-y-2.5">
                    {fabrics.map(fabric => (
                        <label key={fabric} className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={materialFilters.includes(fabric)}
                                onChange={() => toggleMaterial(fabric)}
                                className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900 cursor-pointer"
                            />
                            <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{fabric}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Size */}
            <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 border-b border-gray-200 pb-2 mb-4">Size</h3>
                <div className="flex flex-wrap gap-2">
                    {sizeOptions.map(size => (
                        <button
                            key={size}
                            onClick={() => toggleSize(size)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${sizeFilters.includes(size)
                                ? 'bg-gray-900 text-white border-gray-900'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                                }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Color */}
            {availableColors.length > 0 && (
                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 border-b border-gray-200 pb-2 mb-4">Color</h3>
                    <div className="flex flex-wrap gap-3">
                        {availableColors.map(color => (
                            <button
                                key={color}
                                onClick={() => setColorFilter(colorFilter === color ? null : color)}
                                className={`w-7 h-7 rounded-full border-2 transition-all shadow-sm ${colorFilter === color ? 'border-gray-900 scale-110' : 'border-gray-200 hover:border-gray-400'
                                    }`}
                                style={{ backgroundColor: color }}
                                title={color}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* In Stock Only */}
            <div>
                <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">In Stock Only</span>
                    <button
                        onClick={() => setInStockOnly(!inStockOnly)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${inStockOnly ? 'bg-gray-900' : 'bg-gray-200'
                            }`}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${inStockOnly ? 'translate-x-6' : 'translate-x-1'
                                }`}
                        />
                    </button>
                </label>
            </div>

            {/* Clear All */}
            {activeFilters.length > 0 && (
                <button
                    onClick={clearAllFilters}
                    className="w-full py-2.5 text-sm text-gray-500 underline hover:text-gray-900 transition-colors"
                >
                    Clear All Filters
                </button>
            )}
        </div>
    );

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Header */}
            <div className="pt-32 pb-12 text-center bg-gray-50 border-b border-gray-100">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">{title}</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">{description}</p>
                </div>
            </div>

            <section className="container mx-auto px-6 py-12">
                <div className="flex flex-col lg:flex-row gap-12 items-start">

                    {/* Desktop Sidebar */}
                    <aside className="hidden lg:block w-64 sticky top-28 shrink-0">
                        <FilterSidebar />
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1 w-full">

                        {/* Controls Bar */}
                        <div className="flex flex-col gap-4 mb-6">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                {/* Mobile Filter Toggle */}
                                <button
                                    className="lg:hidden w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                    onClick={() => setMobileFiltersOpen(true)}
                                >
                                    <SlidersHorizontal size={18} /> Filters
                                    {activeFilters.length > 0 && (
                                        <span className="bg-gray-900 text-white text-[10px] px-1.5 py-0.5 rounded-full ml-1">{activeFilters.length}</span>
                                    )}
                                </button>

                                {/* Category Pills */}
                                <div className="flex flex-wrap gap-2">
                                    {subCategories.map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => setSelectedType(cat)}
                                            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${selectedType === cat
                                                ? 'bg-gray-900 text-white border-gray-900'
                                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                                                }`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>

                                {/* Sort + View */}
                                <div className="flex items-center gap-4">
                                    {/* Product count */}
                                    <span className="text-sm text-gray-400 hidden md:inline whitespace-nowrap">
                                        {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
                                    </span>

                                    {/* View toggle */}
                                    <div className="flex items-center border border-gray-200 rounded overflow-hidden">
                                        <button
                                            onClick={() => setViewMode('grid')}
                                            className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-gray-600'}`}
                                        >
                                            <LayoutGrid size={16} />
                                        </button>
                                        <button
                                            onClick={() => setViewMode('list')}
                                            className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-gray-600'}`}
                                        >
                                            <List size={16} />
                                        </button>
                                    </div>

                                    {/* Sort */}
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-gray-500 hidden md:inline">Sort:</span>
                                        <div className="relative">
                                            <select
                                                value={sortOption}
                                                onChange={(e) => setSortOption(e.target.value)}
                                                className="appearance-none bg-transparent border border-gray-200 pl-3 pr-8 py-2 rounded text-sm focus:outline-none focus:border-gray-400 cursor-pointer"
                                            >
                                                {sortOptions.map(opt => (
                                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                                ))}
                                            </select>
                                            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Active Filter Chips */}
                            {activeFilters.length > 0 && (
                                <div className="flex flex-wrap gap-2 items-center">
                                    <span className="text-xs text-gray-400 uppercase tracking-wider mr-1">Active:</span>
                                    {activeFilters.map((filter, idx) => (
                                        <button
                                            key={idx}
                                            onClick={filter.onRemove}
                                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors group"
                                        >
                                            {filter.label}
                                            <X size={12} className="text-gray-400 group-hover:text-gray-700" />
                                        </button>
                                    ))}
                                    <button
                                        onClick={clearAllFilters}
                                        className="text-xs text-gray-400 hover:text-gray-900 underline ml-2 transition-colors"
                                    >
                                        Clear all
                                    </button>
                                </div>
                            )}

                            {/* Mobile product count */}
                            <span className="text-sm text-gray-400 md:hidden">
                                {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
                            </span>
                        </div>

                        {/* Products */}
                        {paginatedProducts.length > 0 ? (
                            <>
                                {viewMode === 'grid' ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {paginatedProducts.map(product => (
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
                                                    isNew: isNewProduct(product),
                                                    stockCount: product.stockCount,
                                                    sizes: product.sizes,
                                                    rating: product.rating,
                                                }}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        {paginatedProducts.map(product => (
                                            <ListProductCard key={product.id} product={product} isNew={isNewProduct(product)} />
                                        ))}
                                    </div>
                                )}

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className="flex justify-center items-center gap-2 mt-12">
                                        <button
                                            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                            disabled={currentPage === 1}
                                            className="px-4 py-2 text-sm border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Previous
                                        </button>
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                            <button
                                                key={page}
                                                onClick={() => setCurrentPage(page)}
                                                className={`w-10 h-10 text-sm rounded transition-all ${currentPage === page
                                                    ? 'bg-gray-900 text-white'
                                                    : 'border border-gray-200 hover:bg-gray-50'
                                                    }`}
                                            >
                                                {page}
                                            </button>
                                        ))}
                                        <button
                                            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                            disabled={currentPage === totalPages}
                                            className="px-4 py-2 text-sm border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-20 bg-gray-50 rounded-lg">
                                <div className="mb-4 inline-flex p-4 bg-white rounded-full shadow-sm">
                                    <Filter size={28} className="text-gray-300" />
                                </div>
                                <p className="text-xl text-gray-600 font-medium mb-2">No products found</p>
                                <p className="text-gray-400 text-sm mb-6">Try adjusting your filters to find what you&apos;re looking for.</p>
                                <button
                                    onClick={clearAllFilters}
                                    className="px-6 py-2.5 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Mobile Filter Drawer */}
            {mobileFiltersOpen && (
                <div className="lg:hidden fixed inset-0 z-[60]">
                    <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFiltersOpen(false)} />
                    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto animate-slide-up">
                        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center z-10">
                            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                            <button
                                onClick={() => setMobileFiltersOpen(false)}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <div className="px-6 py-6">
                            <FilterSidebar isMobile />
                        </div>
                        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4">
                            <button
                                onClick={() => setMobileFiltersOpen(false)}
                                className="w-full py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
                            >
                                Show {filteredProducts.length} Results
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </main>
    );
}

// List view card
import Link from 'next/link';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useCartStore } from '@/store/cartStore';

function ListProductCard({ product, isNew }: { product: Product; isNew: boolean }) {
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const { addItem: addToCart } = useCartStore();
    const isIn = isInWishlist(product.id);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);

    const toggleWishlist = () => {
        if (isIn) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0]
            });
        }
    };

    const handleAddToCart = () => {
        addToCart({
            id: String(product.id),
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice, // Include originalPrice
            image: product.images[0],
            quantity: 1,
            selectedSize: selectedSize || product.sizes[0] || 'M',
            href: `/product/${product.id}` // Add href
        });
    };

    const discountPercent = product.originalPrice
        ? Math.round((1 - product.price / product.originalPrice) * 100)
        : 0;

    return (
        <div className="flex gap-6 p-4 bg-white border border-gray-100 rounded-lg hover:shadow-lg transition-all duration-300 group">
            {/* Image */}
            <Link href={`/product/${product.id}`} className="w-40 h-52 shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </Link>

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                    <div className="flex items-start justify-between mb-2">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                {isNew && (
                                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 bg-gray-900 text-white rounded tracking-wide">New</span>
                                )}
                                {product.sale && (
                                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 bg-red-500 text-white rounded tracking-wide">
                                        Sale {discountPercent > 0 ? `-${discountPercent}%` : ''}
                                    </span>
                                )}
                                {product.stockCount !== undefined && product.stockCount <= 5 && product.stockCount > 0 && (
                                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 bg-amber-100 text-amber-700 rounded tracking-wide">Low Stock</span>
                                )}
                            </div>
                            <Link href={`/product/${product.id}`}>
                                <h3 className="text-lg font-medium text-gray-900 hover:text-gray-600 transition-colors">{product.name}</h3>
                            </Link>
                        </div>
                        <button
                            onClick={toggleWishlist}
                            className={`p-2 rounded-full transition-colors ${isIn ? 'text-red-500' : 'text-gray-300 hover:text-red-500'}`}
                        >
                            <Heart size={20} className={isIn ? 'fill-current' : ''} />
                        </button>
                    </div>

                    <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-200'} />
                        ))}
                        <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
                    </div>

                    <p className="text-sm text-gray-500 line-clamp-2 mb-3">{product.description}</p>
                    <p className="text-xs text-gray-400">Material: {product.material}</p>
                </div>

                <div className="flex items-end justify-between">
                    <div>
                        <div className="flex items-baseline gap-2 mb-3">
                            <span className="text-xl font-semibold text-gray-900">${product.price.toFixed(2)}</span>
                            {product.originalPrice && (
                                <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                            )}
                        </div>

                        {/* Inline size selector */}
                        <div className="flex flex-wrap gap-1.5">
                            {product.sizes.slice(0, 6).map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`px-2.5 py-1 text-xs border rounded transition-all ${selectedSize === size
                                        ? 'bg-gray-900 text-white border-gray-900'
                                        : 'border-gray-200 text-gray-500 hover:border-gray-400'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
                    >
                        <ShoppingBag size={16} /> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}
