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
  defaultContent,
} from "@/lib/content-store";
import { getPortfolioContent, setContent } from "@/lib/actions";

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
    const fetchContent = async () => {
      setIsLoading(true);
      try {
        const portfolioContent = await getPortfolioContent();
        setContentState(portfolioContent);
      } catch (error) {
        console.error("Error fetching portfolio content:", error);
        setContentState(defaultContent); // Fallback to default
      } finally {
        setIsLoading(false);
      }
    };

    fetchContent();
  }, []);

  const updateContent = useCallback(async (newContent: PortfolioContent) => {
    try {
      await setContent(newContent);
      // Optimistically update state
      setContentState(prevContent => ({...prevContent, ...newContent}));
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
