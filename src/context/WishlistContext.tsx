'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';
import { useAuth } from './AuthContext';
import { DB } from '@/services/db';

// Define the shape of a wishlist item. We'll store basic info to avoid complex lookups.
interface WishlistItem {
    id: number;
    name: string;
    price: number | string; // Handle both types
    image: string;
}

interface WishlistContextType {
    wishlist: WishlistItem[];
    addToWishlist: (item: WishlistItem) => void;
    removeFromWishlist: (id: number) => void;
    isInWishlist: (id: number) => boolean;
    getWishlistCount: () => number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
    const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
    const { user } = useAuth();

    // Load wishlist on mount or user change
    useEffect(() => {
        setWishlist(DB.getWishlist());
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user]);

    // Save to DB whenever wishlist changes
    useEffect(() => {
        // Simple save, assuming DB handles key logic based on current user
        DB.saveWishlist(wishlist);
    }, [wishlist, user]);

    // Sync across tabs
    useEffect(() => {
        const handleStorage = () => {
            setWishlist(DB.getWishlist());
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, [user]);

    const addToWishlist = (item: WishlistItem) => {
        const isAlreadyInWishlist = wishlist.some((i) => i.id === item.id);

        if (isAlreadyInWishlist) {
            toast.info("Item already in wishlist");
            return;
        }

        setWishlist((prev) => [...prev, item]);
        toast.success("Added to wishlist");
    };

    const removeFromWishlist = (id: number) => {
        setWishlist((prev) => prev.filter((item) => item.id !== id));
        toast.info("Removed from wishlist");
    };

    const isInWishlist = (id: number) => {
        return wishlist.some((item) => item.id === id);
    };

    const getWishlistCount = () => {
        return wishlist.length;
    };

    return (
        <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist, getWishlistCount }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (context === undefined) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
}
