"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/lib/actions";
import { AnimatedElement } from "../AnimatedElement";
import { PortfolioContent } from "@/lib/content-store";
import { Send } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "El nombre debe tener al menos 2 caracteres.",
  }),
  email: z.string().email({
    message: "Por favor, introduce una dirección de correo electrónico válida.",
  }),
  message: z.string().min(10, {
    message: "El mensaje debe tener al menos 10 caracteres.",
  }),
});

type ContactSectionProps = {
    content: PortfolioContent['contact'];
}

export default function ContactSection({ content }: ContactSectionProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await submitContactForm(values);

    if (result.success) {
      toast({
        title: "¡Mensaje Enviado!",
        description: "Gracias por contactarme. Te responderé pronto.",
      });
      form.reset();
    } else {
      toast({
        variant: "destructive",
        title: "¡Uy! Algo salió mal.",
        description: result.message || "Hubo un problema con tu solicitud.",
      });
    }
  }

  return (
    <section id="contact" className="py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <AnimatedElement as="h2" className="text-3xl font-bold tracking-tight text-center sm:text-5xl font-headline mb-4">
          {content.title}
        </AnimatedElement>
        <AnimatedElement as="p" delay={200} className="max-w-2xl mx-auto text-center text-muted-foreground mb-12">
          {content.subtitle}
        </AnimatedElement>

        <AnimatedElement as="div" delay={400} className="max-w-2xl mx-auto">
          <Card>
            <CardContent className="p-8">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-8"
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tu Nombre</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tu Correo Electrónico</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="john.doe@example.com"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mensaje</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Dime cómo puedo ayudarte."
                            className="min-h-[150px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                    <Send className="ml-2 h-4 w-4"/>
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </AnimatedElement>
      </div>
    </section>
  );
}
