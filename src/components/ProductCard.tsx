'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useWishlist } from '@/context/WishlistContext';
import { useCartStore } from '@/store/cartStore'; // Updated to use zustand
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { toast } from 'sonner';

interface ProductProps {
    id: number;
    name: string;
    price: string;
    originalPrice?: string;
    image: string;
    hoverImage?: string;
    sale?: boolean;
    isNew?: boolean;
    stockCount?: number;
    sizes?: string[];
    rating?: number;
}

export default function ProductCard({ product }: { product: ProductProps }) {
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const { addItem: addToCart } = useCartStore(); // Use zustand addItem
    const isIn = isInWishlist(product.id);
    const [isHovered, setIsHovered] = useState(false);
    const [quickSizeOpen, setQuickSizeOpen] = useState(false);

    const toggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isIn) {
            removeFromWishlist(product.id);
            toast.info('Removed from wishlist');
        } else {
            addToWishlist({
                id: product.id,
                name: product.name,
                price: parseFloat(product.price),
                image: product.image
            });
            toast.success('Added to wishlist');
        }
    };

    const handleAddToCart = (e: React.MouseEvent, size: string) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart({
            id: String(product.id),
            name: product.name,
            price: parseFloat(product.price),
            originalPrice: product.originalPrice ? parseFloat(product.originalPrice) : undefined,
            image: product.image,
            quantity: 1,
            selectedSize: size, // Pass the selected size
            href: `/product/${product.id}`
        });
        setQuickSizeOpen(false);
        toast.success(`Added ${product.name} to bag`);
    };

    const discountPercent = product.originalPrice
        ? Math.round((1 - parseFloat(product.price) / parseFloat(product.originalPrice)) * 100)
        : 0;

    return (
        <div
            className="group relative bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsHovered(false); setQuickSizeOpen(false); }}
        >
            {/* Image Container */}
            <div className="aspect-[4/5] bg-gray-100 relative overflow-hidden">
                <Link href={`/product/${product.id}`}>
                    {/* Main Image */}
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className={`object-cover transition-all duration-700 ${isHovered && product.hoverImage ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {/* Hover Image */}
                    {product.hoverImage && (
                        <Image
                            src={product.hoverImage}
                            alt={`${product.name} alternate`}
                            fill
                            className={`object-cover transition-all duration-700 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    )}
                </Link>

                {/* Badges - Top Left */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20">
                    {product.sale && (
                        <span className="bg-red-500 text-white text-[10px] uppercase font-bold px-2 py-1 rounded tracking-wide">
                            Sale{discountPercent > 0 ? ` -${discountPercent}%` : ''}
                        </span>
                    )}
                    {product.isNew && (
                        <span className="bg-[#0a0a0a] text-white text-[10px] uppercase font-bold px-2 py-1 rounded tracking-wide">
                            New In
                        </span>
                    )}
                    {product.stockCount !== undefined && product.stockCount <= 5 && product.stockCount > 0 && (
                        <span className="bg-amber-100 text-amber-700 text-[10px] uppercase font-bold px-2 py-1 rounded tracking-wide">
                            Low Stock
                        </span>
                    )}
                </div>

                {/* Wishlist Button - Always Visible */}
                <button
                    onClick={toggleWishlist}
                    className={`absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm hover:bg-white transition-all z-20 ${isIn ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                        }`}
                    aria-label={isIn ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    <Heart size={16} className={isIn ? 'fill-current' : ''} />
                </button>

                {/* Quick Actions Overlay */}
                <div className={`absolute inset-x-0 bottom-0 z-20 transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                    }`}>
                    {/* Quick Size Select */}
                    {quickSizeOpen && product.sizes && (
                        <div className="bg-white/98 backdrop-blur-md px-3 py-2.5 border-t border-gray-100 animate-in slide-in-from-bottom-2">
                            <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-medium">Select Size</p>
                            <div className="flex flex-wrap gap-1.5">
                                {product.sizes.slice(0, 6).map(size => (
                                    <button
                                        key={size}
                                        onClick={(e) => handleAddToCart(e, size)}
                                        className="px-2.5 py-1 text-xs border border-gray-200 rounded hover:bg-[#0a0a0a] hover:text-white hover:border-[#0a0a0a] transition-all"
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="bg-white/95 backdrop-blur-md py-2.5 flex justify-center items-center gap-3 border-t border-gray-100">
                        {/* Toggle Quick Size instead of direct add if sizes exist */}
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                if (product.sizes && product.sizes.length > 0) {
                                    setQuickSizeOpen(!quickSizeOpen);
                                } else {
                                    handleAddToCart(e, 'One Size');
                                }
                            }}
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#0a0a0a] hover:text-gray-600 transition-colors px-3 py-1"
                        >
                            <ShoppingBag size={14} /> {quickSizeOpen ? 'Cancel' : 'Add to Cart'}
                        </button>
                        <span className="w-px h-4 bg-gray-200" />
                        <Link
                            href={`/product/${product.id}`}
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#0a0a0a] hover:text-gray-600 transition-colors px-3 py-1"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Eye size={14} /> Details
                        </Link>
                    </div>
                </div>
            </div>

            {/* Info */}
            <div className="p-4 text-center">
                <Link href={`/product/${product.id}`}>
                    <h3 className="font-medium text-[#0a0a0a] text-sm mb-1.5 hover:text-gray-600 transition-colors line-clamp-1">{product.name}</h3>
                </Link>
                <div className="flex items-center justify-center gap-2">
                    <p className="text-[#0a0a0a] font-medium">${product.price}</p>
                    {product.originalPrice && (
                        <p className="text-gray-400 text-sm line-through">${product.originalPrice}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
