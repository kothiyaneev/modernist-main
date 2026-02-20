'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { OTPInput } from '@/components/auth/OTPInput';
import Link from 'next/link';
import { Check } from 'lucide-react';

const schemaPhase1 = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters')
        .regex(/[A-Z]/, 'Must contain one uppercase letter')
        .regex(/[0-9]/, 'Must contain one number'),
});

type FormDataPhase1 = z.infer<typeof schemaPhase1>;

export default function RegisterPage() {
    const { register: authRegister, verifyOtp } = useAuth(); // Renamed to avoid conflict
    const router = useRouter();
    const [phase, setPhase] = useState<'details' | 'otp' | 'welcome'>('details');
    const [email, setEmail] = useState('');

    const { register, handleSubmit, watch, formState: { errors } } = useForm<FormDataPhase1>({
        resolver: zodResolver(schemaPhase1),
        mode: 'onChange'
    });

    const [loading, setLoading] = useState(false);
    const password = watch('password', '');

    // Password strength logic
    const strength = {
        validLength: password ? password.length >= 8 : false,
        hasUpper: password ? /[A-Z]/.test(password) : false,
        hasLower: password ? /[a-z]/.test(password) : false,
        hasNumber: password ? /[0-9]/.test(password) : false,
    };
    const strengthScore = Object.values(strength).filter(Boolean).length;

    const onSubmitPhase1 = async (data: FormDataPhase1) => {
        setLoading(true);
        await new Promise(r => setTimeout(r, 1000));
        const result = await authRegister(data.name, data.email, data.password);

        if (result.success) {
            setEmail(data.email);
            setPhase('otp');
            toast.success(result.message);
        } else {
            toast.error(result.message);
        }
        setLoading(false);
    };

    const handleVerifyOtp = async (otp: string) => {
        setLoading(true);
        await new Promise(r => setTimeout(r, 1000));
        const result = await verifyOtp(email, otp);

        if (result.success) {
            setPhase('welcome');
            toast.success('Account verified!');
            setTimeout(() => router.push('/account'), 2000);
        } else {
            toast.error(result.message);
        }
        setLoading(false);
    };

    return (
        <AuthLayout
            title={phase === 'details' ? 'Create Account' : (phase === 'otp' ? 'Verify Email' : 'Welcome')}
            subtitle={phase === 'details' ? 'Join Modernist for exclusive access and rewards.' : (phase === 'otp' ? `Enter the code sent to ${email}` : 'Your account has been created.')}
            image="https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=2070&auto=format&fit=crop"
        >
            <AnimatePresence mode="wait">
                {phase === 'details' && (
                    <motion.form
                        key="details"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="space-y-6 max-w-md"
                        onSubmit={handleSubmit(onSubmitPhase1)}
                    >
                        {/* Name */}
                        <div className="space-y-1">
                            <label className="text-xs uppercase tracking-widest text-[#0a0a0a]/60">Full Name</label>
                            <input
                                {...register('name')}
                                className="w-full border-b border-[#0a0a0a]/20 py-3 text-[#0a0a0a] bg-transparent focus:border-[#0a0a0a] outline-none transition-colors"
                                placeholder="John Doe"
                            />
                            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                        </div>

                        {/* Email */}
                        <div className="space-y-1">
                            <label className="text-xs uppercase tracking-widest text-[#0a0a0a]/60">Email</label>
                            <input
                                {...register('email')}
                                type="email"
                                className="w-full border-b border-[#0a0a0a]/20 py-3 text-[#0a0a0a] bg-transparent focus:border-[#0a0a0a] outline-none transition-colors"
                                placeholder="name@example.com"
                            />
                            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                        </div>

                        {/* Password */}
                        <div className="space-y-1">
                            <label className="text-xs uppercase tracking-widest text-[#0a0a0a]/60">Password</label>
                            <input
                                {...register('password')}
                                type="password"
                                className="w-full border-b border-[#0a0a0a]/20 py-3 text-[#0a0a0a] bg-transparent focus:border-[#0a0a0a] outline-none transition-colors"
                                placeholder="••••••••"
                            />
                            {/* Strength Meter */}
                            {password && (
                                <div className="flex gap-2 mt-2">
                                    {[1, 2, 3, 4].map((level) => (
                                        <div
                                            key={level}
                                            className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${strengthScore >= level ? (strengthScore > 2 ? 'bg-green-500' : 'bg-yellow-500') : 'bg-gray-100'}`}
                                        />
                                    ))}
                                </div>
                            )}
                            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
                            <ul className="text-[10px] text-[#0a0a0a]/40 mt-2 space-y-1">
                                <li className={strength.validLength ? 'text-green-600' : ''}>• At least 8 characters</li>
                                <li className={strength.hasUpper ? 'text-green-600' : ''}>• One uppercase letter</li>
                                <li className={strength.hasNumber ? 'text-green-600' : ''}>• One number</li>
                            </ul>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#0a0a0a] text-white py-4 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/90 transition-colors disabled:opacity-70 mt-4"
                        >
                            {loading ? 'Creating Account...' : 'Continue'}
                        </button>

                        <p className="text-center text-xs text-[#0a0a0a]/60 mt-6">
                            Already have an account?{' '}
                            <Link href="/login" className="text-[#0a0a0a] border-b border-[#0a0a0a]/20 hover:border-[#0a0a0a] pb-0.5 transition-colors">
                                Sign in
                            </Link>
                        </p>
                    </motion.form>
                )}

                {phase === 'otp' && (
                    <motion.div
                        key="otp"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                    >
                        <div className="flex justify-center">
                            <OTPInput
                                length={6}
                                onChange={() => { }}
                                onComplete={handleVerifyOtp}
                            />
                        </div>
                        <p className="text-xs text-[#0a0a0a]/40 text-center">
                            Didn&apos;t receive code? <button className="text-[#0a0a0a] underline">Resend</button>
                        </p>
                        {loading && (
                            <div className="flex justify-center">
                                <div className="w-5 h-5 border-2 border-[#0a0a0a]/20 border-t-[#0a0a0a] rounded-full animate-spin" />
                            </div>
                        )}
                    </motion.div>
                )}

                {phase === 'welcome' && (
                    <motion.div
                        key="welcome"
                        initial={{ opacity: 1, scale: 0.9 }} // Fixed initial opacity to 1 to avoid flicker if mode="wait"
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12"
                    >
                        <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Check size={32} />
                        </div>
                        <h2 className="font-serif text-2xl text-[#0a0a0a] mb-2">You&apos;re In.</h2>
                        <p className="text-sm text-[#0a0a0a]/60 mb-8">Redirecting you to your account...</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </AuthLayout>
    );
}
