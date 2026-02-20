'use client'
import * as Dialog from '@radix-ui/react-dialog'
import { FilterContent } from './FilterContent'
import { FilterState } from '@/types/filters'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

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

export const MobileFilterDrawer = (props: Props) => {
    const [open, setOpen] = useState(false)

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
                <button className="lg:hidden flex items-center gap-2 px-4 py-2 border border-[#0a0a0a]/20 text-[10px] tracking-widest uppercase hover:border-[#0a0a0a] transition-all bg-white sticky top-0 z-10">
                    <span>Filters</span>
                    {props.activeFilterCount > 0 && <span>({props.activeFilterCount})</span>}
                </button>
            </Dialog.Trigger>
            <AnimatePresence>
                {open && (
                    <Dialog.Portal forceMount>
                        <Dialog.Overlay asChild>
                            <motion.div
                                className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                            />
                        </Dialog.Overlay>
                        <Dialog.Content asChild>
                            <motion.div
                                className="fixed z-50 bottom-0 left-0 right-0 max-h-[85vh] h-full flex flex-col bg-white rounded-t-xl outline-none overflow-hidden"
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                exit={{ y: "100%" }}
                                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            >
                                {/* Header */}
                                <div className="flex items-center justify-between p-4 border-b border-[#0a0a0a]/10 shrink-0">
                                    <Dialog.Title className="text-sm tracking-widest uppercase font-medium">Filters</Dialog.Title>
                                    <Dialog.Close asChild>
                                        <button className="p-2 -mr-2 text-[#0a0a0a]/50 hover:text-[#0a0a0a]">
                                            <X size={20} />
                                        </button>
                                    </Dialog.Close>
                                </div>

                                {/* Content Scrollable */}
                                <div className="flex-1 overflow-y-auto p-6 pb-24">
                                    <FilterContent {...props} />
                                </div>

                                {/* Footer Actions - Fixed at bottom */}
                                <div className="p-4 border-t border-[#0a0a0a]/10 flex gap-3 bg-white absolute bottom-0 left-0 right-0">
                                    <button
                                        onClick={props.onClearAll}
                                        className="flex-1 py-3 text-xs tracking-widest uppercase border border-[#0a0a0a]/20 hover:border-[#0a0a0a] transition-colors"
                                    >
                                        Clear All
                                    </button>
                                    <Dialog.Close asChild>
                                        <button className="flex-1 py-3 text-xs tracking-widest uppercase bg-[#0a0a0a] text-white hover:bg-[#0a0a0a]/90 transition-colors">
                                            Apply ({props.filteredCount})
                                        </button>
                                    </Dialog.Close>
                                </div>
                            </motion.div>
                        </Dialog.Content>
                    </Dialog.Portal>
                )}
            </AnimatePresence>
        </Dialog.Root>
    )
}
