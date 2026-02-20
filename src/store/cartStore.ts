'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'sonner';

export type CartItem = {
    id: string; // Ensure string type 
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    selectedSize: string;
    selectedColor?: string;
    quantity: number;
    href: string;
};

type CartState = {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
    removeItem: (id: string, size: string) => void;
    updateQuantity: (id: string, size: string, quantity: number) => void;
    clearCart: () => void;
    total: number;
    count: number;
    openCart: boolean;
    setOpenCart: (open: boolean) => void;
};

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            total: 0,
            count: 0,
            openCart: false,
            setOpenCart: (open) => set({ openCart: open }),

            addItem: (newItem) => {
                const { items } = get();
                const existingItemIndex = items.findIndex(
                    (i) => i.id === newItem.id && i.selectedSize === newItem.selectedSize && i.selectedColor === newItem.selectedColor
                );

                let updatedItems;
                if (existingItemIndex > -1) {
                    updatedItems = [...items];
                    updatedItems[existingItemIndex].quantity += (newItem.quantity || 1);
                } else {
                    updatedItems = [...items, { ...newItem, quantity: newItem.quantity || 1 }];
                }

                const count = updatedItems.reduce((acc, item) => acc + item.quantity, 0);
                const total = updatedItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

                set({ items: updatedItems, count, total, openCart: true });
                // Toast is handled in UI component usually, but could be here
            },

            removeItem: (id, size) => {
                const { items } = get();
                const updatedItems = items.filter((i) => !(i.id === id && i.selectedSize === size));
                const count = updatedItems.reduce((acc, item) => acc + item.quantity, 0);
                const total = updatedItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
                set({ items: updatedItems, count, total });
                toast.info("Item removed from cart");
            },

            updateQuantity: (id, size, quantity) => {
                const { items } = get();
                const updatedItems = items.map((item) =>
                    item.id === id && item.selectedSize === size
                        ? { ...item, quantity: Math.max(1, quantity) }
                        : item
                );
                const count = updatedItems.reduce((acc, item) => acc + item.quantity, 0);
                const total = updatedItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
                set({ items: updatedItems, count, total });
            },

            clearCart: () => set({ items: [], count: 0, total: 0 }),
        }),
        {
            name: 'modernist-cart-storage',
        }
    )
);
