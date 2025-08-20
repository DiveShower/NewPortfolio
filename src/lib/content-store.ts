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
    title: "Creative Developer & UI/UX Specialist",
    subtitle:
      "I design and build beautiful, responsive, and user-centric digital experiences. Let's create something amazing together.",
  },
  about: {
    title: "About Me",
    paragraph1:
      "I'm a passionate developer with a keen eye for design and a love for solving complex problems. With over 5 years of experience in the field, I've had the privilege of working on a diverse range of projects, from innovative startups to established enterprise solutions.",
    paragraph2:
      "My approach combines technical proficiency with a deep understanding of user experience principles, ensuring that every product is not only functional and robust but also intuitive and delightful to use. When I'm not coding, you can find me exploring new technologies or contributing to open-source projects.",
    image: "https://placehold.co/400x500",
  },
  skills: {
    title: "My Skills",
    items: [
      { id: 'skill1', name: "Frontend Dev", icon: "CodeXml" },
      { id: 'skill2', name: "Backend Dev", icon: "Server" },
      { id: 'skill3', name: "Databases", icon: "DatabaseZap" },
      { id: 'skill4', name: "UI/UX Design", icon: "PenTool" },
      { id: 'skill5', name: "AI Integration", icon: "BrainCircuit" },
      { id: 'skill6', name: "Mobile Apps", icon: "Smartphone" },
    ],
  },
  projects: {
    title: "Featured Projects",
    items: [
      {
        id: "proj1",
        title: "Project Alpha",
        description:
          "An innovative platform for collaborative design, built with Next.js and WebSockets for real-time interaction.",
        image: "https://placehold.co/600x400",
        tags: ["React", "Next.js", "TypeScript"],
        link: "https://example.com",
      },
      {
        id: "proj2",
        title: "E-commerce Hub",
        description:
          "A scalable e-commerce solution with a custom CMS and integrated payment gateways for a seamless shopping experience.",
        image: "https://placehold.co/600x400",
        tags: ["Vue.js", "Node.js", "Stripe"],
        link: "https://example.com",
      },
      {
        id: "proj3",
        title: "DataViz Dashboard",
        description:
          "A powerful data visualization tool that turns complex datasets into interactive and insightful charts and graphs.",
        image: "https://placehold.co/600x400",
        tags: ["D3.js", "Python", "Flask"],
        link: "https://example.com",
      },
    ],
  },
  contact: {
    title: "Get In Touch",
    subtitle: "Have a project in mind or just want to say hello? I'd love to hear from you. Drop me a line below."
  }
};

const CONTENT_STORAGE_KEY = "portfolio-content";

export const getContent = (): PortfolioContent => {
  if (typeof window !== "undefined") {
    try {
      const savedContent = localStorage.getItem(CONTENT_STORAGE_KEY);
      if (savedContent) {
        // Basic validation to ensure it's not malformed JSON
        return JSON.parse(savedContent);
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
