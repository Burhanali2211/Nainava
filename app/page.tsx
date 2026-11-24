import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import IntegrationsTicker from "@/components/IntegrationsTicker";
import BentoSection from "@/components/BentoSection";
import StoreSection from "@/components/StoreSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B0909] selection:bg-[#7522E8] selection:text-white">
      <Navbar />
      <Hero />
      <IntegrationsTicker />
      <BentoSection />
      <StoreSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
