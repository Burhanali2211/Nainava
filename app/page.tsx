import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InteractiveEstimator from "@/components/InteractiveEstimator";
import ServicesSection from "@/components/ServicesSection";
import StoreSection from "@/components/StoreSection";
import UseCasesSection from "@/components/UseCasesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#0B0C0E] text-[#F4F4F0] selection:bg-[#FF5C00] selection:text-black">
      <Navbar />
      <Hero />
      <InteractiveEstimator />
      <ServicesSection />
      <StoreSection />
      <UseCasesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
