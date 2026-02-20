import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import TheDropSection from "@/components/TheDropSection";
import AboutSection from "@/components/AboutSection";
import TestimonialSection from "@/components/TestimonialSection";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import NewsletterForm from "@/components/NewsletterForm";
import { HomepageProductWall } from "@/components/sections/HomepageProductWall";


export default function Home() {
  return (
    <main className="min-h-screen font-sans text-gray-900 bg-white">
      <AnnouncementBar />
      <Navbar />
      <Hero />

      <CategorySection />

      {/* The Drop Section replacing Trending Now */}
      <TheDropSection />

      {/* Gutterless Product Wall — edge-to-edge editorial layout */}
      <HomepageProductWall />

      <AboutSection />

      {/* Scroll-Driven Cinematic New Arrivals Story */}

      <TestimonialSection />

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-white mb-4">
            Stay in the Loop
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Subscribe to our newsletter for exclusive offers, new arrivals, and style inspiration delivered to your inbox.
          </p>
          <NewsletterForm />
          <p className="text-gray-600 text-xs mt-4">No spam, ever. Unsubscribe at any time.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

