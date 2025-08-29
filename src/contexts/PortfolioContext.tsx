"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import {
  PortfolioContent,
  setContent,
  defaultContent,
} from "@/lib/content-store";
import { onSnapshot, doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase-config";

interface PortfolioContextType {
  content: PortfolioContent;
  updateContent: (newContent: Partial<PortfolioContent>) => Promise<void>;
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
    setIsLoading(true);
    const contentDocRef = doc(db, "portfolio", "main-content");

    const unsubscribe = onSnapshot(
      contentDocRef,
      (docSnapshot) => {
        if (docSnapshot.exists()) {
          // If document exists, merge with defaults to ensure all keys are present
          const dbContent = docSnapshot.data() as Partial<PortfolioContent>;
          const newContent = {
            ...defaultContent,
            ...dbContent,
            hero: { ...defaultContent.hero, ...dbContent.hero },
            about: { ...defaultContent.about, ...dbContent.about },
            skills: { ...defaultContent.skills, ...dbContent.skills },
            projects: { ...defaultContent.projects, ...dbContent.projects },
            testimonials: {
              ...defaultContent.testimonials,
              ...dbContent.testimonials,
            },
            contact: { ...defaultContent.contact, ...dbContent.contact },
          };
          setContentState(newContent);
        } else {
          // Document doesn't exist, create it with default content
          console.log("No content found in Firestore, setting default content.");
          setContent(defaultContent).then(() => {
            setContentState(defaultContent);
          });
        }
        setIsLoading(false);
      },
      (error) => {
        console.error("Error with Firestore listener:", error);
        // Fallback to local default content on error
        setContentState(defaultContent);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const updateContent = useCallback(async (newContent: PortfolioContent) => {
    try {
      await setContent(newContent);
    } catch (error) {
        console.error("Update failed:", error);
        throw error;
    }
  }, []);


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