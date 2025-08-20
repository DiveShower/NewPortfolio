"use client";

import { usePortfolio } from "@/contexts/PortfolioContext";
import { Skeleton } from "@/components/ui/skeleton";
import Header from "./Header";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import TestimonialsSection from "./TestimonialsSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

export default function PortfolioPage() {
  const { content, isLoading } = usePortfolio();

  if (isLoading) {
    return (
      <div className="space-y-12 p-4 md:p-8">
        <header className="container mx-auto">
           <Skeleton className="h-16 w-full" />
        </header>
        <main className="space-y-12">
            <Skeleton className="h-[80vh] w-full rounded-lg" />
            <div className="container mx-auto space-y-4">
                <Skeleton className="h-12 w-1/2 mx-auto" />
                <Skeleton className="h-64 w-full rounded-lg" />
            </div>
            <div className="container mx-auto space-y-4">
                <Skeleton className="h-12 w-1/2 mx-auto" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Skeleton className="h-32 w-full rounded-lg" />
                    <Skeleton className="h-32 w-full rounded-lg" />
                    <Skeleton className="h-32 w-full rounded-lg" />
                    <Skeleton className="h-32 w-full rounded-lg" />
                </div>
            </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <HeroSection content={content.hero} />
        <AboutSection content={content.about} />
        <SkillsSection content={content.skills} />
        <ProjectsSection content={content.projects} />
        <TestimonialsSection content={content.testimonials} />
        <ContactSection content={content.contact} />
      </main>
      <Footer />
    </div>
  );
}
