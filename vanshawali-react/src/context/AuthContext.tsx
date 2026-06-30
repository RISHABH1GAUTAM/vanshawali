import { createContext, useState, useEffect } from "react";

import type { ReactNode } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("access_token"),
  );

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    setIsAuthenticated(!!token);
  }, []);

  const login = (token: string) => {
    localStorage.setItem("access_token", token);

    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("access_token");

    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
