import React, { createContext, useContext, useState, useEffect } from "react";
import { api, tokenStore } from "../lib/api";

interface User {
  id: number;
  name: string;
  email: string;
  role: "student" | "instructor" | "admin";
  bio?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const token = await tokenStore.get();
      if (!token) {
        setUser(null);
        setIsLoading(false);
        return;
      }
      const data = await api<{ user: User }>("/auth/me");
      setUser(data.user);
    } catch {
      await tokenStore.clear();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (email: string, password: string) => {
    const data = await api<{ token: string; user: User }>("/auth/login", {
      method: "POST",
      json: { email, password },
    });
    await tokenStore.set(data.token);
    setUser(data.user);
  };

  const register = async (name: string, email: string, password: string, role = "student") => {
    const data = await api<{ token: string; user: User }>("/auth/register", {
      method: "POST",
      json: { name, email, password, role },
    });
    await tokenStore.set(data.token);
    setUser(data.user);
  };

  const logout = async () => {
    try {
      await api("/auth/logout", { method: "POST" });
    } catch {}
    await tokenStore.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, refreshUser }}>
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
