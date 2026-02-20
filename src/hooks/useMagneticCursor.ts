import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

export const useMagneticCursor = (strength: number = 0.3) => {
    const ref = useRef<HTMLElement>(null)

    useEffect(() => {
        const el = ref.current
        if (!el || typeof window === 'undefined') return

        // Disable on touch devices
        if (window.matchMedia('(hover: none)').matches) return

        // Create quickTo setters for performance
        const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power2.out' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power2.out' })

        const handleMouseEnter = () => {
            window.__setCursorVariant?.('magnetic')
        }

        const handleMouseMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect()
            const centerX = rect.left + rect.width / 2
            const centerY = rect.top + rect.height / 2
            const deltaX = (e.clientX - centerX) * strength
            const deltaY = (e.clientY - centerY) * strength

            xTo(deltaX)
            yTo(deltaY)
        }

        const handleMouseLeave = () => {
            xTo(0)
            yTo(0)
            window.__setCursorVariant?.('default')
        }

        el.addEventListener('mouseenter', handleMouseEnter)
        el.addEventListener('mousemove', handleMouseMove)
        el.addEventListener('mouseleave', handleMouseLeave)

        return () => {
            el.removeEventListener('mouseenter', handleMouseEnter)
            el.removeEventListener('mousemove', handleMouseMove)
            el.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [strength])

    return ref
}
