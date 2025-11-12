import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import Visualization3D from "@/components/Visualization3D";
import InfoSection from "@/components/InfoSection";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <Visualization3D />
      <InfoSection />
      <NewsSection />
      <Footer />
    </div>
  );
};

export default Index;
