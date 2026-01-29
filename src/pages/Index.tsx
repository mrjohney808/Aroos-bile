import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { PlanningDashboard } from "@/components/home/PlanningDashboard";
import { TraditionsSection } from "@/components/home/TraditionsSection";
import { CultureCards } from "@/components/home/CultureCards";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PlanningDashboard />
        <TraditionsSection />
        <CultureCards />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
