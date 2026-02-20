// ProductWall — pure CSS transitions + Quick View Integration
import Link from 'next/link'
import { useState } from 'react'
import { useZoomCursor } from '@/hooks/useZoomCursor'
import { useWishlist } from '@/context/WishlistContext'
import { useCartStore } from '@/store/cartStore'
import { Heart, Eye } from 'lucide-react'
import { QuickViewModal, QuickViewProduct } from '@/components/shop/QuickViewModal'
import { toast } from 'sonner'

export type WallProduct = {
    id: any // string | number
    name: string
    price: number
    originalPrice?: number
    image: string
    hoverImage?: string
    badge?: 'SALE' | 'NEW' | 'LOW STOCK'
    href: string
    sizes: string[]
    colors?: { name: string, hex: string }[]
    fabric?: string
    description?: string
}

export type EditorialCard = {
    type: 'editorial'
    title: string
    subtitle: string
    href?: string
    image: string
}

export type WallItem = WallProduct | EditorialCard

type Props = {
    items: WallItem[]
    columns?: 2 | 3 | 4
}

const ProductCard = ({ product }: { product: WallProduct }) => {
    const [selectedSize, setSelectedSize] = useState<string | null>(null)
    const [quickViewOpen, setQuickViewOpen] = useState(false)
    const zoomRef = useZoomCursor(product.image)

    // Legacy context for wishlist
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
    // Unified Cart Store
    const { addItem: addToCart } = useCartStore()

    const isWishlisted = isInWishlist(Number(product.id))
    const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches;

    const handleWishlist = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (isWishlisted) {
            removeFromWishlist(Number(product.id))
        } else {
            addToWishlist({ id: Number(product.id), name: product.name, price: product.price, image: product.image })
        }
    }

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (!selectedSize) return

        addToCart({
            id: String(product.id),
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.image,
            quantity: 1,
            selectedSize: selectedSize,
            href: product.href
        })

        toast.success(`Added ${product.name} to bag`)
    }

    // Map WallProduct to QuickViewProduct
    const fullProductData: QuickViewProduct = {
        id: String(product.id),
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        images: [product.image, ...(product.hoverImage ? [product.hoverImage] : [])],
        badge: product.badge,
        href: product.href,
        sizes: product.sizes,
        colors: product.colors || [],
        fabric: product.fabric,
        description: product.description
    }

    return (
        <>
            <div
                className="relative overflow-hidden bg-[#f5f5f3] group wall-card"
                style={{ aspectRatio: '3/4' }}
                onMouseLeave={() => setSelectedSize(null)}
            >
                {/* Badge */}
                {product.badge && (
                    <div
                        className={`absolute top-3 left-3 z-10 text-[9px] tracking-widest px-2 py-1 font-semibold uppercase
                ${product.badge === 'SALE' ? 'bg-red-500 text-white' : ''}
                ${product.badge === 'NEW' ? 'bg-[#0a0a0a] text-white' : ''}
                ${product.badge === 'LOW STOCK' ? 'bg-amber-500 text-white' : ''}
              `}
                    >
                        {product.badge}
                    </div>
                )}

                {/* Quick View Trigger */}
                <button
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setQuickViewOpen(true); }}
                    className="absolute top-3 right-12 z-10 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200
              opacity-0 group-hover:opacity-100 text-[#0a0a0a]/60 hover:text-[#0a0a0a] bg-white/80 hover:bg-white backdrop-blur-sm"
                    aria-label="Quick View"
                >
                    <Eye size={14} />
                </button>

                {/* Wishlist heart */}
                <button
                    onClick={handleWishlist}
                    className={`absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200
              opacity-0 group-hover:opacity-100 bg-white/80 hover:bg-white backdrop-blur-sm
              ${isWishlisted ? 'text-red-500' : 'text-[#0a0a0a]/60 hover:text-red-400'}
            `}
                    aria-label="Wishlist"
                >
                    <Heart size={14} className={isWishlisted ? 'fill-current' : ''} />
                </button>

                {/* Product images */}
                <Link href={product.href} className="block absolute inset-0">
                    <div ref={isMobile ? null : zoomRef} className="absolute inset-0">
                        {/* Primary image */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={product.image}
                            alt={product.name}
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500
                                ${product.hoverImage ? 'group-hover:opacity-0' : ''}`}
                        />
                        {/* Hover image */}
                        {product.hoverImage && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={product.hoverImage}
                                alt={`${product.name} alternate`}
                                className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                            />
                        )}
                    </div>
                </Link>

                {/* Hover overlay */}
                <div
                    className="absolute inset-x-0 bottom-0 bg-white/96 backdrop-blur-sm px-4 py-4
                        transition-transform duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]
                        translate-y-full group-hover:translate-y-0"
                >
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-serif font-medium text-sm text-[#0a0a0a] leading-tight truncate pr-2">{product.name}</p>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <p className="text-sm text-[#0a0a0a] font-medium">${product.price.toFixed(2)}</p>
                                    {product.originalPrice && (
                                        <p className="text-[10px] text-[#0a0a0a]/40 line-through">${product.originalPrice.toFixed(2)}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 items-center mt-1">
                            {product.sizes.slice(0, 5).map((size) => (
                                <button
                                    key={size}
                                    onClick={(e) => { e.preventDefault(); setSelectedSize(size) }}
                                    className={`text-[9px] px-2 py-0.5 border tracking-wider transition-all duration-150 min-w-[24px] text-center
                    ${selectedSize === size
                                            ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                                            : 'border-[#0a0a0a]/20 text-[#0a0a0a] hover:border-[#0a0a0a]'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}

                            {selectedSize && (
                                <button
                                    className="ml-auto text-[9px] px-3 py-1 bg-[#0a0a0a] text-white tracking-wider font-medium
                                        transition-all duration-150 animate-[fadeInRight_0.2s_ease-out] whitespace-nowrap"
                                    onClick={handleAddToCart}
                                >
                                    + BAG
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <QuickViewModal
                product={fullProductData}
                isOpen={quickViewOpen}
                onClose={() => setQuickViewOpen(false)}
            />
        </>
    )
}

const EditorialCardComponent = ({ item }: { item: EditorialCard }) => (
    <div
        className="relative overflow-hidden col-span-2 group"
        style={{ aspectRatio: '16/9' }}
    >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-[#0a0a0a]/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 items-start">
            <p className="text-white/70 text-[10px] tracking-[0.3em] uppercase mb-2">Editor&apos;s Pick</p>
            <p className="text-white font-serif text-3xl md:text-4xl mb-3 leading-tight">{item.title}</p>
            <p className="text-white/80 text-sm mb-6 max-w-sm leading-relaxed font-light">{item.subtitle}</p>
            <Link
                href={item.href || '#'}
                className="inline-flex items-center gap-2 text-white text-[10px] tracking-widest uppercase border-b border-white/30 pb-1 hover:border-white transition-all transform hover:translate-x-1"
            >
                Read Story →
            </Link>
        </div>
    </div>
)

export const ProductWall = ({ items, columns = 3 }: Props) => {
    return (
        <div
            className="grid w-full"
            style={{
                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                gap: '1px',
                backgroundColor: '#f0f0f0'
            }}
        >
            {items.map((item, i) => {
                if ('type' in item && item.type === 'editorial') {
                    // Span 2 columns logic
                    return (
                        <div key={`editorial-${i}`} className="col-span-2 row-span-1 relative">
                            <EditorialCardComponent item={item as EditorialCard} />
                        </div>
                    )
                }
                return (
                    <div key={(item as WallProduct).id} className="col-span-1 bg-white">
                        <ProductCard product={item as WallProduct} />
                    </div>
                )
            })}
        </div>
    )
}

// RESTORED: Helper to inject editorial cards
export const injectEditorials = (
    products: WallProduct[],
    editorialEvery: number = 8,
    editorialItems?: Partial<EditorialCard>[]
): WallItem[] => {
    const result: WallItem[] = []
    const defaultEditorial: EditorialCard = {
        type: 'editorial',
        title: 'The Modernist Edit',
        subtitle: 'Curated styles for the season.',
        href: '/new-arrivals',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1400&auto=format&fit=crop',
    }

    products.forEach((product, i) => {
        result.push(product)
        if ((i + 1) % editorialEvery === 0) {
            const editorialIdx = Math.floor(i / editorialEvery)
            result.push({
                ...defaultEditorial,
                ...(editorialItems?.[editorialIdx] || {}),
            })
        }
    })

    return result
}
