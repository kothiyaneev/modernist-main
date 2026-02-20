'use client'
import * as Slider from '@radix-ui/react-slider'
import { FilterState } from '@/types/filters'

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

const MEN_FABRICS = ['Cotton', 'Linen', 'Wool', 'Denim', 'Polyester', 'Silk', 'Leather']
const WOMEN_FABRICS = ['Cotton', 'Linen', 'Viscose', 'Silk', 'Polyester', 'Leather', 'Denim']
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36', '38']

const COLORS = [
    { name: 'Black', hex: '#0a0a0a' },
    { name: 'White', hex: '#ffffff' },
    { name: 'Navy', hex: '#0d1117' },
    { name: 'Beige', hex: '#F5F5DC' },
    { name: 'Brown', hex: '#8B4513' },
    { name: 'Grey', hex: '#808080' },
    { name: 'Olive', hex: '#556B2F' },
    { name: 'Rust', hex: '#c2541a' },
    { name: 'Blue', hex: '#4169E1' },
]

export const FilterContent = ({
    filters, onToggleFabric, onToggleSize, onToggleColor,
    onSetPriceRange, onToggleInStock, onToggleOnSale,
    onClearAll, activeFilterCount, totalProducts, filteredCount, gender
}: Props) => {
    const fabrics = gender === 'men' ? MEN_FABRICS : WOMEN_FABRICS

    return (
        <div className="flex flex-col h-full">
            {/* Product count */}
            <p className="text-xs text-[#0a0a0a]/40 mb-8">
                Showing {filteredCount} of {totalProducts}
            </p>

            {/* Quick toggles */}
            <div className="flex gap-2 mb-8">
                {[
                    { label: 'In Stock', active: filters.inStockOnly, onClick: onToggleInStock },
                    { label: 'On Sale', active: filters.onSaleOnly, onClick: onToggleOnSale },
                ].map(({ label, active, onClick }) => (
                    <button
                        key={label}
                        onClick={onClick}
                        className={`
              text-[10px] tracking-widest uppercase px-3 py-1.5 border transition-all duration-200
              ${active
                                ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                                : 'border-[#0a0a0a]/20 text-[#0a0a0a]/60 hover:border-[#0a0a0a]'
                            }
            `}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {/* Price Range — Dual Slider */}
            <div className="mb-8">
                <p className="text-xs tracking-widest uppercase text-[#0a0a0a] mb-4 font-medium">Price</p>
                <Slider.Root
                    className="relative flex items-center select-none touch-none w-full h-5"
                    value={[filters.priceRange.min, filters.priceRange.max]}
                    onValueChange={(val) => onSetPriceRange(val as [number, number])}
                    min={0}
                    max={500}
                    step={10}
                >
                    <Slider.Track className="bg-[#0a0a0a]/10 relative grow rounded-full h-px">
                        <Slider.Range className="absolute bg-[#0a0a0a] rounded-full h-full" />
                    </Slider.Track>
                    <Slider.Thumb
                        className="block w-4 h-4 bg-white border-2 border-[#0a0a0a] rounded-full hover:bg-[#0a0a0a]/5 focus:outline-none cursor-grab active:cursor-grabbing shadow-sm"
                        aria-label="Min Price"
                    />
                    <Slider.Thumb
                        className="block w-4 h-4 bg-white border-2 border-[#0a0a0a] rounded-full hover:bg-[#0a0a0a]/5 focus:outline-none cursor-grab active:cursor-grabbing shadow-sm"
                        aria-label="Max Price"
                    />
                </Slider.Root>
                <div className="flex justify-between mt-3">
                    <span className="text-xs text-[#0a0a0a]/50 font-medium">${filters.priceRange.min}</span>
                    <span className="text-xs text-[#0a0a0a]/50 font-medium">${filters.priceRange.max}</span>
                </div>
            </div>

            {/* Size Pills */}
            <div className="mb-8">
                <p className="text-xs tracking-widest uppercase text-[#0a0a0a] mb-4 font-medium">Size</p>
                <div className="flex flex-wrap gap-2">
                    {SIZES.map((size) => (
                        <button
                            key={size}
                            onClick={() => onToggleSize(size)}
                            className={`
                min-w-[2.5rem] h-10 px-2 text-xs border transition-all duration-200 flex items-center justify-center
                ${filters.sizes.includes(size)
                                    ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                                    : 'border-[#0a0a0a]/20 text-[#0a0a0a] hover:border-[#0a0a0a]'
                                }
              `}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Color Swatches */}
            <div className="mb-8">
                <p className="text-xs tracking-widest uppercase text-[#0a0a0a] mb-4 font-medium">Color</p>
                <div className="flex flex-wrap gap-3">
                    {COLORS.map(({ name, hex }) => (
                        <button
                            key={name}
                            onClick={() => onToggleColor(name)}
                            title={name}
                            className={`
                w-7 h-7 rounded-full border-2 transition-all duration-200 relative
                ${filters.colors.includes(name)
                                    ? 'border-[#0a0a0a] scale-110'
                                    : 'border-transparent hover:border-[#0a0a0a]/30'
                                }
                ${name === 'White' && !filters.colors.includes(name) ? 'border-[#0a0a0a]/20' : ''}
              `}
                            style={{ backgroundColor: hex }}
                        >
                            {filters.colors.includes(name) && name === 'White' && (
                                <span className="absolute inset-0 flex items-center justify-center text-black text-[10px]">✓</span>
                            )}
                            {filters.colors.includes(name) && name !== 'White' && (
                                <span className="absolute inset-0 flex items-center justify-center text-white text-[10px] drop-shadow-md">✓</span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Fabric Checkboxes */}
            <div className="mb-8">
                <p className="text-xs tracking-widest uppercase text-[#0a0a0a] mb-4 font-medium">Fabric</p>
                <div className="space-y-3">
                    {fabrics.map((fabric) => (
                        <label key={fabric} className="flex items-center gap-3 cursor-pointer group select-none">
                            <div
                                onClick={(e) => { e.preventDefault(); onToggleFabric(fabric); }}
                                className={`
                  w-4 h-4 border flex items-center justify-center transition-all duration-200 shrink-0
                  ${filters.fabrics.includes(fabric)
                                        ? 'bg-[#0a0a0a] border-[#0a0a0a]'
                                        : 'border-[#0a0a0a]/30 group-hover:border-[#0a0a0a]'
                                    }
                `}
                            >
                                {filters.fabrics.includes(fabric) && (
                                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </div>
                            <span className="text-sm text-[#0a0a0a]/70 group-hover:text-[#0a0a0a] transition-colors">
                                {fabric}
                            </span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    )
}
