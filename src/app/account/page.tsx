'use client';
import { useAuth } from '@/context/AuthContext';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { useState } from 'react';
import { Check, X } from 'lucide-react';

const schema = z.object({
    name: z.string().min(2, 'Required'),
    email: z.string().email(),
    phone: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function AccountPage() {
    const { user, updateUser } = useAuth();
    const [editing, setEditing] = useState(false);

    // Ensure default values are populated from user context
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: user?.name,
            email: user?.email,
            phone: user?.phone || '',
        }
    });

    const onSubmit = (data: FormData) => {
        updateUser(data);
        setEditing(false);
        toast.success("Profile updated");
    };

    return (
        <div className="space-y-12">
            <div className="flex justify-between items-center mb-8">
                <h1 className="font-serif text-3xl">Profile Details</h1>
                {!editing ? (
                    <button onClick={() => setEditing(true)} className="text-sm underline underline-offset-4 text-[#0a0a0a]/60 hover:text-[#0a0a0a]">
                        Edit Profile
                    </button>
                ) : (
                    <button onClick={() => setEditing(false)} className="text-sm text-red-500 hover:text-red-700 font-medium">
                        Cancel
                    </button>
                )}
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl space-y-6">
                <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/40">Full Name</label>
                        {editing ? (
                            <>
                                <input {...register('name')} className="w-full border-b border-[#0a0a0a]/20 py-2 bg-transparent focus:border-[#0a0a0a] outline-none" />
                                {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                            </>
                        ) : (
                            <p className="text-sm font-medium h-9 flex items-center">{user?.name}</p>
                        )}
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/40">Email</label>
                        {editing ? (
                            <>
                                <input {...register('email')} className="w-full border-b border-[#0a0a0a]/20 py-2 bg-transparent focus:border-[#0a0a0a] outline-none" />
                                {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                            </>
                        ) : (
                            <p className="text-sm font-medium h-9 flex items-center">{user?.email}</p>
                        )}
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-[#0a0a0a]/40">Phone Number</label>
                    {editing ? (
                        <input {...register('phone')} className="w-full border-b border-[#0a0a0a]/20 py-2 bg-transparent focus:border-[#0a0a0a] outline-none" placeholder="+1 (555) 000-0000" />
                    ) : (
                        <p className="text-sm font-medium h-9 flex items-center">{user?.phone || 'Not provided'}</p>
                    )}
                </div>

                {editing && (
                    <button type="submit" className="bg-[#0a0a0a] text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-[#0a0a0a]/90 transition-colors rounded-sm shadow-lg">
                        Save Changes
                    </button>
                )}
            </form>

            <hr className="border-[#0a0a0a]/5" />

            {/* Newsletter Prefs */}
            <div>
                <h3 className="font-serif text-xl mb-6">Email Preferences</h3>
                <div className="space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 border-gray-300 rounded text-[#0a0a0a] focus:ring-[#0a0a0a] transition-all" defaultChecked />
                        <span className="text-sm text-[#0a0a0a]/80 group-hover:text-[#0a0a0a]">New Arrivals & Drops</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 border-gray-300 rounded text-[#0a0a0a] focus:ring-[#0a0a0a] transition-all" defaultChecked />
                        <span className="text-sm text-[#0a0a0a]/80 group-hover:text-[#0a0a0a]">Exclusive Offers</span>
                    </label>
                </div>
            </div>
        </div>
    )
}
