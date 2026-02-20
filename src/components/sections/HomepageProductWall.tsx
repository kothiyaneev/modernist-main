'use client'

import { allProducts } from '@/data/products'
import { ProductWall, injectEditorials, type WallProduct, type EditorialCard } from './ProductWall'

// Map data-layer products → WallProduct format
const wallProducts: WallProduct[] = allProducts
    .filter(p => p.status === 'new' || p.status === 'featured' || p.status === 'bestseller' || p.sale)
    .slice(0, 12)
    .map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        originalPrice: p.originalPrice,
        image: p.images[0],
        hoverImage: p.images[1],
        badge: p.sale ? 'SALE' as const : p.status === 'new' ? 'NEW' as const : p.stockCount && p.stockCount <= 5 ? 'LOW STOCK' as const : undefined,
        href: `/product/${p.id}`,
        sizes: p.sizes,
    }))

const editorialCards: Partial<EditorialCard>[] = [
    {
        title: 'The Linen Edit',
        subtitle: 'Breathable luxury for warmer days — explore our curated linen collection.',
        href: '/shop?category=shirts',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1400&auto=format&fit=crop',
    },
]

export const HomepageProductWall = () => {
    const items = injectEditorials(wallProducts, 6, editorialCards)

    return (
        <section className="w-full">
            {/* Section header */}
            <div className="text-center py-16 md:py-20">
                <p className="text-[10px] tracking-[0.4em] uppercase text-[#0a0a0a]/40 mb-4">Curated Selection</p>
                <h2 className="font-playfair font-bold text-3xl md:text-5xl text-[#0a0a0a] mb-4">Shop the Wall</h2>
                <p className="text-[#0a0a0a]/50 text-sm max-w-md mx-auto">
                    An edge-to-edge editorial layout. Browse, hover, add to bag — all without leaving the moment.
                </p>
            </div>

            {/* Gutterless Product Wall */}
            <ProductWall items={items} columns={3} />
        </section>
    )
}
