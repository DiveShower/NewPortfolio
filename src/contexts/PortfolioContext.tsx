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
  getContent,
  setContent,
  defaultContent,
} from "@/lib/content-store";
import { onSnapshot, doc } from "firebase/firestore";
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

    // Use onSnapshot for real-time updates
    const unsubscribe = onSnapshot(contentDocRef, async (doc) => {
        try {
            const newContent = await getContent();
            setContentState(newContent);
        } catch (error) {
            console.error("Failed to process snapshot", error);
        } finally {
            setIsLoading(false);
        }
    }, (error) => {
        console.error("Error with Firestore listener:", error);
        setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateContent = useCallback(async (newContent: Partial<PortfolioContent>) => {
    const currentContent = content;
    // Optimistic update
    const updatedContent: PortfolioContent = {
      ...currentContent,
      ...newContent,
      hero: { ...currentContent.hero, ...newContent.hero },
      about: { ...currentContent.about, ...newContent.about },
      projects: { ...currentContent.projects, ...newContent.projects },
      skills: { ...currentContent.skills, ...newContent.skills },
      testimonials: { ...currentContent.testimonials, ...newContent.testimonials },
      contact: { ...currentContent.contact, ...newContent.contact },
    };
    
    // We don't need to optimistically update the state anymore because
    // onSnapshot will take care of updating the state when the data changes in Firestore.
    // setContentState(updatedContent);

    try {
      await setContent(updatedContent);
    } catch (error) {
        // If update fails, the state won't have changed, so no need to revert.
        console.error("Update failed:", error);
        // Optionally show an error to the user via toast
    }
  }, [content]);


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
