"use client"

import HeroSection from "@/components/HeroSection";
import ProjectShowcase from "@/components/projects/project-showcase";
import SkillsShowcase from "@/components/skills/skills-showcase";
import { SKILLS_DATA } from "@/data/skills";
import EducationShowcaseList from "@/components/education/education-showcase-list";
import { EDUCATION } from "@/data/education";
import ExperienceShowcase from "@/components/experience/experience-showcase";
import ContactSection from "@/components/contact-form/contact-button";


export default function Home() {
  return (
    <div>
      <HeroSection />
      <ExperienceShowcase />
      <ProjectShowcase />
      <SkillsShowcase skills={SKILLS_DATA} />
      <EducationShowcaseList title="Education" details={EDUCATION} sectionId="education" />
      <ContactSection />
    </div>
  );
}
