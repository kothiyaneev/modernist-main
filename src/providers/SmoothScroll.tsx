'use client'
import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        // Check 1: Touch device → use native scroll (better on mobile)
        const isTouch = window.matchMedia('(pointer: coarse)').matches
        // Check 2: Reduced motion preference → no smooth scroll
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (isTouch || prefersReduced) return

        const lenis = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo ease
            smoothWheel: true,
            touchMultiplier: 0, // disable smooth on touch
        })

        // GSAP ScrollTrigger compatibility
        lenis.on('scroll', ScrollTrigger.update)
        gsap.ticker.add((time) => lenis.raf(time * 1000))
        gsap.ticker.lagSmoothing(0)

        return () => {
            lenis.destroy()
            gsap.ticker.remove((time) => lenis.raf(time * 1000))
        }
    }, [])

    return <>{children}</>
}
