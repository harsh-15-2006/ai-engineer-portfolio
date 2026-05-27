"use client";

import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { StatsBar } from "@/components/stats-bar";
import { AboutSection } from "@/components/about-section";
import { ExploringSection } from "@/components/exploring-section";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { AchievementsSection } from "@/components/achievements-section";
import { TimelineSection } from "@/components/timeline-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { LoadingScreen } from "@/components/loading-screen";
import { CustomCursor } from "@/components/custom-cursor";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <main className="relative">
        <Navbar />
        <HeroSection />
        <StatsBar />
        <AboutSection />
        <ExploringSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <TimelineSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
