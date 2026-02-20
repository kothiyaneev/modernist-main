'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { FilterState } from '@/types/filters'

type Props = {
    filters: FilterState
    onRemove: (type: keyof FilterState, value?: string) => void
    onClearAll: () => void
    activeFilterCount: number
}

export const ActiveFilterChips = ({ filters, onRemove, onClearAll, activeFilterCount }: Props) => {
    if (activeFilterCount === 0) return null

    const chips: { label: string; type: keyof FilterState; value?: string }[] = []

    filters.fabrics.forEach(f => chips.push({ label: f, type: 'fabrics', value: f }))
    filters.sizes.forEach(s => chips.push({ label: `Size: ${s}`, type: 'sizes', value: s }))
    filters.colors.forEach(c => chips.push({ label: c, type: 'colors', value: c }))
    if (filters.inStockOnly) chips.push({ label: 'In Stock', type: 'inStockOnly' })
    if (filters.onSaleOnly) chips.push({ label: 'On Sale', type: 'onSaleOnly' })
    if (filters.priceRange.min > 0 || filters.priceRange.max < 500) {
        chips.push({ label: `$${filters.priceRange.min} – $${filters.priceRange.max}`, type: 'priceRange' })
    }

    return (
        <div className="flex flex-wrap gap-2 mb-6">
            <AnimatePresence>
                {chips.map((chip) => (
                    <motion.button
                        key={chip.label}
                        onClick={() => onRemove(chip.type, chip.value)}
                        className="flex items-center gap-1.5 text-[10px] tracking-wider px-3 py-1.5 border border-[#0a0a0a]/20 hover:border-[#0a0a0a] transition-colors group"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.15 }}
                    >
                        {chip.label}
                        <span className="text-[#0a0a0a]/40 group-hover:text-[#0a0a0a] transition-colors ml-1">×</span>
                    </motion.button>
                ))}
            </AnimatePresence>

            {activeFilterCount > 1 && (
                <motion.button
                    onClick={onClearAll}
                    className="text-[10px] tracking-wider px-3 py-1.5 text-[#0a0a0a]/40 hover:text-[#0a0a0a] underline underline-offset-2 transition-colors"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    Clear all
                </motion.button>
            )}
        </div>
    )
}
