// components/ui/InstallPrompt.tsx
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

export default function InstallPrompt() {
    const [showPrompt, setShowPrompt] = useState(false)
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null)

    useEffect(() => {
        // Only show on mobile
        if (window.innerWidth >= 1024) return

        // Check if already PWA
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches
        if (isStandalone) return

        // Handle install prompt event
        const handleBeforeInstallPrompt = (e: any) => {
            e.preventDefault()
            setDeferredPrompt(e)
            // Show prompt after 5 seconds
            setTimeout(() => setShowPrompt(true), 5000)
        }

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
        }
    }, [])

    const handleInstall = async () => {
        if (!deferredPrompt) return
        deferredPrompt.prompt()
        const { outcome } = await deferredPrompt.userChoice
        if (outcome === 'accepted') {
            setShowPrompt(false)
        }
        setDeferredPrompt(null)
    }

    return (
        <AnimatePresence>
            {showPrompt && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="fixed bottom-20 left-4 right-4 z-50 bg-white/95 backdrop-blur-xl border border-[#0a0a0a]/10 p-4 rounded-xl shadow-xl lg:hidden flex items-center justify-between gap-4"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#0a0a0a] rounded-lg flex items-center justify-center shrink-0">
                            <span className="font-serif text-white text-xs font-bold tracking-wider">M</span>
                        </div>
                        <div>
                            <p className="font-medium text-sm text-[#0a0a0a]">Install App</p>
                            <p className="text-[10px] text-[#0a0a0a]/60">Faster experience, better performance</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setShowPrompt(false)}
                            className="px-3 py-1.5 text-xs font-medium text-[#0a0a0a]/60"
                        >
                            Not now
                        </button>
                        <button
                            onClick={handleInstall}
                            className="bg-[#0a0a0a] text-white px-3 py-1.5 rounded-lg text-xs font-medium"
                        >
                            Install
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
