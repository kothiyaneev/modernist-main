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
import Link from 'next/link';

const schema = z.object({
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(1, 'Password is required'),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
        setLoading(true);
        // Simulate delay
        await new Promise(r => setTimeout(r, 1000));
        const result = await login(data.email, data.password);

        if (result.success) {
            toast.success(result.message);
            router.push('/account'); // Or redirect to where they came from
        } else {
            toast.error(result.message);
        }
        setLoading(false);
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to access your account and wishlist."
            image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2020&auto=format&fit=crop"
        >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-md">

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
                    <div className="flex justify-between">
                        <label className="text-xs uppercase tracking-widest text-[#0a0a0a]/60">Password</label>
                        <Link href="/forgot-password" className="text-xs text-[#0a0a0a]/40 hover:text-[#0a0a0a] transition-colors">
                            Forgot?
                        </Link>
                    </div>
                    <input
                        {...register('password')}
                        type="password"
                        className="w-full border-b border-[#0a0a0a]/20 py-3 text-[#0a0a0a] bg-transparent focus:border-[#0a0a0a] outline-none transition-colors"
                        placeholder="••••••••"
                    />
                    {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#0a0a0a] text-white py-4 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/90 transition-colors disabled:opacity-70 mt-8"
                >
                    {loading ? 'Signing In...' : 'Sign In'}
                </button>

                <p className="text-center text-xs text-[#0a0a0a]/60 mt-6">
                    New to Modernist?{' '}
                    <Link href="/register" className="text-[#0a0a0a] border-b border-[#0a0a0a]/20 hover:border-[#0a0a0a] pb-0.5 transition-colors">
                        Create an account
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}
