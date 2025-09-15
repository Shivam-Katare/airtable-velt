"use client";

import { Button } from "@/components/ui/button";
import { Eye, Filter, Users, ArrowUpDown, Palette, Share, Search, Menu } from "lucide-react";

interface TableToolbarProps {
  onMenuClick: () => void;
}

export function TableToolbar({ onMenuClick }: TableToolbarProps) {
  return (
    <div className="border-b border-border bg-background">
      <div className="flex h-12 items-center justify-between px-4">
        {/* Left side */}
        <div className="flex items-center">
          <Button variant="ghost" size="sm" className="mr-2 md:hidden" onClick={onMenuClick}>
            <Menu className="h-4 w-4" />
          </Button>
          
          <div className="flex items-center space-x-1">
            <div className="grid grid-cols-3 gap-0.5 mr-2">
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              <div className="h-1 w-1 bg-foreground rounded-sm"></div>
            </div>
            <Button variant="ghost" size="sm" className="text-sm font-medium">
              Grid view
            </Button>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-2 overflow-x-auto">
          <div className="hidden lg:flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="text-sm">
            <Eye className="mr-2 h-4 w-4" />
            Hide fields
          </Button>
          <Button variant="ghost" size="sm" className="text-sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="ghost" size="sm" className="text-sm">
            <Users className="mr-2 h-4 w-4" />
            Group
          </Button>
          <Button variant="ghost" size="sm" className="text-sm">
            <ArrowUpDown className="mr-2 h-4 w-4" />
            Sort
          </Button>
          <Button variant="ghost" size="sm" className="text-sm">
            <Palette className="mr-2 h-4 w-4" />
            Color
          </Button>
          <div className="w-px h-6 bg-border"></div>
          </div>
          <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="text-sm">
            <Share className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Share and sync</span>
            <span className="sm:hidden">Share</span>
          </Button>
          <Button variant="ghost" size="sm">
            <Search className="h-4 w-4" />
          </Button>
          </div>
        </div>
      </div>
    </div>
  );
}