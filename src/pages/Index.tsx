import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StatsSection } from "@/components/StatsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { AccountsSection } from "@/components/AccountsSection";
import { PlatformsSection } from "@/components/PlatformsSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <HowItWorksSection />
      <AccountsSection />
      <PlatformsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
