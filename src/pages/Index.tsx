import HeroSection from "@/components/HeroSection";
import OriginStory from "@/components/OriginStory";
import LoveLetter from "@/components/LoveLetter";
import BigQuestion from "@/components/BigQuestion";
import PetalRain from "@/components/PetalRain";
import MediaGallery from "@/components/MediaGallery";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <PetalRain />
      <HeroSection />
      <OriginStory />
      <LoveLetter />
      <MediaGallery />
      <BigQuestion />
    </div>
  );
};

export default Index;
