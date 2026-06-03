import { useEffect } from 'react';
import HeroSection from './components/HeroSection';
import TrustBar from './components/TrustBar';
import BenefitsSection from './components/BenefitsSection';
import FeaturesGrid from './components/FeaturesGrid';
import HowItWorks from './components/HowItWorks';
import DemoSection from './components/DemoSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import FinalCTA from './components/FinalCTA';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.section-reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="gradient-bg min-h-screen text-white overflow-x-hidden" dir="rtl">
      <Navbar />
      <HeroSection />
      <TrustBar />
      <BenefitsSection />
      <FeaturesGrid />
      <HowItWorks />
      <DemoSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}
