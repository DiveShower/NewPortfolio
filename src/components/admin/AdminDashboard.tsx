"use client";

import { usePortfolio } from "@/contexts/PortfolioContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { Trash2 } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const skillSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "El nombre es obligatorio"),
  icon: z.string().min(1, "El ícono es obligatorio"),
});

const skillCategorySchema = z.object({
  id: z.string(),
  title: z.string().min(1, "El título es obligatorio"),
  items: z.array(skillSchema),
});

const projectSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "El título es obligatorio"),
  description: z.string().min(1, "La descripción es obligatoria"),
  image: z.string().url("Debe ser una URL válida"),
  tags: z.array(z.string()),
  link: z.string().url("Debe ser una URL válida"),
});

const contentSchema = z.object({
  hero: z.object({
    title: z.string().min(1, "El título es obligatorio"),
    subtitle: z.string().min(1, "El subtítulo es obligatorio"),
  }),
  about: z.object({
    title: z.string().min(1, "El título es obligatorio"),
    paragraph1: z.string().min(1, "El párrafo es obligatorio"),
    paragraph2: z.string().min(1, "El párrafo es obligatorio"),
    image: z.string().url("Debe ser una URL válida"),
  }),
  skills: z.object({
      title: z.string().min(1, "El título es obligatorio"),
      categories: z.array(skillCategorySchema),
  }),
  projects: z.object({
    title: z.string().min(1, "El título es obligatorio"),
    items: z.array(projectSchema),
  }),
  contact: z.object({
      title: z.string().min(1, "El título es obligatorio"),
      subtitle: z.string().min(1, "El subtítulo es obligatorio"),
  }),
  testimonials: z.object({
      title: z.string().min(1, "El título es obligatorio"),
      items: z.array(z.object({
          id: z.string(),
          quote: z.string().min(1, "La cita es obligatoria"),
          name: z.string().min(1, "El nombre es obligatorio"),
          title: z.string().min(1, "El título es obligatorio"),
      }))
  })
});

// Helper para convertir el array de tags a un string y viceversa
const transformTags = {
  toInput: (tags: string[]) => (tags || []).join(", "),
  fromInput: (tagsString: string) => tagsString.split(',').map(tag => tag.trim()).filter(Boolean),
};


export default function AdminDashboard() {
  const { content, updateContent } = usePortfolio();
  const { logout } = useAuth();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof contentSchema>>({
    resolver: zodResolver(contentSchema),
    defaultValues: content,
  });

  useEffect(() => {
    // Reset the form with the new content from context whenever it changes
    if (content) {
      form.reset(content);
    }
  }, [content, form]);

  const { fields: projectFields, append: appendProject, remove: removeProject } = useFieldArray({
    control: form.control,
    name: "projects.items",
  });

  const { fields: skillCategoryFields, append: appendSkillCategory, remove: removeSkillCategory } = useFieldArray({
      control: form.control,
      name: "skills.categories"
  });

  const onSubmit = async (data: z.infer<typeof contentSchema>) => {
    try {
        await updateContent(data);
        toast({
            title: "¡Éxito!",
            description: "Contenido actualizado correctamente.",
        });
    } catch (error) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "No se pudo guardar el contenido. Inténtalo de nuevo.",
        });
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto my-8">
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle>Panel de Administración</CardTitle>
        <Button onClick={logout} variant="outline">
          Cerrar Sesión
        </Button>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <Tabs defaultValue="hero">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="hero">Héroe</TabsTrigger>
                <TabsTrigger value="about">Sobre Mí</TabsTrigger>
                <TabsTrigger value="skills">Habilidades</TabsTrigger>
                <TabsTrigger value="projects">Proyectos</TabsTrigger>
              </TabsList>
              <TabsContent value="hero" className="space-y-4 pt-4">
                <FormField
                  control={form.control}
                  name="hero.title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Título</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="hero.subtitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subtítulo</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>
              <TabsContent value="about" className="space-y-4 pt-4">
                <FormField
                  control={form.control}
                  name="about.title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Título</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="about.paragraph1"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Párrafo 1</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={4} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="about.paragraph2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Párrafo 2</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={4} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="about.image"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>URL de la Imagen</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>
              <TabsContent value="skills" className="space-y-4 pt-4">
                 <FormField
                  control={form.control}
                  name="skills.title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Título de la Sección</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="space-y-6">
                  {skillCategoryFields.map((categoryField, categoryIndex) => (
                      <Card key={categoryField.id} className="p-4">
                          <div className="flex justify-between items-center mb-4">
                            <h4 className="font-semibold">Categoría {categoryIndex + 1}</h4>
                            <Button
                              type="button"
                              variant="destructive"
                              size="icon"
                              onClick={() => removeSkillCategory(categoryIndex)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                           <FormField
                              control={form.control}
                              name={`skills.categories.${categoryIndex}.title`}
                              render={({ field }) => (
                                  <FormItem>
                                      <FormLabel>Título de Categoría</FormLabel>
                                      <FormControl><Input {...field} /></FormControl>
                                      <FormMessage />
                                  </FormItem>
                              )}
                          />
                      </Card>
                  ))}
                   <Button
                    type="button"
                    variant="outline"
                    onClick={() => appendSkillCategory({ id: `cat_${Date.now()}`, title: '', items: [] })}
                    >
                        Añadir Categoría de Habilidad
                    </Button>
                </div>

              </TabsContent>
              <TabsContent value="projects" className="space-y-4 pt-4">
                <FormField
                  control={form.control}
                  name="projects.title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Título de la Sección</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="space-y-6">
                  {projectFields.map((field, index) => (
                    <Card key={field.id} className="p-4">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="font-semibold">Proyecto {index + 1}</h4>
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          onClick={() => removeProject(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="space-y-4">
                        <FormField
                          control={form.control}
                          name={`projects.items.${index}.title`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Título</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                         <FormField
                          control={form.control}
                          name={`projects.items.${index}.description`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Descripción</FormLabel>
                              <FormControl>
                                <Textarea {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                         <FormField
                          control={form.control}
                          name={`projects.items.${index}.image`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>URL de la Imagen</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                            control={form.control}
                            name={`projects.items.${index}.tags`}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Etiquetas (separadas por comas)</FormLabel>
                                <FormControl>
                                    <Input
                                    {...field}
                                    value={transformTags.toInput(field.value)}
                                    onChange={(e) => {
                                        field.onChange(transformTags.fromInput(e.target.value));
                                    }}
                                    />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                          control={form.control}
                          name={`projects.items.${index}.link`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Enlace del Proyecto</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </Card>
                  ))}
                </div>
                 <Button
                    type="button"
                    variant="outline"
                    onClick={() => appendProject({ id: `proj_${Date.now()}`, title: '', description: '', image: '', tags: [], link: '' })}
                >
                    Añadir Proyecto
                </Button>
              </TabsContent>
            </Tabs>
            <div className="mt-8 flex justify-end">
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Guardando..." : "Guardar Cambios"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

    