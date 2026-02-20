'use client';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { DropHero } from '@/components/new-arrivals/DropHero';
import { DropCountdown } from '@/components/new-arrivals/DropCountdown';
import { JustDropped } from '@/components/new-arrivals/JustDropped';
import { EditorialStory } from '@/components/new-arrivals/EditorialStory';
import { FeaturedDrop } from '@/components/new-arrivals/FeaturedDrop';
import { NewArrivalsGrid } from '@/components/new-arrivals/NewArrivalsGrid';
import { ComingSoon } from '@/components/new-arrivals/ComingSoon';
import { NotifyMe } from '@/components/new-arrivals/NotifyMe';
import { useEffect } from 'react';

// Data
import {
    NEW_ARRIVALS_PRODUCTS,
    FEATURED_DROP_PRODUCT,
    NEXT_DROP_PRODUCT,
    UPCOMING_PRODUCTS
} from '@/data/new-arrivals';

export default function NewArrivalsPage() {

    useEffect(() => {
        // Ensure scroll starts at top
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen bg-white font-sans text-gray-900">
            {/* 1. Announcement Bar */}
            <AnnouncementBar />

            {/* Navbar - Global */}
            <Navbar />

            {/* 2. Cinematic hero */}
            <DropHero />

            {/* 3. Countdown to next drop */}
            <DropCountdown nextDropProduct={NEXT_DROP_PRODUCT} />

            {/* 4. Just dropped this week */}
            <JustDropped products={NEW_ARRIVALS_PRODUCTS} />

            {/* 5. Editorial story */}
            <EditorialStory />

            {/* 6. Featured hero product */}
            <FeaturedDrop product={FEATURED_DROP_PRODUCT} />

            {/* 7. Full new arrivals grid with tabs */}
            <NewArrivalsGrid products={NEW_ARRIVALS_PRODUCTS} />

            {/* 8. Coming soon teasers */}
            <ComingSoon upcomingProducts={UPCOMING_PRODUCTS} />

            {/* 9. Drop list email capture */}
            <NotifyMe />

            <Footer />
        </main>
    );
}
