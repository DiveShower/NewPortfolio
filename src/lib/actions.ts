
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
  
  // En una aplicación real, usarías un servicio de correo electrónico (como SendGrid, Resend, etc.)
  // para enviar el correo. Aquí, simulamos el proceso registrando en la consola.
  const recipientEmail = "facu_padilla@hotmail.com";

  console.log("Nuevo envío de formulario de contacto:");
  console.log("Destinatario:", recipientEmail);
  console.log("Nombre:", validatedFields.data.name);
  console.log("Email del remitente:", validatedFields.data.email);
  console.log("Mensaje:", validatedFields.data.message);
  console.log("--- Fin del envío ---");


  return {
    success: true,
    message: "¡Tu mensaje ha sido enviado exitosamente!",
  };
}
