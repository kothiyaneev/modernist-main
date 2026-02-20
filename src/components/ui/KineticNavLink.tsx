'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

type Props = {
    children: React.ReactNode
    onClick?: () => void
    href?: string
    className?: string
}

export const KineticNavLink = ({ children, onClick, href, className = '' }: Props) => {
    const inner = (
        <motion.span
            className={`relative font-sans text-[11px] font-semibold tracking-[0.18em] uppercase overflow-hidden inline-flex flex-col h-[1em] leading-none cursor-pointer ${className}`}
            whileHover="hover"
            initial="rest"
        >
            {/* Original text — slides up on hover */}
            <motion.span
                className="block"
                variants={{
                    rest: { y: 0 },
                    hover: { y: '-110%' },
                }}
                transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            >
                {children}
            </motion.span>

            {/* Bold clone — slides in from below on hover */}
            <motion.span
                className="absolute inset-0 font-bold"
                aria-hidden="true"
                variants={{
                    rest: { y: '110%' },
                    hover: { y: 0 },
                }}
                transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            >
                {children}
            </motion.span>
        </motion.span>
    )

    if (href) {
        return <Link href={href} onClick={onClick}>{inner}</Link>
    }

    return <button onClick={onClick}>{inner}</button>
}
