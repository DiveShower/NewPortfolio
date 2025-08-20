"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PortfolioContent, Project } from "@/lib/content-store";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowUpRight } from "lucide-react";
import { AnimatedElement } from "../AnimatedElement";

type ProjectsSectionProps = {
  content: PortfolioContent["projects"];
};

const ProjectCard = ({ project, delay }: { project: Project, delay: number }) => (
  <AnimatedElement as="div" delay={delay}>
    <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Image
          src={project.image}
          alt={project.title}
          width={600}
          height={400}
          className="w-full h-48 object-cover"
          data-ai-hint="abstract technology"
        />
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-xl mb-2">{project.title}</CardTitle>
        <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
        </div>
        <CardDescription>{project.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild variant="outline">
          <Link href={project.link} target="_blank" rel="noopener noreferrer">
            Ver Proyecto
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  </AnimatedElement>
);

export default function ProjectsSection({ content }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <AnimatedElement as="h2" className="text-3xl font-bold tracking-tight text-center sm:text-5xl font-headline mb-4">
          {content.title}
        </AnimatedElement>
        <AnimatedElement as="p" delay={200} className="max-w-2xl mx-auto text-center text-muted-foreground mb-16">
          Una selección de mis trabajos recientes.
        </AnimatedElement>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.items.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}
