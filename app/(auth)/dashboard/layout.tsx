"use client";
import { useState } from "react";
import LayoutWrapper from "@/components/custom/LayoutWrapper";
import { Sidebar } from "@/components/custom/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div >
      <Sidebar isSidebarOpen={setIsOpen}/>
      <div ><LayoutWrapper>{children}</LayoutWrapper></div>
      
    </div>
  );
}
