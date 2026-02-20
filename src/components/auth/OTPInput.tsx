'use client';
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

type Props = {
    length?: number;
    onChange: (otp: string) => void;
    onComplete?: (otp: string) => void;
};

export const OTPInput = ({ length = 6, onChange, onComplete }: Props) => {
    const [otp, setOtp] = useState<string[]>(new Array(length).fill(''));
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const { value } = e.target;
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        // Allow only one char
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);
        onChange(newOtp.join(''));

        // Move to next input if value is entered
        if (value && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }

        // Trigger onComplete if full
        if (newOtp.every(val => val !== '') && onComplete) {
            onComplete(newOtp.join(''));
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="flex gap-2">
            {otp.map((value, index) => (
                <motion.input
                    key={index}
                    ref={(el) => { if (el) inputRefs.current[index] = el }} // Correct ref assignment
                    type="text" // Use text to control maxLength better, validated to number above
                    value={value}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-12 h-14 border border-[#0a0a0a]/20 text-center text-xl font-serif focus:border-[#0a0a0a] focus:ring-1 focus:ring-[#0a0a0a] outline-none transition-all rounded-sm bg-white"
                    maxLength={1}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                />
            ))}
        </div>
    );
};
