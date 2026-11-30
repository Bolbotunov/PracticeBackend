"use client";

import { createContext, useContext, useEffect, ReactNode } from "react";
import { apiFetch } from "@/lib/api";
import { AUTH } from "@/lib/paths";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";

interface AuthContextType {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const isLoading = useAuthStore((state) => state.isLoading);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const setIsLoading = useAuthStore((state) => state.setIsLoading);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const response = await apiFetch(`${AUTH.BASE}${AUTH.REFRESH}`, {
          method: "POST",
        });
        if (response.ok) {
          const data = await response.json();
          setAccessToken(data.accessToken);
        }
      } catch (error) {
        console.log("Нет сессии", error);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, [setAccessToken, setIsLoading]);

  useEffect(() => {
    if (!isLoading && !accessToken) {
      const path = window.location.pathname;
      if (path !== AUTH.LOGIN && path !== AUTH.REGISTER) {
        router.push(AUTH.LOGIN);
      }
    }
  }, [accessToken, isLoading, router]);

  return (
    <AuthContext.Provider value={{ accessToken, setAccessToken, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
