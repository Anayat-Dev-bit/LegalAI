"use client";

import { createContext, useContext, useState, useEffect } from "react";

export interface Chat {
  id: number;
  title: string;
  created_at?: string;
  messages?: Array<{
    id: number;
    text: string;
    user: boolean;
    created_at: string;
  }>;
}

interface SidebarContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  chats: Chat[];
  setChats: React.Dispatch<React.SetStateAction<Chat[]>>;
  updateChatTitle: (id: number, title: string) => void;
}

const SidebarContext = createContext<SidebarContextType | null>(null);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);

  const [chats, setChats] = useState<Chat[]>([]);

  const updateChatTitle = (id: number, title: string) => {
    setChats((prev) =>
      prev.map((chat) => (chat.id === id ? { ...chat, title } : chat))
    );
  };

  return (
    <SidebarContext.Provider
      value={{
        isOpen,
        setIsOpen,
        chats,
        setChats,
        updateChatTitle,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used inside SidebarProvider");
  }
  return context;
}
