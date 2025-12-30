"use client";

import { SidebarProvider, useSidebar } from "./context/SidebarContext";
import { Sidebar } from "@/components/custom/sidebar";
import LayoutWrapper from "@/components/custom/LayoutWrapper";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <DashboardStructure>{children}</DashboardStructure>
    </SidebarProvider>
  );
}

function DashboardStructure({ children }: { children: React.ReactNode }) {
  const { isOpen, setIsOpen } = useSidebar();

  return (
    <div className="flex">
      <Sidebar />

      {/* Main Content Wrapper */}
      <div className="flex-1">
        <LayoutWrapper>{children}</LayoutWrapper>
      </div>
    </div>
  );
}
