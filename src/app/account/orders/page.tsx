'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, ChevronRight, Clock, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// Mock Data
const MOCK_ORDERS = [
    {
        id: 'ORD-123456',
        date: 'Oct 24, 2023',
        status: 'Processing',
        total: 245.00,
        items: [
            { name: 'The Modernist Coat', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop', price: 195.00, quantity: 1, size: 'L' },
            { name: 'Classic Tee', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop', price: 50.00, quantity: 1, size: 'L' }
        ]
    },
    {
        id: 'ORD-789012',
        date: 'Sep 12, 2023',
        status: 'Delivered',
        total: 120.00,
        items: [
            { name: 'Linen Trousers', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1974&auto=format&fit=crop', price: 120.00, quantity: 1, size: '32' }
        ]
    }
];

export default function OrdersPage() {
    return (
        <div className="space-y-8">
            <h1 className="font-serif text-3xl mb-8">Order History</h1>

            <div className="space-y-6">
                {MOCK_ORDERS.map((order, idx) => (
                    <motion.div
                        key={order.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white border border-[#0a0a0a]/5 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
                    >
                        {/* Header */}
                        <div className="bg-[#fafaf8] px-6 py-4 flex flex-wrap gap-4 justify-between items-center border-b border-[#0a0a0a]/5">
                            <div className="flex gap-8 text-sm">
                                <div>
                                    <p className="text-[#0a0a0a]/40 text-[10px] uppercase tracking-widest">Order Placed</p>
                                    <p className="font-medium text-[#0a0a0a]">{order.date}</p>
                                </div>
                                <div>
                                    <p className="text-[#0a0a0a]/40 text-[10px] uppercase tracking-widest">Total</p>
                                    <p className="font-medium text-[#0a0a0a]">${order.total.toFixed(2)}</p>
                                </div>
                                <div>
                                    <p className="text-[#0a0a0a]/40 text-[10px] uppercase tracking-widest">Order #</p>
                                    <p className="font-medium text-[#0a0a0a]">{order.id}</p>
                                </div>
                            </div>
                            <Link href={`/order-confirmation?id=${order.id}`} className="text-xs uppercase tracking-widest border px-4 py-2 hover:bg-[#0a0a0a] hover:text-white transition-colors">
                                View Details
                            </Link>
                        </div>

                        {/* Items */}
                        <div className="p-6">
                            <div className="flex items-center gap-2 mb-6 text-sm font-medium">
                                {order.status === 'Delivered' ? (
                                    <span className="text-green-600 flex items-center gap-2"><CheckCircle size={16} /> Delivered</span>
                                ) : (
                                    <span className="text-amber-600 flex items-center gap-2"><Clock size={16} /> {order.status}</span>
                                )}
                            </div>

                            <div className="space-y-6">
                                {order.items.map((item, i) => (
                                    <div key={i} className="flex gap-6 items-start">
                                        <div className="relative w-20 h-24 bg-[#f5f5f3] shrink-0">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-serif text-lg">{item.name}</h4>
                                            <p className="text-xs text-[#0a0a0a]/50 mt-1 uppercase">Size: {item.size} | Qty: {item.quantity}</p>
                                            <div className="mt-2 flex gap-4">
                                                <button className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60 hover:text-[#0a0a0a] border-b border-transparent hover:border-[#0a0a0a] transition-all pb-px">
                                                    Buy Again
                                                </button>
                                                <button className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/60 hover:text-[#0a0a0a] border-b border-transparent hover:border-[#0a0a0a] transition-all pb-px">
                                                    Write a Review
                                                </button>
                                            </div>
                                        </div>
                                        <p className="font-medium text-sm">${item.price.toFixed(2)}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
