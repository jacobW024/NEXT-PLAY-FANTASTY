// import { ParticleBackground } from "@/components/ParticleBackground"; // Removed distracting animation
import { NavigationBar } from "@/components/NavigationBar";
import { HeroSection } from "@/components/HeroSection";
import { DashboardPreview } from "@/components/DashboardPreview";
import { PricingSection } from "@/components/PricingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CallToActionSection } from "@/components/CallToActionSection";
import { Footer } from "@/components/Footer";
import { AIChatSidebar } from "@/components/AIChatSidebar";
import { TrustBar } from "@/components/TrustBar";

export default function Landing() {
  return (
    <div className="bg-black font-inter overflow-x-hidden min-h-screen" style={{ color: '#FFFFFF' }}>
      {/* <ParticleBackground /> Removed distracting animation */}
      <NavigationBar />
      <HeroSection />
      <TrustBar />
      <DashboardPreview />
      <PricingSection />
      <TestimonialsSection />
      <CallToActionSection />
      <Footer />
      <AIChatSidebar />
    </div>
  );
}
