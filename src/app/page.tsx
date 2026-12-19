import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SplitSection from "@/components/SplitSection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white text-[#1B1433] antialiased">
      <HeroSection />
      <FeaturesSection />
      <SplitSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </main>
  );
}