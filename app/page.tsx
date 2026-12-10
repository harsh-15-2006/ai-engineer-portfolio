import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { JourneySection } from "@/components/journey-section";
import {
  AboutSection,
  AchievementsSection,
  EducationSection,
  ExperienceSection,
  ResumeSection,
  SkillsSection,
} from "@/components/profile-sections";

export default function Home() {
  return (
    <main id="main" className="relative">
      <HeroSection />
      <ProjectsSection />
      <JourneySection />
      <AboutSection />
      <ExperienceSection />
      <AchievementsSection />
      <SkillsSection />
      <EducationSection />
      <ResumeSection />
      <ContactSection />
    </main>
  );
}
