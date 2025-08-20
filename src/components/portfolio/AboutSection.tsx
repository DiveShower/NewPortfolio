"use client";

import { PortfolioContent } from "@/lib/content-store";
import Image from "next/image";
import { AnimatedElement } from "../AnimatedElement";
import { Card } from "../ui/card";

type AboutSectionProps = {
  content: PortfolioContent["about"];
};

export default function AboutSection({ content }: AboutSectionProps) {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <AnimatedElement as="h2" className="text-3xl font-bold tracking-tight text-center sm:text-5xl font-headline mb-4">
          {content.title}
        </AnimatedElement>
        <AnimatedElement as="div" delay={200} className="max-w-3xl mx-auto text-center text-muted-foreground mb-16">
          <p>Un breve resumen de mi trayectoria profesional y mis pasiones.</p>
        </AnimatedElement>

        <Card className="overflow-hidden">
            <div className="grid md:grid-cols-5 gap-8 items-center">
                <AnimatedElement as="div" className="md:col-span-2">
                    <Image
                        src={content.image}
                        alt="Retrato del propietario del sitio"
                        width={400}
                        height={500}
                        className="object-cover w-full h-[400px] md:h-[500px]"
                        data-ai-hint="professional portrait"
                    />
                </AnimatedElement>
                <div className="md:col-span-3 p-8 md:p-12">
                    <AnimatedElement as="p" className="text-lg mb-6 text-foreground/90">
                        {content.paragraph1}
                    </AnimatedElement>
                    <AnimatedElement as="p" delay={200} className="text-muted-foreground">
                        {content.paragraph2}
                    </AnimatedElement>
                </div>
            </div>
        </Card>
      </div>
    </section>
  );
}
