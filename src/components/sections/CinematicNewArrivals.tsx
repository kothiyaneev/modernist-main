'use client'
import { useEffect, useRef } from 'react'

export const CinematicNewArrivals = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const blackScreenRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLDivElement>(null)
    const fabricRef = useRef<HTMLDivElement>(null)
    const splitLeftRef = useRef<HTMLDivElement>(null)
    const splitRightRef = useRef<HTMLDivElement>(null)
    const productPinRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // Reset scroll position to top instantly when page loads
        window.scrollTo(0, 0)

        let ctx: ReturnType<typeof import('gsap').gsap.context> | null = null

        const initGSAP = async () => {
            const { gsap } = await import('gsap')
            const { ScrollTrigger } = await import('gsap/ScrollTrigger')
            gsap.registerPlugin(ScrollTrigger)

            ctx = gsap.context(() => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top top',
                        end: '+=250%',
                        pin: true,
                        scrub: 1.0,  // Smoother scrub response
                        anticipatePin: 1,
                        // Ensure it unpins cleanly
                        onLeave: () => {
                            if (containerRef.current) containerRef.current.style.pointerEvents = 'none';
                        },
                        onEnterBack: () => {
                            if (containerRef.current) containerRef.current.style.pointerEvents = 'auto';
                        }
                    },
                })

                // Scene 1: Opening title fades in (0% - 20%)
                tl.fromTo(
                    titleRef.current,
                    { opacity: 0, y: 50 },
                    { opacity: 1, y: 0, duration: 0.18 }
                )

                // Scene 2: Title fades, fabric rises (20% - 35%)
                tl.to(titleRef.current, { opacity: 0, y: -40, duration: 0.1 }, 0.18)
                tl.fromTo(
                    fabricRef.current,
                    { opacity: 0, scale: 1.08 },
                    { opacity: 1, scale: 1, duration: 0.15 },
                    0.24
                )

                // Scene 3: Fabric fades → split screen (35% - 60%)
                tl.to(fabricRef.current, { opacity: 0, duration: 0.05 }, 0.38)
                tl.fromTo(
                    splitLeftRef.current,
                    { x: '-100%', opacity: 0 },
                    { x: '0%', opacity: 1, duration: 0.2 },
                    0.42
                )
                tl.fromTo(
                    splitRightRef.current,
                    { x: '100%', opacity: 0 },
                    { x: '0%', opacity: 1, duration: 0.2 },
                    0.42
                )

                // Scene 4: Product CTA pin appears (60% - 75%)
                tl.fromTo(
                    productPinRef.current,
                    { opacity: 0, y: 25 },
                    { opacity: 1, y: 0, duration: 0.13 },
                    0.6
                )

                // Scene 5: Snap away to grid (75% - 100%)
                tl.to(
                    [splitLeftRef.current, splitRightRef.current, productPinRef.current],
                    { opacity: 0, scale: 0.96, duration: 0.18 },
                    0.78
                )
            }, containerRef)
        }

        initGSAP()

        return () => {
            ctx?.revert()
        }
    }, [])

    const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault()
        const target = document.getElementById('product-grid')
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <div
            ref={containerRef}
            className="relative w-full h-screen overflow-hidden bg-[#0a0a0a]"
        >
            {/* Scene 1: Opening title */}
            <div
                ref={titleRef}
                className="absolute inset-0 flex flex-col items-center justify-center opacity-0 z-10 px-6"
            >
                <p className="text-white/35 text-[10px] tracking-[0.5em] uppercase mb-8">MODERNIST</p>
                <h1 className="text-white font-playfair font-bold text-center"
                    style={{ fontSize: 'clamp(3rem, 10vw, 8rem)', lineHeight: 1 }}>
                    New Arrivals
                </h1>
                <p className="text-white/35 text-xs tracking-[0.35em] mt-5 uppercase">SS 2025</p>
                <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
                    <p className="text-white/25 text-[10px] tracking-widest uppercase">Scroll</p>
                    <div className="w-px h-14 bg-white/15 relative overflow-hidden">
                        <div className="w-full bg-white/40 animate-[scrollDown_2s_ease-in-out_infinite]" style={{ height: '40%', position: 'absolute' }} />
                    </div>
                </div>
            </div>

            {/* Scene 2: Fabric texture */}
            <div ref={fabricRef} className="absolute inset-0 opacity-0 z-20">
                <img
                    src="https://images.unsplash.com/photo-1558171813-b25f4c6bd57e?q=80&w=1200&auto=format&fit=crop"
                    alt="fabric"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0a0a0a]/35" />
                <div className="absolute inset-0 flex items-end justify-start p-12 md:p-16">
                    <p className="text-white/55 font-playfair italic text-xl md:text-3xl">
                        Crafted from premium linen & silk
                    </p>
                </div>
            </div>

            {/* Scene 3: Split screen left (model image) */}
            <div
                ref={splitLeftRef}
                className="absolute inset-y-0 left-0 w-full lg:w-1/2 opacity-0 z-30"
            >
                <img
                    src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=900&auto=format&fit=crop"
                    alt="New arrival model"
                    className="w-full h-full object-cover object-top"
                />
            </div>

            {/* Scene 3: Split screen right (product info) */}
            <div
                ref={splitRightRef}
                className="absolute inset-y-0 right-0 w-full lg:w-1/2 opacity-0 z-30 bg-[#fafaf8] flex flex-col justify-center px-8 md:px-12 lg:px-16"
            >
                <p className="text-[#0a0a0a]/35 text-[10px] tracking-[0.4em] uppercase mb-5">New Arrival · SS 2025</p>
                <h2 className="font-playfair font-bold text-[#0a0a0a] mb-3"
                    style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', lineHeight: 1.1 }}>
                    Essential Linen<br />Summer Shirt
                </h2>
                <p className="text-[#0a0a0a]/50 text-base mb-6">$89</p>
                <p className="text-[#0a0a0a]/45 text-sm leading-relaxed max-w-xs mb-8">
                    Woven from 100% organic linen. Relaxed silhouette with a structured collar. Timeless by design.
                </p>
                <div className="flex gap-2 flex-wrap mb-8">
                    {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                        <button
                            key={size}
                            className="w-11 h-11 border border-[#0a0a0a]/20 text-xs text-[#0a0a0a] hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white transition-all duration-200"
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Scene 4: Pinned CTA button */}
            <div
                ref={productPinRef}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 opacity-0"
            >
                <a
                    href="#product-grid"
                    onClick={handleScrollDown}
                    className="inline-block bg-[#0a0a0a] text-white text-[10px] tracking-[0.25em] uppercase px-10 py-4 hover:bg-white hover:text-[#0a0a0a] border border-[#0a0a0a] transition-all duration-300"
                >
                    Explore Collection
                </a>
            </div>
        </div>
    )
}
