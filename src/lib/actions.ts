"use server";

import * as z from "zod";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase-config";
import { PortfolioContent, defaultContent } from "./content-store";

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


const CONTENT_DOCUMENT_ID = "main-content";
const CONTENT_COLLECTION_ID = "portfolio";

export const getPortfolioContent = async (): Promise<PortfolioContent> => {
    try {
        const contentDocRef = doc(db, CONTENT_COLLECTION_ID, CONTENT_DOCUMENT_ID);
        const contentSnap = await getDoc(contentDocRef);

        if (contentSnap.exists()) {
            const dbContent = contentSnap.data() as Partial<PortfolioContent>;
            return {
                ...defaultContent,
                ...dbContent,
                hero: { ...defaultContent.hero, ...dbContent.hero },
                about: { ...defaultContent.about, ...dbContent.about },
                skills: { ...defaultContent.skills, ...dbContent.skills },
                projects: { ...defaultContent.projects, ...dbContent.projects },
                testimonials: { ...defaultContent.testimonials, ...dbContent.testimonials },
                contact: { ...defaultContent.contact, ...dbContent.contact },
            };
        } else {
            await setDoc(contentDocRef, defaultContent);
            return defaultContent;
        }
    } catch (error) {
        console.error("Error fetching content from Firestore:", error);
        return defaultContent;
    }
};

export const setContent = async (content: Partial<PortfolioContent>): Promise<void> => {
    try {
        const contentDocRef = doc(db, CONTENT_COLLECTION_ID, CONTENT_DOCUMENT_ID);
        await setDoc(contentDocRef, content, { merge: true });
    } catch (error) {
        console.error("Failed to set content in Firestore", error);
        throw error;
    }
};
