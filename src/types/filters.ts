export type SortOption =
    | 'featured'
    | 'price-asc'
    | 'price-desc'
    | 'newest'
    | 'best-selling'
    | 'on-sale'

export type PriceRange = {
    min: number
    max: number
}

export type FilterState = {
    priceRange: PriceRange
    fabrics: string[]
    sizes: string[]
    colors: string[]
    inStockOnly: boolean
    onSaleOnly: boolean
    sortBy: SortOption
}

export const DEFAULT_FILTERS: FilterState = {
    priceRange: { min: 0, max: 500 },
    fabrics: [],
    sizes: [],
    colors: [],
    inStockOnly: false,
    onSaleOnly: false,
    sortBy: 'featured'
}
