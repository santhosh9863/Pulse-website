import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ShowcaseSection from '@/components/ShowcaseSection';
import WhyPulseSection from '@/components/WhyPulseSection';
import RealAppExperienceSection from '@/components/RealAppExperienceSection';
import AppCarousel from '@/components/AppCarousel';
import FeedbackSection from '@/components/FeedbackSection';
import SafetyTrustSection from '@/components/SafetyTrustSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <ShowcaseSection />
        <WhyPulseSection />
        <RealAppExperienceSection />
        <AppCarousel />
        <FeedbackSection />
        <SafetyTrustSection />
      </main>
      <Footer />
    </div>
  );
}
