"use client";

import { PortfolioContent } from "@/lib/content-store";
import { Button } from "../ui/button";
import { ArrowDown } from "lucide-react";
import { AnimatedElement } from "../AnimatedElement";

type HeroSectionProps = {
  content: PortfolioContent["hero"];
};

export default function HeroSection({ content }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-[calc(100vh-4rem)] bg-primary text-primary-foreground"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="container mx-auto px-4 text-center">
        <AnimatedElement>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl font-headline">
            {content.title}
          </h1>
        </AnimatedElement>
        <AnimatedElement delay={200}>
          <p className="mt-6 text-lg leading-8 text-primary-foreground/80 max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </AnimatedElement>
        <AnimatedElement delay={400} className="mt-10">
          <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <a href="#contact">
              Get In Touch
              <ArrowDown className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </AnimatedElement>
      </div>
      <style jsx>{`
        .bg-grid-pattern {
          background-image: linear-gradient(
              to right,
              rgba(255, 255, 255, 0.1) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(255, 255, 255, 0.1) 1px,
              transparent 1px
            );
          background-size: 4rem 4rem;
        }
      `}</style>
    </section>
  );
}
