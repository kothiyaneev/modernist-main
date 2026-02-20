import { useRef, useEffect } from 'react'

export const useZoomCursor = (imageSrc: string) => {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = ref.current
        if (!el || typeof window === 'undefined') return

        // Disable on touch/mobile devices
        if (window.matchMedia('(hover: none)').matches) return

        const handleMouseEnter = () => {
            window.__setCursorVariant?.('zoom')
            window.__setZoomSrc?.(imageSrc)
        }

        const handleMouseMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect()
            const x = ((e.clientX - rect.left) / rect.width) * 100
            const y = ((e.clientY - rect.top) / rect.height) * 100
            window.__setZoomPos?.({ x, y })
        }

        const handleMouseLeave = () => {
            window.__setCursorVariant?.('default')
            window.__setZoomSrc?.('')
        }

        el.addEventListener('mouseenter', handleMouseEnter)
        el.addEventListener('mousemove', handleMouseMove)
        el.addEventListener('mouseleave', handleMouseLeave)

        return () => {
            el.removeEventListener('mouseenter', handleMouseEnter)
            el.removeEventListener('mousemove', handleMouseMove)
            el.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [imageSrc])

    return ref
}
