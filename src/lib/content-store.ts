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
    items: Skill[];
  };
  projects: {
    title: string;
    items: Project[];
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
    image: "https://placehold.co/400x500",
  },
  skills: {
    title: "Mis Habilidades",
    items: [
      { id: 'skill1', name: "Desarrollo Frontend", icon: "CodeXml" },
      { id: 'skill2', name: "Desarrollo Backend", icon: "Server" },
      { id: 'skill3', name: "Bases de Datos", icon: "DatabaseZap" },
      { id: 'skill4', name: "Diseño UI/UX", icon: "PenTool" },
      { id: 'skill5', name: "Integración de IA", icon: "BrainCircuit" },
      { id: 'skill6', name: "Apps Móviles", icon: "Smartphone" },
    ],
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
  contact: {
    title: "Ponte en Contacto",
    subtitle: "¿Tienes un proyecto en mente o solo quieres saludar? Me encantaría saber de ti. Escríbeme a continuación."
  }
};

const CONTENT_STORAGE_KEY = "portfolio-content";

export const getContent = (): PortfolioContent => {
  if (typeof window !== "undefined") {
    try {
      const savedContent = localStorage.getItem(CONTENT_STORAGE_KEY);
      if (savedContent) {
        // Basic validation to ensure it's not malformed JSON
        const parsed = JSON.parse(savedContent);
        // Quick check for a valid image url
        if (parsed.about && typeof parsed.about.image === 'string' && !parsed.about.image.startsWith('http')) {
            parsed.about.image = defaultContent.about.image;
        }
        return parsed;
      }
    } catch (error) {
      console.error("Failed to parse content from localStorage", error);
      // Fallback to default content
      return defaultContent;
    }
  }
  return defaultContent;
};

export const setContent = (content: PortfolioContent) => {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
      // Dispatch a storage event to notify other tabs/windows of the change.
      window.dispatchEvent(new Event("storage"));
    } catch (error) {
        console.error("Failed to set content in localStorage", error);
    }
  }
};
