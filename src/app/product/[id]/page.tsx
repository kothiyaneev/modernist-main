'use client'

import { notFound, useParams } from 'next/navigation'
import { allProducts } from '@/data/products'
import { MobileProductGallery } from '@/components/product/MobileProductGallery'
import { DesktopProductGallery } from '@/components/product/DesktopProductGallery'
import { ProductInfo } from '@/components/product/ProductInfo'
import Link from 'next/link'
import Image from 'next/image'

export default function ProductPage() {
    const params = useParams()
    const id = Number(params.id)
    const product = allProducts.find((p) => p.id === id)

    if (!product) {
        return notFound()
    }

    // Related products logic (simple: same category, exclude current)
    const relatedProducts = allProducts
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4)

    return (
        <div className="bg-[#fafaf8] min-h-screen">
            <div className="max-w-[1600px] mx-auto">
                <div className="lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 xl:gap-20 lg:items-start lg:min-h-screen">

                    {/* ── GALLERIES ── */}
                    <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden bg-[#f0f0f0] lg:bg-transparent">
                        {/* Mobile: Swipeable */}
                        <div className="block lg:hidden">
                            <MobileProductGallery images={product.images} productName={product.name} />
                        </div>

                        {/* Desktop: Grid/Screens */}
                        <div className="hidden lg:flex w-full h-full items-center justify-center p-6 xl:p-12">
                            <DesktopProductGallery images={product.images} productName={product.name} />
                        </div>
                    </div>

                    {/* ── INFO ── */}
                    <div className="px-5 py-8 lg:py-24 lg:pr-12 xl:pr-24 lg:max-w-xl">
                        <ProductInfo product={product} />

                        {/* Separator */}
                        <div className="my-16 h-px bg-[#0a0a0a]/10" />

                        {/* Related Products Preview */}
                        <div>
                            <h3 className="font-serif text-xl mb-6">You Might Also Like</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {relatedProducts.map(rp => (
                                    <Link key={rp.id} href={`/product/${rp.id}`} className="group block">
                                        <div className="aspect-[3/4] relative overflow-hidden bg-gray-100 mb-3">
                                            <Image
                                                src={rp.images[0]}
                                                alt={rp.name}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                sizes="(max-width: 768px) 50vw, 20vw"
                                            />
                                        </div>
                                        <h4 className="text-sm font-medium truncate group-hover:underline underline-offset-2">{rp.name}</h4>
                                        <p className="text-xs text-[#0a0a0a]/50">${rp.price}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
