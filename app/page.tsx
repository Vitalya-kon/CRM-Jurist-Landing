import Hero from "@/components/home/Hero"
import Features from "@/components/home/Features"
import Pricing from "@/components/home/Pricing"
import CTA from "@/components/home/CTA"
import Footer from "@/components/home/Footer"
import Screenshots from '@/components/home/Screenshots'
import Ratings from '@/components/home/Rating'

export default function LandingPage() {
    return (
        <div>
            <Hero />
            <Features />
            <Pricing />
            <Screenshots/>
            <Ratings />
            <CTA />
            <Footer />
        </div>
    );
}





