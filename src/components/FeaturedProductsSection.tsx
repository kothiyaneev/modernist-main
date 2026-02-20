'use client';

import ProductCard from './ProductCard';
import { allProducts } from '@/data/products';
import Link from 'next/link';

export default function FeaturedProductsSection() {
    const featuredProducts = allProducts
        .filter(p => p.status === 'featured' || p.status === 'bestseller' || p.status === 'new')
        .slice(0, 8);

    return (
        <section className="py-20 bg-white" id="featured">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">Trending Now</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">Curated picks from our latest collection, handpicked for the modern wardrobe.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {featuredProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={{
                                id: product.id,
                                name: product.name,
                                price: product.price.toFixed(2),
                                originalPrice: product.originalPrice?.toFixed(2),
                                image: product.images[0],
                                hoverImage: product.images[1],
                                sale: product.sale,
                                isNew: product.status === 'new',
                                stockCount: product.stockCount,
                                sizes: product.sizes,
                                rating: product.rating,
                            }}
                        />
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 px-8 py-3 border-2 border-gray-900 text-gray-900 rounded-full font-semibold text-sm hover:bg-gray-900 hover:text-white transition-all duration-300"
                    >
                        View All Products
                    </Link>
                </div>
            </div>
        </section>
    );
}
