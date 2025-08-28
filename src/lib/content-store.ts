import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase-config";

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
};

export type Skill = {
  id:string;
  name: string;
  icon: string; // lucide-icon name
};

export type SkillCategory = {
  id: string;
  title: string;
  items: Skill[];
}

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  title: string;
}

export type PortfolioContent = {
  hero: {
    title: string;
    subtitle: string;
  };
  about: {
    title: string;
    paragraph1: string;
    paragraph2: string;
    image: string;
  };
  skills: {
    title: string;
    categories: SkillCategory[];
  };
  projects: {
    title: string;
    items: Project[];
  };
  testimonials: {
    title: string;
    items: Testimonial[];
  };
  contact: {
    title: string;
    subtitle: string;
  };
};

export const defaultContent: PortfolioContent = {
  hero: {
    title: "Desarrollador Creativo y Especialista en UI/UX",
    subtitle:
      "Diseño y construyo experiencias digitales hermosas, responsivas y centradas en el usuario. Creemos algo increíble juntos.",
  },
  about: {
    title: "Sobre Mí",
    paragraph1:
      "Soy un desarrollador apasionado con un buen ojo para el diseño y un amor por resolver problemas complejos. Con más de 5 años de experiencia en el campo, he tenido el privilegio de trabajar en una diversa gama de proyectos, desde startups innovadoras hasta soluciones empresariales establecidas.",
    paragraph2:
      "Mi enfoque combina la competencia técnica con una profunda comprensión de los principios de la experiencia del usuario, asegurando que cada producto no solo sea funcional y robusto, sino también intuitivo y agradable de usar. Cuando no estoy programando, me puedes encontrar explorando nuevas tecnologías o contribuyendo a proyectos de código abierto.",
    image: "https://i.imgur.com/omc8Nlf.png",
  },
  skills: {
    title: "Mis Habilidades",
    categories: [
        {
            id: 'cat1',
            title: 'Análisis de Datos',
            items: [
                { id: 'skill1', name: "Análisis de Datos", icon: "AreaChart" },
                { id: 'skill2', name: "Bases de Datos", icon: "DatabaseZap" },
                { id: 'skill3', name: "Dashboards", icon: "LayoutDashboard" },
                { id: 'skill4', name: "Modelado de datos", icon: "Network" },
                { id: 'skill5', name: "Big Data", icon: "Server" },
            ]
        },
        {
            id: 'cat2',
            title: 'Desarrollador',
            items: [
                { id: 'skill6', name: "Python", icon: "CodeXml" },
                { id: 'skill7', name: "C#", icon: "CodeXml" },
                { id: 'skill8', name: "SQL", icon: "Database" },
                { id: 'skill9', name: "JavaScript", icon: "CodeXml" },
                { id: 'skill10', name: "HTML", icon: "CodeXml" },
                { id: 'skill11', name: "CSS", icon: "CodeXml" },
            ]
        },
        {
            id: 'cat3',
            title: 'Diseñador',
            items: [
                { id: 'skill12', name: "Morfología", icon: "Shapes" },
                { id: 'skill13', name: "Diseño Funcional", icon: "FunctionSquare" },
                { id: 'skill14', name: "Usabilidad", icon: "MousePointerClick" },
                { id: 'skill15', name: "Modelado 3D", icon: "Box" },
                { id: 'skill16', name: "Photoshop", icon: "Palette" },
            ]
        },
        {
            id: 'cat4',
            title: 'Tecnologías',
            items: [
                { id: 'skill17', name: "Microsoft Excel", icon: "Table" },
                { id: 'skill18', name: "Microsoft Power BI", icon: "BarChartBig" },
                { id: 'skill19', name: "Google Looker Studio", icon: "BarChartBig" },
                { id: 'skill20', name: "Scrum", icon: "Users" },
                { id: 'skill21', name: "DBeaver", icon: "Database" },
            ]
        }
    ]
  },
  projects: {
    title: "Proyectos Destacados",
    items: [
      {
        id: "proj1",
        title: "Proyecto Alfa",
        description:
          "Una plataforma innovadora para el diseño colaborativo, construida con Next.js y WebSockets para interacción en tiempo real.",
        image: "https://placehold.co/600x400",
        tags: ["React", "Next.js", "TypeScript"],
        link: "https://example.com",
      },
      {
        id: "proj2",
        title: "Centro de E-commerce",
        description:
          "Una solución de comercio electrónico escalable con un CMS personalizado y pasarelas de pago integradas para una experiencia de compra fluida.",
        image: "https://placehold.co/600x400",
        tags: ["Vue.js", "Node.js", "Stripe"],
        link: "https://example.com",
      },
      {
        id: "proj3",
        title: "Dashboard de DataViz",
        description:
          "Una potente herramienta de visualización de datos que convierte conjuntos de datos complejos en gráficos y diagramas interactivos e informativos.",
        image: "https://placehold.co/600x400",
        tags: ["D3.js", "Python", "Flask"],
        link: "https://example.com",
      },
    ],
  },
  testimonials: {
    title: 'Testimonios',
    items: []
  },
  contact: {
    title: "Ponte en Contacto",
    subtitle: "¿Tenés un proyecto en mente? Me encantaría saber de vos. Escribime a continuación"
  }
};

const CONTENT_DOCUMENT_ID = "main-content";
const CONTENT_COLLECTION_ID = "portfolio";


export const getContent = async (): Promise<PortfolioContent> => {
    try {
        const contentDocRef = doc(db, CONTENT_COLLECTION_ID, CONTENT_DOCUMENT_ID);
        const contentSnap = await getDoc(contentDocRef);

        if (contentSnap.exists()) {
            // Merge with default content to ensure all fields are present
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
            // If no content exists in Firestore, set it to the default content.
            await setDoc(contentDocRef, defaultContent);
            return defaultContent;
        }
    } catch (error) {
        console.error("Error fetching content from Firestore:", error);
        // Fallback to default content in case of error
        return defaultContent;
    }
};

export const setContent = async (content: Partial<PortfolioContent>): Promise<void> => {
    try {
        const contentDocRef = doc(db, CONTENT_COLLECTION_ID, CONTENT_DOCUMENT_ID);
        await setDoc(contentDocRef, content, { merge: true });
    } catch (error) {
        console.error("Failed to set content in Firestore", error);
        // Optionally re-throw or handle the error as needed
        throw error;
    }
};
