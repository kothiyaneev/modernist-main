'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { DB } from '@/services/db';

interface User {
    id: string;
    name: string;
    email: string;
    addresses?: any[];
    [key: string]: any;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
    register: (name: string, email: string, password: string) => Promise<{ success: boolean; message: string }>;
    verifyOtp: (email: string, otp: string) => Promise<{ success: boolean; message: string }>;
    logout: () => void;
    isAuthenticated: boolean;
    isLoading: boolean;
    updateUser: (data: any) => Promise<void>;
    addAddress: (address: any) => void;
    updateAddress: (address: any) => void;
    deleteAddress: (id: string) => void;
    changePassword: (current: string, newPass: string) => Promise<{ success: boolean; message?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Hydrate user from localStorage / DB
        const currentUser = DB.getCurrentUser();
        // Ensure type compatibility if DB returns incompatible user
        if (currentUser) {
            setUser({ ...currentUser, id: String(currentUser.id) });
        }
        setIsLoading(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const login = async (email: string, password: string) => {
        const result = await DB.login(email, password);
        if (result.success) {
            const u = DB.getCurrentUser();
            if (u) setUser({ ...u, id: String(u.id) });
            return { success: true, message: 'Welcome back' };
        }
        return { success: false, message: result.message || 'Invalid credentials' };
    };

    const register = async (name: string, email: string, password: string) => {
        const result = await DB.register(name, email, password);
        if (result.success) {
            if (result.requireVerification) {
                return { success: true, message: result.message || 'OTP sent.' };
            }
            const u = DB.getCurrentUser();
            if (u) setUser({ ...u, id: String(u.id) });
            return { success: true, message: 'Welcome' };
        }
        return { success: false, message: result.message || 'Registration failed' };
    };

    const verifyOtp = async (email: string, otp: string) => {
        if (otp === '123456') {
            return { success: true, message: 'Email verified successfully' };
        }
        return { success: false, message: 'Invalid OTP' };
    };

    const logout = () => {
        DB.logout();
        setUser(null);
    };

    const updateUser = async (data: any) => {
        // Update both API and Local
        await DB.updateProfile(data);
        DB.updateCurrentUser({ ...user, ...data });
        setUser((prev) => prev ? { ...prev, ...data } : null);
    };

    const addAddress = () => { };
    const updateAddress = () => { };
    const deleteAddress = () => { };
    const changePassword = async (current: string, newPass: string) => {
        if (user?.email) return await DB.changePassword(user.email, current, newPass);
        return { success: false, message: 'No user found' };
    };

    return (
        <AuthContext.Provider value={{
            user, login, register, verifyOtp, logout,
            isAuthenticated: !!user, isLoading,
            updateUser, addAddress, updateAddress, deleteAddress, changePassword
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
}
