"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SkillLanes } from "@/components/SkillLanes";

export default function Experience() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        
        <section className="pt-32 pb-12">
          <div className="container mx-auto px-6 max-w-7xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-primary mb-6 max-w-4xl">
              Experience & Education
            </h1>
            <p className="text-xl text-secondary max-w-2xl mb-16">
              A track record of continuous learning, professional growth, and impactful technology roles.
            </p>
            
            <ExperienceTimeline />
          </div>
        </section>

        <SkillLanes />

      </main>
      <Footer />
    </>
  );
}
