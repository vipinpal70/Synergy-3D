"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface VideoDetails {
  videoId: string;
  episode?: string;
  title: string;
  guest: string;
}

interface AppContextType {
  isShippingOpen: boolean;
  setShippingOpen: (open: boolean) => void;
  isOptInOpen: boolean;
  setOptInOpen: (open: boolean) => void;
  activeVideo: VideoDetails | null;
  setActiveVideo: (video: VideoDetails | null) => void;
  isUnlocked: boolean;
  setUnlocked: (unlocked: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isShippingOpen, setShippingOpen] = useState(false);
  const [isOptInOpen, setOptInOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoDetails | null>(null);
  const [isUnlocked, setUnlocked] = useState(false);

  // Load unlocked status on client-side mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("synergy_talks_unlocked");
      if (saved === "true") {
        setUnlocked(true);
      }
    } catch (e) {
      console.error("Failed to read localStorage:", e);
    }
  }, []);

  const handleSetUnlocked = (val: boolean) => {
    setUnlocked(val);
    try {
      localStorage.setItem("synergy_talks_unlocked", val ? "true" : "false");
    } catch (e) {
      console.error("Failed to write localStorage:", e);
    }
  };

  return (
    <AppContext.Provider
      value={{
        isShippingOpen,
        setShippingOpen,
        isOptInOpen,
        setOptInOpen,
        activeVideo,
        setActiveVideo,
        isUnlocked,
        setUnlocked: handleSetUnlocked,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
