import { useState, useCallback, useMemo } from 'react'
import { FilterState, DEFAULT_FILTERS, SortOption } from '@/types/filters'
import { Product } from '@/data/products'

// Shared color mapping - ensuring consistency with Sidebar
const COLOR_MAP: Record<string, string> = {
    'Black': '#0A0A0A',
    'White': '#FFFFFF',
    'Navy': '#0d1117', // Close enough for demo
    'Beige': '#F5F5DC', // Beige/Cream
    'Brown': '#8B4513',
    'Grey': '#808080',
    'Olive': '#556B2F',
    'Rust': '#c2541a', // Not in mock data effectively but okay
    'Blue': '#4169E1'
}

// Add Reverse Map for fuzzy matching if needed, but strict is safer for now.
// Note: Mock data uses specific hexes like #0A0A0A. 

export const useFilters = (allProducts: Product[]) => {
    const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)

    // Toggle fabric filter
    const toggleFabric = useCallback((fabric: string) => {
        setFilters(prev => ({
            ...prev,
            fabrics: prev.fabrics.includes(fabric)
                ? prev.fabrics.filter(f => f !== fabric)
                : [...prev.fabrics, fabric]
        }))
    }, [])

    // Toggle size filter
    const toggleSize = useCallback((size: string) => {
        setFilters(prev => ({
            ...prev,
            sizes: prev.sizes.includes(size)
                ? prev.sizes.filter(s => s !== size)
                : [...prev.sizes, size]
        }))
    }, [])

    // Toggle color filter
    const toggleColor = useCallback((color: string) => {
        setFilters(prev => ({
            ...prev,
            colors: prev.colors.includes(color)
                ? prev.colors.filter(c => c !== color)
                : [...prev.colors, color]
        }))
    }, [])

    // Set price range
    const setPriceRange = useCallback((range: [number, number]) => {
        setFilters(prev => ({
            ...prev,
            priceRange: { min: range[0], max: range[1] }
        }))
    }, [])

    // Set sort
    const setSort = useCallback((sort: SortOption) => {
        setFilters(prev => ({ ...prev, sortBy: sort }))
    }, [])

    // Toggle boolean filters
    const toggleInStock = useCallback(() => {
        setFilters(prev => ({ ...prev, inStockOnly: !prev.inStockOnly }))
    }, [])

    const toggleOnSale = useCallback(() => {
        setFilters(prev => ({ ...prev, onSaleOnly: !prev.onSaleOnly }))
    }, [])

    // Clear all filters
    const clearAll = useCallback(() => setFilters(DEFAULT_FILTERS), [])

    // Remove single active filter
    const removeFilter = useCallback((type: keyof FilterState, value?: string) => {
        setFilters(prev => {
            switch (type) {
                case 'fabrics': return { ...prev, fabrics: prev.fabrics.filter(f => f !== value) }
                case 'sizes': return { ...prev, sizes: prev.sizes.filter(s => s !== value) }
                case 'colors': return { ...prev, colors: prev.colors.filter(c => c !== value) }
                case 'inStockOnly': return { ...prev, inStockOnly: false }
                case 'onSaleOnly': return { ...prev, onSaleOnly: false }
                case 'priceRange': return { ...prev, priceRange: DEFAULT_FILTERS.priceRange }
                default: return prev
            }
        })
    }, [])

    // Count active filters
    const activeFilterCount = useMemo(() => {
        let count = 0
        if (filters.fabrics.length) count += filters.fabrics.length
        if (filters.sizes.length) count += filters.sizes.length
        if (filters.colors.length) count += filters.colors.length
        if (filters.inStockOnly) count++
        if (filters.onSaleOnly) count++
        if (filters.priceRange.min > 0 || filters.priceRange.max < 500) count++
        return count
    }, [filters])

    // Apply filters and sort
    const filteredProducts = useMemo(() => {
        let result = [...allProducts]

        // Price range
        result = result.filter(p =>
            p.price >= filters.priceRange.min && p.price <= filters.priceRange.max
        )

        // Fabric - using 'material' from Product
        if (filters.fabrics.length > 0) {
            result = result.filter(p =>
                filters.fabrics.some(f => p.material.toLowerCase().includes(f.toLowerCase()))
            )
        }

        // Size
        if (filters.sizes.length > 0) {
            result = result.filter(p =>
                filters.sizes.some(s => p.sizes.includes(s))
            )
        }

        // Color
        if (filters.colors.length > 0) {
            result = result.filter(p =>
                filters.colors.some(colorName => {
                    // Map color name to hex, then check if product colors (hexes) include it
                    const hex = COLOR_MAP[colorName]
                    // Use case-insensitive check if we stored hexes differently in products, but products.ts has uppercase hex usually. 
                    // We'll normalize to be safe.
                    return p.colors?.some(c => c.toUpperCase() === hex?.toUpperCase())
                })
            )
        }

        // In stock
        if (filters.inStockOnly) {
            result = result.filter(p => p.inStock)
        }

        // On sale
        if (filters.onSaleOnly) {
            result = result.filter(p => p.sale || (p.originalPrice && p.price < p.originalPrice))
        }

        // Sort
        switch (filters.sortBy) {
            case 'price-asc': result.sort((a, b) => a.price - b.price); break
            case 'price-desc': result.sort((a, b) => b.price - a.price); break
            case 'newest': result.sort((a, b) => new Date(b.dateAdded || 0).getTime() - new Date(a.dateAdded || 0).getTime()); break
            // best-selling not really in mock data, using rating/reviews as proxy or just random
            case 'best-selling': result.sort((a, b) => b.reviews - a.reviews); break
            case 'on-sale': result = result.filter(p => p.sale).concat(result.filter(p => !p.sale)); break
            default: break // 'featured' — keep original order (id)
        }

        return result
    }, [allProducts, filters])

    return {
        filters,
        filteredProducts,
        activeFilterCount,
        toggleFabric,
        toggleSize,
        toggleColor,
        setPriceRange,
        setSort,
        toggleInStock,
        toggleOnSale,
        clearAll,
        removeFilter
    }
}
