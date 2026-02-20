'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// ─── Types live here so cursor.d.ts can reference them ───
export type CursorVariant = 'default' | 'hover' | 'magnetic' | 'zoom' | 'text' | 'hidden'

// Variant-based styles
const VARIANT_STYLES: Record<CursorVariant, {
    dotScale: number
    ringScale: number
    dotOpacity: number
    ringOpacity: number
    ringBorder: string
    dotBg: string
    mixBlend: string
}> = {
    default: { dotScale: 1, ringScale: 1, dotOpacity: 1, ringOpacity: 1, ringBorder: 'rgba(10,10,10,0.35)', dotBg: 'rgba(10,10,10,1)', mixBlend: 'normal' },
    hover: { dotScale: 2.5, ringScale: 1.8, dotOpacity: 0.5, ringOpacity: 1, ringBorder: 'rgba(10,10,10,0.6)', dotBg: 'rgba(10,10,10,0.7)', mixBlend: 'difference' },
    magnetic: { dotScale: 1.2, ringScale: 2.2, dotOpacity: 1, ringOpacity: 0.6, ringBorder: 'rgba(10,10,10,0.5)', dotBg: 'rgba(10,10,10,1)', mixBlend: 'normal' },
    zoom: { dotScale: 0, ringScale: 3, dotOpacity: 0, ringOpacity: 1, ringBorder: 'rgba(255,255,255,0.8)', dotBg: 'transparent', mixBlend: 'normal' },
    text: { dotScale: 3, ringScale: 0.6, dotOpacity: 0.15, ringOpacity: 0, ringBorder: 'transparent', dotBg: 'rgba(10,10,10,1)', mixBlend: 'difference' },
    hidden: { dotScale: 0, ringScale: 0, dotOpacity: 0, ringOpacity: 0, ringBorder: 'transparent', dotBg: 'transparent', mixBlend: 'normal' },
}

export const CursorProvider = ({ children }: { children: React.ReactNode }) => {
    const isMountedRef = useRef(false)
    const isMobileRef = useRef(true)
    const [variant, setVariant] = useState<CursorVariant>('default')

    // ── Position (motion values — zero re-renders) ──
    const cursorX = useMotionValue(-200)
    const cursorY = useMotionValue(-200)

    // Dot: near-instant
    const dotX = useSpring(cursorX, { stiffness: 1400, damping: 70, mass: 0.1 })
    const dotY = useSpring(cursorY, { stiffness: 1400, damping: 70, mass: 0.1 })

    // Ring: light lag
    const ringX = useSpring(cursorX, { stiffness: 200, damping: 28, mass: 0.15 })
    const ringY = useSpring(cursorX, { stiffness: 200, damping: 28, mass: 0.15 })
    const ringYActual = useSpring(cursorY, { stiffness: 200, damping: 28, mass: 0.15 })

    const handleVariant = useCallback((v: CursorVariant) => {
        setVariant(v)
    }, [])

    useEffect(() => {
        // Detect mobile / touch
        const isMobile = window.innerWidth < 768 ||
            window.matchMedia('(hover: none)').matches

        isMobileRef.current = isMobile
        isMountedRef.current = true

        if (isMobile) return   // bail out entirely on mobile

        const onMove = (e: MouseEvent) => {
            cursorX.set(e.clientX)
            cursorY.set(e.clientY)
        }
        const onLeave = () => handleVariant('hidden')
        const onEnter = () => handleVariant('default')

        window.addEventListener('mousemove', onMove, { passive: true })
        document.addEventListener('mouseleave', onLeave, { passive: true })
        document.addEventListener('mouseenter', onEnter, { passive: true })

        // ── Expose globals (typed correctly) ──
        window.__setCursorVariant = handleVariant
        window.__setZoomSrc = () => { }
        window.__setZoomPos = () => { }

        return () => {
            window.removeEventListener('mousemove', onMove)
            document.removeEventListener('mouseleave', onLeave)
            document.removeEventListener('mouseenter', onEnter)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // On mobile: render nothing extra
    if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
        return <>{children}</>
    }

    const styles = VARIANT_STYLES[variant]

    return (
        <>
            {/* DOT — inner cursor */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999]"
                style={{
                    x: dotX,
                    y: dotY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    scale: styles.dotScale,
                    opacity: styles.dotOpacity,
                    backgroundColor: styles.dotBg,
                }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
            />

            {/* RING — outer cursor */}
            <motion.div
                className="fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[9998]"
                style={{
                    x: ringX,
                    y: ringYActual,
                    translateX: '-50%',
                    translateY: '-50%',
                    mixBlendMode: styles.mixBlend as React.CSSProperties['mixBlendMode'],
                }}
                animate={{
                    scale: styles.ringScale,
                    opacity: styles.ringOpacity,
                    borderColor: styles.ringBorder,
                    borderWidth: variant === 'zoom' ? 2 : 1,
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
            />

            {/* Zoom Lens Label (visible in zoom mode) */}
            {variant === 'zoom' && (
                <motion.div
                    className="fixed pointer-events-none z-[9999] text-white text-[8px] tracking-[0.3em] uppercase font-semibold"
                    style={{
                        x: ringX,
                        y: ringYActual,
                        translateX: '-50%',
                        translateY: '120%',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.7 }}
                    exit={{ opacity: 0 }}
                >
                    ZOOM
                </motion.div>
            )}

            {children}
        </>
    )
}
