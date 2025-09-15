"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, MoreHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  return (
    <div className={cn(
      "border-r border-border bg-background transition-all duration-300 ease-in-out",
      isCollapsed ? "w-12" : "w-64"
    )}>
      <div className={cn("p-4", isCollapsed && "px-2")}>
        {/* Collapse/Expand Button */}
        <div className="flex items-center justify-between mb-4">
          {!isCollapsed && (
            <span className="text-sm font-medium text-muted-foreground">Views</span>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="h-8 w-8 p-0 hover:bg-muted"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>

        {!isCollapsed && (
          <>
        {/* Create new button */}
        <Button variant="ghost" className="w-full justify-start mb-4 text-sm">
          <Plus className="mr-2 h-4 w-4" />
          Create new...
        </Button>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Find a view" 
            className="pl-10 text-sm h-10"
          />
          <Button variant="ghost" size="sm" className="absolute right-1 top-1 h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Views */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <div className="grid grid-cols-3 gap-0.5 mr-2">
                <div className="h-1 w-1 bg-foreground rounded-sm"></div>
                <div className="h-1 w-1 bg-foreground rounded-sm"></div>
                <div className="h-1 w-1 bg-foreground rounded-sm"></div>
                <div className="h-1 w-1 bg-foreground rounded-sm"></div>
                <div className="h-1 w-1 bg-foreground rounded-sm"></div>
                <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              </div>
              <span className="text-sm font-medium">Grid view</span>
            </div>
          </div>
        </div>
          </>
        )}

        {isCollapsed && (
          <div className="flex flex-col items-center space-y-4">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Plus className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Search className="h-4 w-4" />
            </Button>
            <div className="grid grid-cols-3 gap-0.5">
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}