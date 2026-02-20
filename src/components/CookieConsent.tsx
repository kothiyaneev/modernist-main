'use client';

import { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

export default function CookieConsent() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('modernist_cookie_consent');
        if (!consent) {
            // Show after a short delay for better UX
            const timer = setTimeout(() => setIsVisible(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('modernist_cookie_consent', 'accepted');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('modernist_cookie_consent', 'declined');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[70] px-4 pb-4 sm:px-6">
            <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-xl shadow-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex items-start gap-3 flex-1">
                    <Cookie size={24} className="text-gray-400 shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm text-gray-700 font-medium mb-0.5">We value your privacy</p>
                        <p className="text-xs text-gray-500">
                            We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic.
                            By clicking &quot;Accept&quot;, you consent to our use of cookies.
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
                    <button
                        onClick={handleDecline}
                        className="flex-1 sm:flex-none px-5 py-2 text-sm text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        Decline
                    </button>
                    <button
                        onClick={handleAccept}
                        className="flex-1 sm:flex-none px-5 py-2 text-sm text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                    >
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
}
