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

    const unsubscribe = onSnapshot(contentDocRef, (doc) => {
        if (doc.exists()) {
            const dbContent = doc.data() as Partial<PortfolioContent>;
             const newContent = {
                ...defaultContent,
                ...dbContent,
                hero: { ...defaultContent.hero, ...dbContent.hero },
                about: { ...defaultContent.about, ...dbContent.about },
                skills: { ...defaultContent.skills, ...dbContent.skills },
                projects: { ...defaultContent.projects, ...dbContent.projects },
                testimonials: { ...defaultContent.testimonials, ...dbContent.testimonials },
                contact: { ...defaultContent.contact, ...dbContent.contact },
            };
            setContentState(newContent);
        } else {
            // Document doesn't exist, maybe set default content in DB
            setContent(defaultContent);
            setContentState(defaultContent);
        }
        setIsLoading(false);
    }, (error) => {
        console.error("Error with Firestore listener:", error);
        // Fallback to local default content on error
        setContentState(defaultContent);
        setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateContent = useCallback(async (newContent: Partial<PortfolioContent>) => {
    // We don't need to optimistically update the state anymore because
    // onSnapshot will take care of updating the state when the data changes in Firestore.
    try {
      const contentDocRef = doc(db, "portfolio", "main-content");
      // Use set with merge:true to update or create the document.
      await setContent(newContent);
    } catch (error) {
        console.error("Update failed:", error);
        // Optionally show an error to the user via toast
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
