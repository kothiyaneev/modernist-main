'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Ruler, X } from 'lucide-react'

type Step = 'height' | 'weight' | 'fit' | 'result'
type FitPreference = 'slim' | 'regular' | 'relaxed'

const getRecommendedSize = (
    heightCm: number,
    weightKg: number,
    fit: FitPreference,
    gender: 'men' | 'women'
): { size: string; confidence: number; note: string } => {
    // Simple logic — expand based on your product data
    const bmi = weightKg / Math.pow(heightCm / 100, 2)

    let baseSize: string
    if (gender === 'men') {
        if (heightCm < 168) baseSize = bmi < 22 ? 'XS' : bmi < 25 ? 'S' : 'M'
        else if (heightCm < 175) baseSize = bmi < 22 ? 'S' : bmi < 25 ? 'M' : 'L'
        else if (heightCm < 182) baseSize = bmi < 22 ? 'M' : bmi < 25 ? 'L' : 'XL'
        else baseSize = bmi < 22 ? 'L' : bmi < 25 ? 'XL' : 'XXL'
    } else {
        if (heightCm < 160) baseSize = bmi < 21 ? 'XS' : bmi < 24 ? 'S' : 'M'
        else if (heightCm < 167) baseSize = bmi < 21 ? 'S' : bmi < 24 ? 'M' : 'L'
        else baseSize = bmi < 21 ? 'M' : bmi < 24 ? 'L' : 'XL'
    }

    // Adjust for fit preference
    const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
    const baseIndex = sizes.indexOf(baseSize)
    let finalIndex = baseIndex
    if (fit === 'slim') finalIndex = Math.max(0, baseIndex - 1)
    if (fit === 'relaxed') finalIndex = Math.min(sizes.length - 1, baseIndex + 1)

    const confidence = fit === 'regular' ? 94 : 87

    const notes: Record<string, string> = {
        slim: 'Sized down for a closer fit. If between sizes, go up.',
        regular: 'True to size recommendation.',
        relaxed: 'Sized up for a roomier, oversized feel.',
    }

    return { size: sizes[finalIndex], confidence, note: notes[fit] }
}

export const SizeRecommender = ({ gender }: { gender: 'men' | 'women' }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [step, setStep] = useState<Step>('height')
    const [height, setHeight] = useState('')
    const [weight, setWeight] = useState('')
    const [fit, setFit] = useState<FitPreference>('regular')
    const [result, setResult] = useState<ReturnType<typeof getRecommendedSize> | null>(null)

    const handleCalculate = () => {
        const h = parseFloat(height)
        const w = parseFloat(weight)
        if (!h || !w || h < 140 || h > 220 || w < 40 || w > 150) return
        const recommendation = getRecommendedSize(h, w, fit, gender)
        setResult(recommendation)
        setStep('result')
    }

    const reset = () => {
        setStep('height')
        setHeight('')
        setWeight('')
        setFit('regular')
        setResult(null)
    }

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="text-xs text-[#0a0a0a]/40 underline underline-offset-2 hover:text-[#0a0a0a] transition-colors flex items-center gap-1"
            >
                <Ruler size={14} /> Find My Size
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            className="fixed inset-0 bg-[#0a0a0a]/40 z-[400] backdrop-blur-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.div
                            className="fixed bottom-0 left-0 right-0 bg-white z-[401] p-8 max-w-md mx-auto rounded-t-2xl md:rounded-2xl md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 shadow-2xl"
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }} // For mobile
                            exit={{ y: '100%' }}
                            // Adjust for desktop centering logic if needed, but keeping simple for now
                            transition={{ type: 'spring', damping: 30, stiffness: 400 }}
                        >
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="font-serif text-xl text-[#0a0a0a]">Find Your Size</h3>
                                <button onClick={() => setIsOpen(false)} className="text-[#0a0a0a]/30 hover:text-[#0a0a0a] transition-colors"><X size={20} /></button>
                            </div>

                            <AnimatePresence mode="wait">
                                {step === 'height' && (
                                    <motion.div key="height" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <p className="text-sm text-[#0a0a0a]/60 mb-6">What is your height? (cm)</p>
                                        <input
                                            type="number"
                                            placeholder="e.g. 175"
                                            value={height}
                                            onChange={e => setHeight(e.target.value)}
                                            className="w-full border-b border-[#0a0a0a]/20 pb-3 text-2xl font-serif outline-none focus:border-[#0a0a0a] transition-colors bg-transparent"
                                            autoFocus
                                        />
                                        <button
                                            onClick={() => height && setStep('weight')}
                                            disabled={!height}
                                            className="mt-8 w-full bg-[#0a0a0a] text-white text-[10px] tracking-widest uppercase py-4 disabled:opacity-30 hover:bg-[#0a0a0a]/90 transition-colors"
                                        >
                                            Next →
                                        </button>
                                    </motion.div>
                                )}

                                {step === 'weight' && (
                                    <motion.div key="weight" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <p className="text-sm text-[#0a0a0a]/60 mb-6">What is your weight? (kg)</p>
                                        <input
                                            type="number"
                                            placeholder="e.g. 70"
                                            value={weight}
                                            onChange={e => setWeight(e.target.value)}
                                            className="w-full border-b border-[#0a0a0a]/20 pb-3 text-2xl font-serif outline-none focus:border-[#0a0a0a] transition-colors bg-transparent"
                                            autoFocus
                                        />
                                        <button
                                            onClick={() => weight && setStep('fit')}
                                            disabled={!weight}
                                            className="mt-8 w-full bg-[#0a0a0a] text-white text-[10px] tracking-widest uppercase py-4 disabled:opacity-30 hover:bg-[#0a0a0a]/90 transition-colors"
                                        >
                                            Next →
                                        </button>
                                    </motion.div>
                                )}

                                {step === 'fit' && (
                                    <motion.div key="fit" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <p className="text-sm text-[#0a0a0a]/60 mb-6">How do you prefer your clothes to fit?</p>
                                        <div className="space-y-3">
                                            {([
                                                { value: 'slim', label: 'Slim', desc: 'Close to the body' },
                                                { value: 'regular', label: 'Regular', desc: 'As designed, true to size' },
                                                { value: 'relaxed', label: 'Relaxed', desc: 'Loose, oversized feel' },
                                            ] as { value: FitPreference; label: string; desc: string }[]).map(option => (
                                                <button
                                                    key={option.value}
                                                    onClick={() => setFit(option.value)}
                                                    className={`w-full flex items-center justify-between p-4 border transition-all ${fit === option.value ? 'border-[#0a0a0a] bg-[#0a0a0a]/5' : 'border-[#0a0a0a]/15 hover:border-[#0a0a0a]/40'
                                                        }`}
                                                >
                                                    <span className="text-sm text-[#0a0a0a]">{option.label}</span>
                                                    <span className="text-xs text-[#0a0a0a]/40">{option.desc}</span>
                                                </button>
                                            ))}
                                        </div>
                                        <button
                                            onClick={handleCalculate}
                                            className="mt-8 w-full bg-[#0a0a0a] text-white text-[10px] tracking-widest uppercase py-4 hover:bg-[#0a0a0a]/90 transition-colors"
                                        >
                                            Get My Size →
                                        </button>
                                    </motion.div>
                                )}

                                {step === 'result' && result && (
                                    <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                                        <p className="text-[9px] tracking-[0.35em] uppercase text-[#0a0a0a]/30 mb-4">Your recommended size</p>
                                        <motion.div
                                            className="w-28 h-28 border-2 border-[#0a0a0a] flex items-center justify-center mx-auto mb-6 rounded-full"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: 'spring', damping: 15 }}
                                        >
                                            <span className="font-serif text-4xl text-[#0a0a0a]">{result.size}</span>
                                        </motion.div>
                                        <p className="text-sm text-[#0a0a0a]/50 mb-2">{result.confidence}% confidence</p>
                                        <p className="text-xs text-[#0a0a0a]/40 max-w-xs mx-auto mb-8">{result.note}</p>
                                        <div className="flex gap-3">
                                            <button
                                                onClick={reset}
                                                className="flex-1 border border-[#0a0a0a]/20 text-[10px] tracking-widest uppercase py-3 hover:border-[#0a0a0a] transition-colors"
                                            >
                                                Recalculate
                                            </button>
                                            <button
                                                onClick={() => setIsOpen(false)}
                                                className="flex-1 bg-[#0a0a0a] text-white text-[10px] tracking-widest uppercase py-3 hover:bg-[#0a0a0a]/90 transition-colors"
                                            >
                                                Got It — Size {result.size}
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}
