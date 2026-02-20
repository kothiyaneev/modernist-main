'use client';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cartStore';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, CreditCard, Truck, ShieldCheck, MapPin } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';

// Validation Schemas
const shippingSchema = z.object({
    firstName: z.string().min(2, 'Required'),
    lastName: z.string().min(2, 'Required'),
    address: z.string().min(5, 'Required'),
    city: z.string().min(2, 'Required'),
    zip: z.string().min(5, 'Required'),
    country: z.string().min(2, 'Required'),
});

const paymentSchema = z.object({
    cardNumber: z.string().regex(/^\d{16}$/, 'Invalid card number'),
    expiry: z.string().regex(/^\d{2}\/\d{2}$/, 'MM/YY'),
    cvc: z.string().regex(/^\d{3,4}$/, 'Invalid CVC'),
});

type ShippingData = z.infer<typeof shippingSchema>;
type PaymentData = z.infer<typeof paymentSchema>;

const STEPS = ['Shipping', 'Payment', 'Review'];

export default function CheckoutPage() {
    const { items, total, clearCart } = useCartStore();
    const { user } = useAuth();
    const router = useRouter();
    const [step, setStep] = useState(0);
    const [loading, setLoading] = useState(false);

    // Form States
    const [shippingData, setShippingData] = useState<ShippingData | null>(null);
    const [paymentData, setPaymentData] = useState<PaymentData | null>(null);

    const { register: registerShipping, handleSubmit: handleSubmitShipping, formState: { errors: shippingErrors } } = useForm<ShippingData>({
        resolver: zodResolver(shippingSchema),
        defaultValues: {
            firstName: user?.name?.split(' ')[0] || '',
            lastName: user?.name?.split(' ')[1] || '',
        }
    });

    const { register: registerPayment, handleSubmit: handleSubmitPayment, formState: { errors: paymentErrors } } = useForm<PaymentData>({
        resolver: zodResolver(paymentSchema)
    });

    // Guards
    useEffect(() => {
        if (items.length === 0) {
            router.push('/cart');
        }
    }, [items, router]);

    const onShippingSubmit = (data: ShippingData) => {
        setShippingData(data);
        setStep(1);
        window.scrollTo(0, 0);
    };

    const onPaymentSubmit = (data: PaymentData) => {
        setPaymentData(data);
        setStep(2);
        window.scrollTo(0, 0);
    };

    const handlePlaceOrder = async () => {
        setLoading(true);
        // Simulate processing
        await new Promise(r => setTimeout(r, 2000));

        clearCart();
        toast.success("Order confirmed!");
        router.push('/order-confirmation?id=' + Math.floor(Math.random() * 1000000));
    };

    if (items.length === 0) return null;

    return (
        <main className="min-h-screen bg-[#fafaf8] lg:grid lg:grid-cols-2">

            {/* Left: Forms */}
            <div className="px-6 py-12 lg:px-24 xl:px-32">
                <Link href="/" className="block mb-12 font-serif text-2xl font-bold tracking-tight">MODERNIST.</Link>

                {/* Breadcrumbs / Steps */}
                <div className="flex items-center gap-4 mb-12 text-xs uppercase tracking-widest text-[#0a0a0a]/40">
                    {STEPS.map((s, i) => (
                        <div key={s} className={`flex items-center gap-2 ${step >= i ? 'text-[#0a0a0a]' : ''}`}>
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center border ${step >= i ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white' : 'border-[#0a0a0a]/20'}`}>
                                {step > i ? <Check size={10} /> : i + 1}
                            </span>
                            {s}
                            {i < STEPS.length - 1 && <ChevronRight size={10} className="text-[#0a0a0a]/20" />}
                        </div>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {step === 0 && (
                        <motion.form
                            key="shipping"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            onSubmit={handleSubmitShipping(onShippingSubmit)}
                            className="space-y-6 max-w-lg"
                        >
                            <h2 className="font-serif text-2xl mb-6">Shipping Details</h2>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60">First Name</label>
                                    <input {...registerShipping('firstName')} className="w-full border p-3 rounded-sm bg-white border-[#0a0a0a]/10 focus:border-[#0a0a0a] outline-none" />
                                    {shippingErrors.firstName && <p className="text-red-500 text-xs">{shippingErrors.firstName.message}</p>}
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60">Last Name</label>
                                    <input {...registerShipping('lastName')} className="w-full border p-3 rounded-sm bg-white border-[#0a0a0a]/10 focus:border-[#0a0a0a] outline-none" />
                                    {shippingErrors.lastName && <p className="text-red-500 text-xs">{shippingErrors.lastName.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60">Address</label>
                                <input {...registerShipping('address')} className="w-full border p-3 rounded-sm bg-white border-[#0a0a0a]/10 focus:border-[#0a0a0a] outline-none" placeholder="123 Fashion St" />
                                {shippingErrors.address && <p className="text-red-500 text-xs">{shippingErrors.address.message}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60">City</label>
                                    <input {...registerShipping('city')} className="w-full border p-3 rounded-sm bg-white border-[#0a0a0a]/10 focus:border-[#0a0a0a] outline-none" />
                                    {shippingErrors.city && <p className="text-red-500 text-xs">{shippingErrors.city.message}</p>}
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60">ZIP Code</label>
                                    <input {...registerShipping('zip')} className="w-full border p-3 rounded-sm bg-white border-[#0a0a0a]/10 focus:border-[#0a0a0a] outline-none" />
                                    {shippingErrors.zip && <p className="text-red-500 text-xs">{shippingErrors.zip.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60">Country</label>
                                <select {...registerShipping('country')} className="w-full border p-3 rounded-sm bg-white border-[#0a0a0a]/10 focus:border-[#0a0a0a] outline-none">
                                    <option value="US">United States</option>
                                    <option value="UK">United Kingdom</option>
                                    <option value="CA">Canada</option>
                                </select>
                            </div>

                            <button type="submit" className="w-full bg-[#0a0a0a] text-white py-4 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/90 transition-colors mt-8">
                                Continue to Payment
                            </button>
                        </motion.form>
                    )}

                    {step === 1 && (
                        <motion.form
                            key="payment"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            onSubmit={handleSubmitPayment(onPaymentSubmit)}
                            className="space-y-6 max-w-lg"
                        >
                            <h2 className="font-serif text-2xl mb-6">Payment Method</h2>

                            <div className="p-4 border border-[#0a0a0a] bg-white flex items-center gap-4 mb-6">
                                <CreditCard size={20} />
                                <span className="text-sm font-medium">Credit Card</span>
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60">Card Number</label>
                                <input {...registerPayment('cardNumber')} className="w-full border p-3 rounded-sm bg-white border-[#0a0a0a]/10 focus:border-[#0a0a0a] outline-none" placeholder="0000 0000 0000 0000" maxLength={16} />
                                {paymentErrors.cardNumber && <p className="text-red-500 text-xs">{paymentErrors.cardNumber.message}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60">Expiry Date</label>
                                    <input {...registerPayment('expiry')} className="w-full border p-3 rounded-sm bg-white border-[#0a0a0a]/10 focus:border-[#0a0a0a] outline-none" placeholder="MM/YY" maxLength={5} />
                                    {paymentErrors.expiry && <p className="text-red-500 text-xs">{paymentErrors.expiry.message}</p>}
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60">CVC</label>
                                    <input {...registerPayment('cvc')} className="w-full border p-3 rounded-sm bg-white border-[#0a0a0a]/10 focus:border-[#0a0a0a] outline-none" placeholder="123" maxLength={4} />
                                    {paymentErrors.cvc && <p className="text-red-500 text-xs">{paymentErrors.cvc.message}</p>}
                                </div>
                            </div>

                            <div className="flex gap-4 mt-8">
                                <button type="button" onClick={() => setStep(0)} className="w-1/3 border border-[#0a0a0a]/20 text-[#0a0a0a] py-4 text-xs tracking-widest uppercase hover:bg-white transition-colors">
                                    Back
                                </button>
                                <button type="submit" className="w-2/3 bg-[#0a0a0a] text-white py-4 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/90 transition-colors">
                                    Review Order
                                </button>
                            </div>
                        </motion.form>
                    )}

                    {step === 2 && shippingData && paymentData && (
                        <motion.div
                            key="review"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-8 max-w-lg"
                        >
                            <h2 className="font-serif text-2xl mb-6">Review Order</h2>

                            <div className="bg-white p-6 border border-[#0a0a0a]/5 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-3">
                                        <MapPin className="text-[#0a0a0a]/40" size={18} />
                                        <div>
                                            <p className="text-xs uppercase tracking-widest text-[#0a0a0a]/40 mb-1">Shipping To</p>
                                            <p className="text-sm font-medium">{shippingData.firstName} {shippingData.lastName}</p>
                                            <p className="text-sm text-[#0a0a0a]/60">{shippingData.address}, {shippingData.city}</p>
                                            <p className="text-sm text-[#0a0a0a]/60">{shippingData.zip}, {shippingData.country}</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setStep(0)} className="text-[10px] underline">Edit</button>
                                </div>
                                <hr className="border-[#0a0a0a]/5" />
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-3">
                                        <CreditCard className="text-[#0a0a0a]/40" size={18} />
                                        <div>
                                            <p className="text-xs uppercase tracking-widest text-[#0a0a0a]/40 mb-1">Payment Method</p>
                                            <p className="text-sm font-medium">Visa ending in {paymentData.cardNumber.slice(-4)}</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setStep(1)} className="text-[10px] underline">Edit</button>
                                </div>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                disabled={loading}
                                className="w-full bg-[#0a0a0a] text-white py-5 text-sm tracking-widest uppercase hover:bg-[#0a0a0a]/90 transition-colors disabled:opacity-70 shadow-xl"
                            >
                                {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                            </button>

                            <p className="text-center text-[10px] text-[#0a0a0a]/40 flex items-center justify-center gap-2">
                                <ShieldCheck size={12} /> Secure 256-bit SSL Encrypted Payment
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Right: Order Summary - Sticky */}
            <div className="hidden lg:block bg-[#f0f0f0] p-12 xl:p-24 border-l border-[#0a0a0a]/5">
                <div className="sticky top-12 max-w-md">
                    <h3 className="font-serif text-xl mb-8">Order Summary</h3>

                    <div className="space-y-6 mb-8 max-h-[50vh] overflow-y-auto pr-4 custom-scrollbar">
                        {items.map(item => (
                            <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                                <div className="relative w-16 h-20 bg-white shrink-0">
                                    <Image src={item.image} alt="" fill className="object-cover" />
                                    <span className="absolute -top-2 -right-2 bg-[#0a0a0a]/80 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                                        {item.quantity}
                                    </span>
                                </div>
                                <div className="flex-1">
                                    <p className="font-serif text-sm">{item.name}</p>
                                    <p className="text-[10px] text-[#0a0a0a]/50 uppercase mt-1">{item.selectedSize} / {item.selectedColor || 'Standard'}</p>
                                </div>
                                <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>

                    <hr className="border-[#0a0a0a]/10 mb-6" />

                    <div className="space-y-3 text-sm text-[#0a0a0a]/60 mb-6">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                    </div>

                    <div className="flex justify-between font-serif text-2xl text-[#0a0a0a]">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </main>
    )
}
