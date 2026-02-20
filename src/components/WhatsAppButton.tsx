'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
    const phoneNumber = '919999999999'; // Replace with actual number
    const message = encodeURIComponent('Hi, I need help with my order.');

    return (
        <a
            href={`https://wa.me/${phoneNumber}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:bg-[#20bd5a] transition-all duration-300 hover:scale-105 group"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={20} className="fill-current" />
            <span className="text-sm font-medium hidden sm:inline max-w-0 group-hover:max-w-[200px] overflow-hidden transition-all duration-300 whitespace-nowrap">Chat with us</span>
        </a>
    );
}
