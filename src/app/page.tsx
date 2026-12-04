import React from "react";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { MarqueeSection } from "@/components/MarqueeSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EducationAndCertSection } from "@/components/EducationAndCertSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <MarqueeSection />
        <ExperienceSection />
        <ExpertiseSection />
        <ProjectsSection />
        <EducationAndCertSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
