"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { DEMO_USER } from "./mock-data";

type User = {
  email: string;
  name: string;
  role: "sales" | "accessibility";
  plan: "free" | "pro" | "team";
  team: string | null;
  onboarded: boolean;
  settings: {
    highContrast: boolean;
    fontSize: number;
    reduceMotion: boolean;
  };
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  updateSettings: (settings: Partial<User["settings"]>) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("whisperflow_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem("whisperflow_user", JSON.stringify(user));
      // Apply accessibility settings globally on every user change
      const root = document.documentElement;
      if (user.settings.highContrast) {
        root.classList.add("high-contrast");
      } else {
        root.classList.remove("high-contrast");
      }
      if (user.settings.reduceMotion) {
        root.classList.add("reduce-motion");
      } else {
        root.classList.remove("reduce-motion");
      }
      if (user.settings.fontSize && user.settings.fontSize !== 16) {
        root.style.fontSize = `${user.settings.fontSize}px`;
      } else {
        root.style.fontSize = "";
      }
    } else {
      // Reset on logout
      document.documentElement.classList.remove("high-contrast", "reduce-motion");
      document.documentElement.style.fontSize = "";
    }
  }, [user]);

  const login = (email: string, password: string): boolean => {
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      const newUser: User = {
        email: DEMO_USER.email,
        name: DEMO_USER.name,
        role: "sales",
        plan: "pro",
        team: null,
        onboarded: false,
        settings: { highContrast: false, fontSize: 16, reduceMotion: false },
      };
      setUser(newUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("whisperflow_user");
  };

  const updateUser = (updates: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  const updateSettings = (settings: Partial<User["settings"]>) => {
    setUser((prev) =>
      prev ? { ...prev, settings: { ...prev.settings, ...settings } } : null
    );
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, updateSettings }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
