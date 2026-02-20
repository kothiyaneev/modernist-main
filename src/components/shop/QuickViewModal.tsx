'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { toast } from 'sonner';
import { useCartStore } from '@/store/cartStore';

// Assuming the product interface is passed in, slightly extended from basic WallProduct
export type QuickViewProduct = {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    badge?: string;
    images: string[];
    sizes: string[];
    colors?: { name: string, hex: string }[];
    fabric?: string;
    description?: string;
    href: string;
    inStock?: boolean;
};

type Props = {
    product: QuickViewProduct | null;
    isOpen: boolean;
    onClose: () => void;
};

export const QuickViewModal = ({ product, isOpen, onClose }: Props) => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);
    const [sizeError, setSizeError] = useState(false);
    const [adding, setAdding] = useState(false);

    // Use the zustand store directly
    const { addItem: addToCart } = useCartStore();

    useEffect(() => {
        if (product) {
            setSelectedImage(0);
            setSelectedSize(null);
            // Auto-select first color if available
            if (product.colors && product.colors.length > 0) {
                setSelectedColor(product.colors[0].name);
            } else {
                setSelectedColor(null);
            }
            setSizeError(false);
        }
    }, [product]);

    // ESC key close is handled by Radix automatically, but we can add secondary listener if needed

    const handleAddToCart = async () => {
        if (!product) return;

        if (!selectedSize && product.sizes.length > 0) {
            setSizeError(true);
            setTimeout(() => setSizeError(false), 2000);
            return;
        }

        setAdding(true);
        await new Promise((resolve) => setTimeout(resolve, 600)); // Simulate loading

        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.images[0],
            selectedSize: selectedSize || 'One Size',
            selectedColor: selectedColor || undefined,
            quantity: 1,
            href: product.href
        });

        setAdding(false);
        toast.success('Added to bag', {
            description: `${product.name} — Size ${selectedSize || 'One Size'}`,
        });
        onClose();
    };

    if (!product) return null;

    return (
        <Dialog.Root open={isOpen} onOpenChange={onClose}>
            <Dialog.Portal>
                <Dialog.Overlay asChild>
                    <motion.div
                        className="fixed inset-0 bg-[#0a0a0a]/60 z-[200] backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    />
                </Dialog.Overlay>

                <Dialog.Content asChild>
                    <motion.div
                        className="fixed inset-0 z-[201] flex items-center justify-center p-4"
                        initial={{ opacity: 0, scale: 0.96, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 20 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                        {/* Modal Container */}
                        <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative rounded-sm shadow-2xl">

                            {/* Close button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 z-20 p-2 text-[#0a0a0a]/40 hover:text-[#0a0a0a] transition-colors bg-white/50 rounded-full hover:bg-white"
                            >
                                <X size={20} />
                            </button>

                            {/* Left: Images */}
                            <div className="md:w-1/2 bg-[#f5f5f3] flex flex-col relative h-[40vh] md:h-auto">
                                {/* Main image */}
                                <div className="relative flex-1 overflow-hidden">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={selectedImage}
                                            className="absolute inset-0"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Image
                                                src={product.images[selectedImage]}
                                                alt={product.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </motion.div>
                                    </AnimatePresence>

                                    {product.badge && (
                                        <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] tracking-widest px-2 py-1 uppercase font-medium">
                                            {product.badge}
                                        </div>
                                    )}
                                </div>

                                {/* Thumbnail strip - absolute at bottom of image area */}
                                {product.images.length > 1 && (
                                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4 pointer-events-none">
                                        {product.images.map((img, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setSelectedImage(i)}
                                                className={`pointer-events-auto relative w-12 h-16 shrink-0 overflow-hidden border-2 transition-all shadow-sm ${selectedImage === i ? 'border-[#0a0a0a]' : 'border-white/50 opacity-70 hover:opacity-100 hover:border-white'
                                                    }`}
                                            >
                                                <Image src={img} alt="" fill className="object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Right: Product Details */}
                            <div className="md:w-1/2 p-6 md:p-10 flex flex-col overflow-y-auto">
                                <div className="flex-1">
                                    {/* Name & Price */}
                                    <p className="text-xs tracking-widest text-[#0a0a0a]/40 uppercase mb-2">
                                        {product.fabric || 'Premium Collection'}
                                    </p>
                                    <h2 className="font-serif text-2xl md:text-3xl text-[#0a0a0a] mb-4">{product.name}</h2>
                                    <div className="flex items-center gap-3 mb-8">
                                        <span className="text-xl font-medium text-[#0a0a0a]">${product.price.toFixed(2)}</span>
                                        {product.originalPrice && (
                                            <span className="text-sm text-[#0a0a0a]/30 line-through">${product.originalPrice.toFixed(2)}</span>
                                        )}
                                        {product.originalPrice && (
                                            <span className="text-xs text-red-500 font-medium bg-red-50 px-1.5 py-0.5">
                                                -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                                            </span>
                                        )}
                                    </div>

                                    {/* Colors */}
                                    {product.colors && product.colors.length > 0 && (
                                        <div className="mb-8">
                                            <p className="text-[10px] tracking-widest uppercase text-[#0a0a0a] mb-3 font-medium">
                                                Color: <span className="text-[#0a0a0a]/50 font-normal">{selectedColor || 'Select'}</span>
                                            </p>
                                            <div className="flex gap-2">
                                                {product.colors.map(({ name, hex }) => (
                                                    <button
                                                        key={name}
                                                        onClick={() => setSelectedColor(name)}
                                                        title={name}
                                                        className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === name ? 'border-[#0a0a0a] scale-110' : 'border-black/5 hover:border-[#0a0a0a]/30'
                                                            }`}
                                                        style={{ backgroundColor: hex }}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Sizes */}
                                    {product.sizes.length > 0 && (
                                        <div className="mb-8">
                                            <div className="flex items-center justify-between mb-3">
                                                <p className={`text-[10px] tracking-widest uppercase transition-colors font-medium ${sizeError ? 'text-red-500' : 'text-[#0a0a0a]'
                                                    }`}>
                                                    {sizeError ? 'Please select a size' : 'Size'}
                                                </p>
                                                <button className="text-[10px] text-[#0a0a0a]/40 underline underline-offset-2 hover:text-[#0a0a0a] transition-colors">
                                                    Size Guide
                                                </button>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {product.sizes.map((size) => (
                                                    <motion.button
                                                        key={size}
                                                        onClick={() => { setSelectedSize(size); setSizeError(false); }}
                                                        className={`
                                min-w-[3rem] h-10 px-3 text-xs border transition-all duration-200
                                ${selectedSize === size
                                                                ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                                                                : 'border-[#0a0a0a]/20 text-[#0a0a0a] hover:border-[#0a0a0a]'
                                                            }
                            `}
                                                        whileTap={{ scale: 0.95 }}
                                                    >
                                                        {size}
                                                    </motion.button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Description */}
                                    <p className="text-sm text-[#0a0a0a]/60 leading-relaxed mb-8 hidden md:block">
                                        {product.description || "Crafted from premium materials, this piece embodies the modernist philosophy of clean lines and functional elegance."}
                                    </p>
                                </div>

                                {/* CTA buttons */}
                                <div className="space-y-3 mt-auto">
                                    <motion.button
                                        onClick={handleAddToCart}
                                        disabled={adding}
                                        className="w-full bg-[#0a0a0a] text-white text-xs tracking-widest uppercase py-4 hover:bg-[#0a0a0a]/90 transition-colors disabled:opacity-70 flex items-center justify-center gap-3 shadow-md"
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {adding ? (
                                            <>
                                                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Adding...
                                            </>
                                        ) : (
                                            'Add to Bag'
                                        )}
                                    </motion.button>

                                    <Link
                                        href={product.href}
                                        onClick={onClose}
                                        className="block w-full text-center border border-[#0a0a0a]/10 text-[#0a0a0a] text-[10px] tracking-widest uppercase py-3 hover:border-[#0a0a0a] transition-colors"
                                    >
                                        View Full Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};
