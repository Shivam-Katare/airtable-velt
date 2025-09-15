"use client";

import { Button } from "@/components/ui/button";
import { ChevronDown, Plus, Settings } from "lucide-react";

export function SecondaryToolbar() {
  return (
    <div className="border-b border-border bg-background">
      <div className="flex h-12 items-center justify-between px-4">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <div className="h-6 w-6 rounded bg-muted flex items-center justify-center mr-3">
              <div className="grid grid-cols-2 gap-0.5">
                <div className="h-1 w-1 bg-foreground rounded-sm"></div>
                <div className="h-1 w-1 bg-foreground rounded-sm"></div>
                <div className="h-1 w-1 bg-foreground rounded-sm"></div>
                <div className="h-1 w-1 bg-foreground rounded-sm"></div>
              </div>
            </div>
            <Button variant="ghost" className="text-sm font-medium">
              Table 1
              <ChevronDown className="ml-1 h-4 w-4" />
            </Button>
            <ChevronDown className="ml-2 h-4 w-4 text-muted-foreground hidden sm:block" />
          </div>
          
          <Button variant="ghost" size="sm" className="text-sm hidden sm:flex">
            <Plus className="mr-2 h-4 w-4" />
            Add or import
          </Button>
        </div>

        {/* Right side */}
        <Button variant="ghost" className="text-sm font-medium">
          Tools
          <ChevronDown className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}