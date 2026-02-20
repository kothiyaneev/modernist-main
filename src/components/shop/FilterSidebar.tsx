'use client'
import { FilterState } from '@/types/filters'
import { FilterContent } from './FilterContent'

type Props = {
    filters: FilterState
    onToggleFabric: (f: string) => void
    onToggleSize: (s: string) => void
    onToggleColor: (c: string) => void
    onSetPriceRange: (r: [number, number]) => void
    onToggleInStock: () => void
    onToggleOnSale: () => void
    onClearAll: () => void
    activeFilterCount: number
    totalProducts: number
    filteredCount: number
    gender: 'men' | 'women'
}

export const FilterSidebar = (props: Props) => {
    return (
        <aside className="w-64 shrink-0 sticky top-24 self-start h-fit hidden lg:block">

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <span className="text-xs tracking-widest uppercase text-[#0a0a0a] font-medium">
                    Filters {props.activeFilterCount > 0 && `(${props.activeFilterCount})`}
                </span>
                {props.activeFilterCount > 0 && (
                    <button
                        onClick={props.onClearAll}
                        className="text-xs tracking-wider text-[#0a0a0a]/40 hover:text-[#0a0a0a] underline underline-offset-2 transition-colors"
                    >
                        Clear All
                    </button>
                )}
            </div>

            <FilterContent {...props} />
        </aside>
    )
}
