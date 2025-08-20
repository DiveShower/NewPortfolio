"use client";

import { PortfolioContent, SkillCategory } from "@/lib/content-store";
import {
  CodeXml,
  DatabaseZap,
  PenTool,
  Server,
  AreaChart,
  LayoutDashboard,
  Network,
  Database,
  FileCode,
  Shapes,
  FunctionSquare,
  MousePointerClick,
  Box,
  Palette,
  Table,
  BarChartBig,
  Users,
  LucideProps,
  Component,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { AnimatedElement } from "../AnimatedElement";

type SkillsSectionProps = {
  content: PortfolioContent["skills"];
};

const iconMap: Record<string, Component<LucideProps>> = {
  AreaChart,
  DatabaseZap,
  LayoutDashboard,
  Network,
  Server,
  Python: CodeXml,
  CSharp: CodeXml,
  SQL: Database,
  JavaScript: CodeXml,
  HTML: CodeXml,
  CSS: CodeXml,
  Shapes,
  FunctionSquare,
  MousePointerClick,
  Box,
  Palette,
  Table,
  BarChartBig,
  Users,
  CodeXml,
};

const SkillCard = ({ name, icon, delay }: { name: string, icon: string, delay: number }) => {
  const Icon = iconMap[icon] || CodeXml;
  return (
    <AnimatedElement delay={delay}>
        <div className="text-center p-4 transition-all duration-300 hover:shadow-lg rounded-lg hover:bg-card/50 hover:-translate-y-1 flex flex-col items-center gap-2">
            <div className="p-3 bg-accent/10 rounded-full">
                <Icon className="h-6 w-6 text-accent" />
            </div>
            <span className="font-medium text-foreground text-sm">{name}</span>
        </div>
    </AnimatedElement>
  );
};

const SkillCategoryCard = ({ category, delay }: { category: SkillCategory, delay: number }) => (
    <AnimatedElement as="div" delay={delay}>
        <Card>
            <CardHeader>
                <CardTitle className="text-xl font-headline text-center">{category.title}</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
                {category.items.map((skill, index) => (
                    <SkillCard key={skill.id} name={skill.name} icon={skill.icon} delay={index * 50} />
                ))}
            </CardContent>
        </Card>
    </AnimatedElement>
);


export default function SkillsSection({ content }: SkillsSectionProps) {
  if (!content || !content.categories) {
    return null;
  }
  
  return (
    <section id="skills" className="py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <AnimatedElement as="h2" className="text-3xl font-bold tracking-tight text-center sm:text-5xl font-headline mb-4">
          {content.title}
        </AnimatedElement>
        <AnimatedElement as="p" delay={200} className="max-w-2xl mx-auto text-center text-muted-foreground mb-16">
          Mi caja de herramientas técnicas y áreas de especialización.
        </AnimatedElement>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.categories.map((category, index) => (
            <SkillCategoryCard key={category.id} category={category} delay={index * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}
