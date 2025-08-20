"use client";

import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { PortfolioContent } from "@/lib/content-store";
import { AnimatedElement } from "../AnimatedElement";
import { Quote } from "lucide-react";

type TestimonialsSectionProps = {
  content: PortfolioContent["testimonials"];
};


export default function TestimonialsSection({ content }: TestimonialsSectionProps) {
    if (!content || !content.items || content.items.length === 0) {
        return null;
    }

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedElement as="h2" className="text-3xl font-bold tracking-tight text-center sm:text-5xl font-headline mb-4">
          {content.title}
        </AnimatedElement>
        <AnimatedElement as="p" delay={200} className="max-w-2xl mx-auto text-center text-muted-foreground mb-16">
          Lo que dicen mis clientes y colaboradores.
        </AnimatedElement>

        <AnimatedElement as="div" delay={400}>
            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="w-full max-w-4xl mx-auto"
            >
                <CarouselContent>
                    {content.items.map((testimonial) => (
                    <CarouselItem key={testimonial.id} className="md:basis-1/2">
                        <div className="p-1">
                            <Card className="h-full">
                                <CardContent className="flex flex-col items-start justify-between p-6 gap-6 h-full">
                                    <Quote className="w-8 h-8 text-accent" />
                                    <p className="text-muted-foreground flex-grow">"{testimonial.quote}"</p>
                                    <div className="flex flex-col">
                                        <p className="font-semibold">{testimonial.name}</p>
                                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </AnimatedElement>
      </div>
    </section>
  );
}
