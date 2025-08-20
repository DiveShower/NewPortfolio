"use client";

import { PortfolioContent, Skill } from "@/lib/content-store";
import {
  CodeXml,
  DatabaseZap,
  BrainCircuit,
  PenTool,
  Server,
  Smartphone,
  LucideProps,
  Component,
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { AnimatedElement } from "../AnimatedElement";

type SkillsSectionProps = {
  content: PortfolioContent["skills"];
};

const iconMap: Record<string, Component<LucideProps>> = {
  CodeXml,
  DatabaseZap,
  BrainCircuit,
  PenTool,
  Server,
  Smartphone,
};

const SkillCard = ({ skill, delay }: { skill: Skill, delay: number }) => {
  const Icon = iconMap[skill.icon] || CodeXml;
  return (
    <AnimatedElement delay={delay}>
        <Card className="text-center p-6 transition-all duration-300 hover:shadow-lg hover:bg-card hover:-translate-y-1">
            <CardContent className="p-0 flex flex-col items-center justify-center gap-4">
                <div className="p-4 bg-accent/10 rounded-full">
                    <Icon className="h-8 w-8 text-accent" />
                </div>
                <span className="font-medium text-foreground">{skill.name}</span>
            </CardContent>
        </Card>
    </AnimatedElement>
  );
};

export default function SkillsSection({ content }: SkillsSectionProps) {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <AnimatedElement as="h2" className="text-3xl font-bold tracking-tight text-center sm:text-5xl font-headline mb-4">
          {content.title}
        </AnimatedElement>
        <AnimatedElement as="p" delay={200} className="max-w-2xl mx-auto text-center text-muted-foreground mb-16">
          Mi caja de herramientas técnicas y áreas de especialización.
        </AnimatedElement>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {content.items.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
