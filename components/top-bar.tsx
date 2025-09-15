"use client";

import { Button } from "@/components/ui/button";
import { ThemeToggleButton } from "@/hooks/use-theme";
import { ChevronDown, Clock, Rocket, Share } from "lucide-react";

export function TopBar() {
  return (
    <div className="border-b border-border bg-background">
      <div className="flex h-14 items-center justify-between px-4">
        {/* Left side */}
        <div className="flex items-center space-x-2 md:space-x-6">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded bg-orange-500 flex items-center justify-center">
              <div className="h-4 w-4 rounded-sm bg-white"></div>
            </div>
            <Button variant="ghost" className="font-medium text-base px-2">
              Airtable
              <ChevronDown className="ml-1 h-4 w-4" />
            </Button>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Button variant="ghost" className="text-sm font-medium border-b-2 border-orange-500 rounded-none pb-3">
              Data
            </Button>
            <Button variant="ghost" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Automations
            </Button>
            <Button variant="ghost" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Interfaces
            </Button>
            <Button variant="ghost" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Forms
            </Button>
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-1 md:space-x-3">
          <div className="hidden lg:flex items-center space-x-3">
          <Button variant="ghost" size="sm" className="text-sm">
            <Clock className="mr-2 h-4 w-4" />
            Trial: 14 days left
          </Button>
          <Button variant="ghost" size="sm" className="text-sm">
            <Rocket className="mr-2 h-4 w-4" />
            Launch
          </Button>
          </div>
          <Button className="bg-orange-600 hover:bg-orange-700 text-white text-sm h-8">
            <Share className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Share</span>
          </Button>
          <ThemeToggleButton />
        </div>
      </div>
    </div>
  );
}