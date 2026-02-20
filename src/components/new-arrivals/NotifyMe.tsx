'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner' // Using sonner as requested, though prompt does inline success state too

export const NotifyMe = () => {
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async () => {
        if (!email.includes('@')) {
            setError('Please enter a valid email');
            return
        }
        setLoading(true)

        // Simulate API call
        await new Promise(r => setTimeout(r, 800))

        // API call to save email for drop notifications
        // await fetch('/api/drop-notify', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ email })
        // })

        // For now just simulate success
        setLoading(false)
        setSubmitted(true)
        toast.success('You have been added to the drop list.')
    }

    return (
        <section id="notify" className="py-24 px-8 bg-[#fafaf8]">
            <div className="max-w-2xl mx-auto text-center">

                <p className="text-[#0a0a0a]/30 text-[9px] tracking-[0.4em] uppercase mb-4">Join the Drop List</p>
                <h2 className="font-serif text-4xl text-[#0a0a0a] mb-4">
                    Get Early Access
                </h2>
                <p className="text-[#0a0a0a]/50 text-sm mb-12 max-w-md mx-auto leading-relaxed">
                    Be the first to know when new pieces drop.
                    Drop members get 30-minute early access before the public.
                </p>

                <AnimatePresence mode="wait">
                    {!submitted ? (
                        <motion.div
                            key="form"
                            className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto"
                            exit={{ opacity: 0, y: -10 }}
                        >
                            <input
                                type="email"
                                placeholder="your@email.com"
                                value={email}
                                onChange={e => { setEmail(e.target.value); setError('') }}
                                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                                className="flex-1 border border-[#0a0a0a]/20 border-r-0 px-5 py-4 text-sm focus:border-[#0a0a0a] outline-none bg-white min-w-0"
                            />
                            <button
                                onClick={handleSubmit}
                                disabled={loading}
                                className="bg-[#0a0a0a] text-white text-[9px] tracking-[0.3em] uppercase px-8 py-4 hover:bg-[#0a0a0a]/80 transition-colors disabled:opacity-50 flex items-center gap-2 whitespace-nowrap justify-center"
                            >
                                {loading ? (
                                    <div className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin" />
                                ) : 'Notify Me'}
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success"
                            className="flex flex-col items-center gap-4"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <div className="w-12 h-12 border border-[#0a0a0a]/20 rounded-full flex items-center justify-center">
                                <svg className="w-5 h-5 text-[#0a0a0a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <p className="font-serif text-xl text-[#0a0a0a]">You're on the list</p>
                            <p className="text-[#0a0a0a]/40 text-sm">
                                We'll notify you 30 minutes before the next drop at 11:30 AM IST every Friday.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {error && (
                    <p className="text-red-500 text-xs mt-3">{error}</p>
                )}

                {/* Perks */}
                <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-[#0a0a0a]/10">
                    {[
                        { icon: '⏰', title: '30-Min Early Access', desc: 'Before public release' },
                        { icon: '📦', title: 'Free Shipping', desc: 'On your first drop order' },
                        { icon: '🔔', title: 'Instant Alert', desc: 'Email + browser push' },
                    ].map(({ icon, title, desc }) => (
                        <div key={title} className="text-center">
                            <p className="text-xl mb-2">{icon}</p>
                            <p className="text-xs font-medium text-[#0a0a0a] tracking-wide mb-1">{title}</p>
                            <p className="text-[10px] text-[#0a0a0a]/40">{desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
