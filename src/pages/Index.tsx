import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <footer className="border-t border-border py-8 px-6 md:px-12 lg:px-24">
        <div className="container text-center text-muted-foreground text-xs">
          © {new Date().getFullYear()} Webster Onsando. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Index;
