import PortfolioPage from "@/components/portfolio/PortfolioPage";
import { PortfolioProvider } from "@/contexts/PortfolioContext";

export default function Home() {
  return (
    <PortfolioProvider>
      <PortfolioPage />
    </PortfolioProvider>
  );
}
