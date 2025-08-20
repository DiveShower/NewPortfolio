"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  PortfolioContent,
  getContent,
  setContent,
  defaultContent,
} from "@/lib/content-store";

interface PortfolioContextType {
  content: PortfolioContent;
  updateContent: (newContent: Partial<PortfolioContent>) => void;
  isLoading: boolean;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(
  undefined
);

export const PortfolioProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContentState] =
    useState<PortfolioContent>(defaultContent);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadContent = () => {
      setContentState(getContent());
      setIsLoading(false);
    };

    loadContent();

    // The native 'storage' event is fired in other tabs when localStorage is changed.
    const handleStorageChange = (event: StorageEvent) => {
      // We only need to react if the key we care about changed.
      if (event.key === "portfolio-content") {
        loadContent();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const updateContent = (newContent: Partial<PortfolioContent>) => {
    setContentState((prevContent) => {
      // Simple deep merge for one level of nesting
      const updatedContent: PortfolioContent = {
        ...prevContent,
        ...newContent,
        hero: { ...prevContent.hero, ...newContent.hero },
        about: { ...prevContent.about, ...newContent.about },
        projects: { ...prevContent.projects, ...newContent.projects },
        skills: { ...prevContent.skills, ...newContent.skills },
        testimonials: { ...prevContent.testimonials, ...newContent.testimonials },
        contact: { ...prevContent.contact, ...newContent.contact },
      };
      setContent(updatedContent);
      return updatedContent;
    });
  };

  return (
    <PortfolioContext.Provider value={{ content, updateContent, isLoading }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
};
