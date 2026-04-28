import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HeroText from "@/components/HeroText";
import AboutSection from "@/components/AboutSection";
import VideoLibrarySection from "@/components/VideoLibrarySection";
import ServicesSection from "@/components/ServicesSection";
import CoursesSection from "@/components/CoursesSection"; // 👈 جديد
import TemplatesSection from "@/components/TemplatesSection"; // 👈 جديد
import FooterCTA from "@/components/FooterCTA";

export default function Home() {
  return (
    <>
      <Navbar />

      <div style={{ position: "relative" }}>
        <HeroSection />
        <HeroText />
      </div>

      <AboutSection />
      <ServicesSection />
      <VideoLibrarySection />

      {/* 👇 السيكشنز الجديدة */}
      <CoursesSection />
      <TemplatesSection />

      <FooterCTA />
    </>
  );
}