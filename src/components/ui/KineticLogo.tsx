'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export const KineticLogo = ({ className = '' }: { className?: string }) => {
    const letters = 'MODERNIST'.split('')
    const [rippleIndex, setRippleIndex] = useState<number | null>(null)
    const [isHovered, setIsHovered] = useState(false)

    const handleLetterHover = (index: number) => {
        setRippleIndex(index)
        setTimeout(() => setRippleIndex(null), 700)
    }

    return (
        <Link
            href="/"
            className={`flex items-center select-none ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {letters.map((letter, i) => {
                const distFromRipple = rippleIndex !== null ? Math.abs(i - rippleIndex) : Infinity
                const isAffected = rippleIndex !== null && distFromRipple <= 3
                const rippleLift = isAffected ? Math.max(0, (3 - distFromRipple) * 2.5) : 0

                return (
                    <motion.span
                        key={i}
                        className="font-playfair font-bold text-xl tracking-[0.28em] inline-block"
                        onMouseEnter={() => handleLetterHover(i)}
                        animate={{
                            y: -rippleLift,
                            letterSpacing: isHovered ? '0.32em' : '0.28em',
                        }}
                        transition={{
                            y: { duration: 0.35, ease: 'easeOut' },
                            letterSpacing: { duration: 0.4, ease: 'easeOut', delay: i * 0.015 },
                        }}
                    >
                        {letter}
                    </motion.span>
                )
            })}
        </Link>
    )
}
