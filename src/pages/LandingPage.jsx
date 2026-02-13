import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/sections/HeroSection";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import HowItWorks from "../components/sections/HowItWorks";
import CTABanner from "../components/sections/CTABanner";

export default function LandingPage() {
    return (
        <>
            <Header />
            <main>
                <HeroSection />
                <WhyChooseUs />
                <HowItWorks />
                <CTABanner />
            </main>
            <Footer />
        </>
    );
}
