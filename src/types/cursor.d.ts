type CursorVariant = 'default' | 'hover' | 'magnetic' | 'zoom' | 'text' | 'hidden'

declare global {
    interface Window {
        __setCursorVariant?: (variant: CursorVariant) => void
        __setZoomSrc?: (src: string) => void
        __setZoomPos?: (pos: { x: number; y: number }) => void
    }
}
export { }
export type { CursorVariant }
