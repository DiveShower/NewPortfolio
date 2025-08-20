"use server";

import * as z from "zod";

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function submitContactForm(values: z.infer<typeof contactFormSchema>) {
  const validatedFields = contactFormSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Datos proporcionados no válidos.",
    };
  }
  
  // En una aplicación real, enviarías un correo electrónico, guardarías en una base de datos, etc.
  // Para este ejemplo, solo registraremos los datos en la consola del servidor.
  console.log("Nuevo envío de formulario de contacto:");
  console.log("Nombre:", validatedFields.data.name);
  console.log("Email:", validatedFields.data.email);
  console.log("Mensaje:", validatedFields.data.message);

  return {
    success: true,
    message: "¡Tu mensaje ha sido enviado exitosamente!",
  };
}
