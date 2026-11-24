import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SoftwareSection from "@/components/SoftwareSection";
import HardwareSection from "@/components/HardwareSection";
import StoreSection from "@/components/StoreSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />
      <Hero />
      <SoftwareSection />
      <HardwareSection />
      <StoreSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
