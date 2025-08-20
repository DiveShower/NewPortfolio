"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// En una aplicación real, esto sería un secreto más seguro.
// Esto es una ofuscación simple, no un cifrado real.
const ADMIN_PASSWORD_OBFUSCATED = "bnVtZXJvdW5v"; // "numerouno" en Base64
const SESSION_KEY = "auth-token";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const token = sessionStorage.getItem(SESSION_KEY);
      if (token === "true") {
        setIsAuthenticated(true);
      }
    } catch (error) {
        console.error("Could not access session storage:", error);
    }
    setIsLoading(false);
  }, []);

  const login = (password: string) => {
    // La contraseña se decodifica en el momento de la comparación.
    if (typeof window !== 'undefined' && window.atob(ADMIN_PASSWORD_OBFUSCATED) === password) {
      try {
        sessionStorage.setItem(SESSION_KEY, "true");
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Could not access session storage:", error);
      }
      return true;
    }
    return false;
  };

  const logout = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      setIsAuthenticated(false);
    } catch (error) {
      console.error("Could not access session storage:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
