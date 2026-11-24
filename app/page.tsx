import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MetricsRow from "@/components/MetricsRow";
import ThreePillars from "@/components/ThreePillars";
import DunaModules from "@/components/DunaModules";
import DunaTestimonial from "@/components/DunaTestimonial";
import StoreSection from "@/components/StoreSection";
import DunaCta from "@/components/DunaCta";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#1C1917] selection:bg-[#1C1917] selection:text-white font-sans">
      <Navbar />
      <Hero />
      <MetricsRow />
      <ThreePillars />
      <DunaModules />
      <DunaTestimonial />
      <StoreSection />
      <DunaCta />
      <ContactSection />
      <Footer />
    </main>
  );
}
