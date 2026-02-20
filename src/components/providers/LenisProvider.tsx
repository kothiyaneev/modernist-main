'use client'
import { useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

export const LenisProvider = ({ children }: { children: React.ReactNode }) => {
    // usage of useLayoutEffect prevents flash of unstyled content behavior for scroll setup
    const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

    useIsomorphicLayoutEffect(() => {
        const lenis = new Lenis({
            lerp: 0.1,                // The "smoothness" factor. Lower = smoother/heavier. 0.1 is standard luxury.
            wheelMultiplier: 1.2,     // Slightly faster scroll for better responsiveness
            infinite: false,
            gestureOrientation: 'vertical',
            smoothWheel: true,
        })

        // Register GSAP ScrollTrigger to ensure it's available
        gsap.registerPlugin(ScrollTrigger)

        // Sync Lenis scroll with ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update)

        // Connect GSAP ticker to Lenis requestAnimationFrame
        // This is CRITICAL for preventing "delay" or "jitter" between scroll and animations
        const ticker = (time: number) => {
            lenis.raf(time * 1000)
        }

        gsap.ticker.add(ticker)

        // Disable GSAP lag smoothing to prevent time jumps
        gsap.ticker.lagSmoothing(0)

        // Cleanup
        return () => {
            gsap.ticker.remove(ticker)
            lenis.destroy()
        }
    }, [])

    return <>{children}</>
}
