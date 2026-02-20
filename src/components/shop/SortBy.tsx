'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SortOption } from '@/types/filters'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'best-selling', label: 'Best Selling' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'on-sale', label: 'On Sale' },
]

type Props = {
    value: SortOption
    onChange: (sort: SortOption) => void
}

export const SortBy = ({ value, onChange }: Props) => {
    const [open, setOpen] = useState(false)
    const current = SORT_OPTIONS.find(o => o.value === value)

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-3 text-[10px] tracking-widest uppercase border border-[#0a0a0a]/20 px-4 py-2.5 hover:border-[#0a0a0a] transition-colors bg-white z-10 relative"
            >
                <span className="text-[#0a0a0a]/50">Sort:</span>
                <span>{current?.label}</span>
                <motion.svg
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-3 h-3"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </motion.svg>
            </button>

            <AnimatePresence>
                {open && (
                    <>
                        <div className="fixed inset-0 z-0 opacity-0" onClick={() => setOpen(false)} />
                        <motion.div
                            className="absolute right-0 top-full mt-1 w-48 bg-white border border-[#0a0a0a]/10 z-20 shadow-lg"
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.15 }}
                        >
                            {SORT_OPTIONS.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => { onChange(option.value); setOpen(false) }}
                                    // Fixed: Added z-index relative to content to ensure clickability
                                    className={`
                    w-full text-left px-4 py-3 text-[10px] tracking-widest uppercase hover:bg-[#fafaf8] transition-colors relative z-20
                    ${option.value === value ? 'text-[#0a0a0a] font-medium bg-[#fafaf8]' : 'text-[#0a0a0a]/60'}
                  `}
                                >
                                    <div className="flex items-center justify-between">
                                        {option.label}
                                        {option.value === value && <span className="">✓</span>}
                                    </div>
                                </button>
                            ))}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    )
}
