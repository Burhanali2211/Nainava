import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InteractiveEstimator from "@/components/InteractiveEstimator";
import ServicesSection from "@/components/ServicesSection";
import StoreSection from "@/components/StoreSection";
import UseCasesSection from "@/components/UseCasesSection";
import ProcessSection from "@/components/ProcessSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-brand-dark selection:bg-brand-accent selection:text-black">
      <Navbar />
      <Hero />
      <InteractiveEstimator />
      <ServicesSection />
      <StoreSection />
      <UseCasesSection />
      <ProcessSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
