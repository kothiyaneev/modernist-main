'use client';

import { useState } from 'react';

export default function NewsletterForm() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email.trim()) {
            setSubmitted(true);
            setEmail('');
        }
    };

    if (submitted) {
        return (
            <p className="text-white text-sm font-medium animate-fade-in-up">
                ✓ You&apos;re on the list! We&apos;ll be in touch.
            </p>
        );
    }

    return (
        <form
            className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto"
            onSubmit={handleSubmit}
        >
            <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-3 rounded-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:border-white transition-colors text-sm"
            />
            <button
                type="submit"
                className="px-6 py-3 bg-white text-gray-900 rounded-full text-sm font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
            >
                Subscribe
            </button>
        </form>
    );
}
