'use client'
import dynamic from 'next/dynamic'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/context/AuthContext'
import { WishlistProvider } from '@/context/WishlistContext'
import { CursorProvider } from '@/components/ui/CursorProvider'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { MobileTopBar } from '@/components/layout/MobileTopBar'

const SmoothScroll = dynamic(
    () => import('@/providers/SmoothScroll'),
    { ssr: false }
)

const StyleAssistant = dynamic(
    () => import('@/components/features/StyleAssistant'),
    { ssr: false, loading: () => null }
)

const InstallPrompt = dynamic(
    () => import('@/components/ui/InstallPrompt'),
    { ssr: false, loading: () => null }
)

const ScrollProgressBar = dynamic(() => import('@/components/ScrollProgressBar'), { ssr: false })
const BackToTop = dynamic(() => import('@/components/BackToTop'), { ssr: false })
const WhatsAppButton = dynamic(() => import('@/components/WhatsAppButton'), { ssr: false })
const CookieConsent = dynamic(() => import('@/components/CookieConsent'), { ssr: false })

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <WishlistProvider>
                <CursorProvider>
                    <SmoothScroll>
                        <ScrollProgressBar />
                        {/* AnnouncementBar would go here if needed */}

                        {/* Mobile Specific Elements */}
                        <MobileTopBar />

                        {/* Main Content Area */}
                        {children}

                        <MobileBottomNav />

                        <StyleAssistant />
                        <InstallPrompt />

                        <BackToTop />
                        <WhatsAppButton />
                        <CookieConsent />

                        <Toaster
                            position="bottom-center"
                            toastOptions={{
                                duration: 2800,
                                style: {
                                    background: '#0a0a0a',
                                    color: '#ffffff',
                                    borderRadius: '0',
                                    fontSize: '11px',
                                    letterSpacing: '0.06em',
                                    fontFamily: 'var(--font-inter)',
                                    border: 'none',
                                    padding: '13px 18px',
                                },
                            }}
                            visibleToasts={1}
                        />
                    </SmoothScroll>
                </CursorProvider>
            </WishlistProvider>
        </AuthProvider>
    )
}
