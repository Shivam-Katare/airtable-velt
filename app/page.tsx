"use client";

import { useState } from "react";
import { TopBar } from "@/components/top-bar";
import { SecondaryToolbar } from "@/components/secondary-toolbar";
import { Sidebar } from "@/components/sidebar";
import { TableToolbar } from "@/components/table-toolbar";
import { DataGrid } from "@/components/data-grid";
import { cn } from "@/lib/utils";

export default function Home() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <SecondaryToolbar />
      
      <div className="flex h-[calc(100vh-104px)]">
        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <Sidebar isCollapsed={isSidebarCollapsed} onToggle={toggleSidebar} />
        </div>
        
        {/* Mobile Sidebar Overlay */}
        {isMobileSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={toggleMobileSidebar}
          />
        )}
        
        {/* Mobile Sidebar */}
        <div className={cn(
          "fixed left-0 top-[104px] h-[calc(100vh-104px)] z-50 md:hidden transition-transform duration-300 ease-in-out",
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <Sidebar isCollapsed={false} onToggle={toggleMobileSidebar} />
        </div>
        
        <div className="flex-1 flex flex-col">
          <TableToolbar onMenuClick={toggleMobileSidebar} />
          <DataGrid />
        </div>
      </div>
    </div>
  );
}