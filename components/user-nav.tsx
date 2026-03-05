"use client";

import {
  HelpCircle,
  Bell,
  ChevronDown,
  Monitor,
  LogOut,
  Settings,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function UserNav() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-md bg-muted/20 animate-pulse" />
        <div className="h-8 w-8 rounded-md bg-muted/20 animate-pulse" />
        <div className="h-10 w-32 rounded-md bg-muted/20 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <div className="hidden sm:flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-foreground shadow-none"
        >
          <HelpCircle className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-foreground shadow-none"
        >
          <Bell className="h-4 w-4" />
        </Button>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="flex items-center gap-3 px-2 py-1.5 h-auto transition-colors rounded-md shadow-none border border-transparent select-none"
          >
            <div className="hidden md:flex flex-col items-end text-right">
              <span className="text-[13px] font-semibold text-foreground leading-tight">
                Vigneshwar GG
              </span>
            </div>
            <Avatar className="h-8 w-8 border border-border/50 shadow-none">
              <AvatarImage src="/avatar.jpg" alt="Vigneshwar GG" />
              <AvatarFallback className="bg-muted text-[13px] font-semibold">
                VG
              </AvatarFallback>
            </Avatar>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-[280px] p-0 rounded-md border-border/50 shadow-none overflow-hidden translate-y-1"
        >
          {/* Profile Header */}
          <div className="p-4 flex items-center gap-4 bg-muted/5">
            <Avatar className="h-12 w-12 border border-border/50 shadow-none">
              <AvatarFallback className="bg-muted text-[14px] font-semibold">
                VG
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-foreground leading-tight">
                Vigneshwar GG
              </span>
              <span className="text-[12px] text-muted-foreground font-medium">
                fyntbox@gmail.com
              </span>
            </div>
          </div>

          <DropdownMenuSeparator className="m-0 bg-border/50" />

          {/* Plan Selection */}
          <div className="p-4 bg-muted/5">
            <div className="p-3 bg-card border border-border/50 rounded-md flex items-center justify-between shadow-none">
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold text-muted-foreground">
                  Current Plan
                </span>
                <div className="h-4 w-20 bg-muted/50 rounded animate-pulse" />
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="h-8 text-[12px] font-semibold bg-muted/50 hover:bg-muted rounded-md shadow-none"
              >
                Manage
              </Button>
            </div>
          </div>

          <DropdownMenuSeparator className="m-0 bg-border/50" />

          {/* Mobile Notifications - Stacked */}
          <div className="sm:hidden p-4 space-y-3">
            <span className="text-[13px] font-semibold text-muted-foreground pl-1 ">
              Notifications
            </span>
            <div className="flex flex-col gap-2">
              <Button
                variant="outline"
                className="justify-start gap-3 h-10 border-border/50 text-muted-foreground hover:text-foreground font-medium text-[13px]"
              >
                <Bell className="h-4 w-4" />
                Notifications
              </Button>
              <Button
                variant="outline"
                className="justify-start gap-3 h-10 border-border/50 text-muted-foreground hover:text-foreground font-medium text-[13px]"
              >
                <HelpCircle className="h-4 w-4" />
                Support & Help
              </Button>
            </div>
          </div>

          <DropdownMenuSeparator className="m-0 bg-border/50" />

          {/* Appearance */}
          <div className="p-4 space-y-3">
            <span className="text-[13px] font-semibold text-muted-foreground pl-1">
              APPEARANCE
            </span>
            <div className="grid grid-cols-3 gap-1 bg-muted/30 p-1 rounded-lg border border-border/50 relative">
              {[
                { id: "light", icon: Sun, label: "Light" },
                { id: "dark", icon: Moon, label: "Dark" },
                { id: "system", icon: Monitor, label: "System" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setTheme(item.id)}
                  className={cn(
                    "relative flex h-9 items-center justify-center gap-2 text-[13px] font-semibold rounded-md transition-colors outline-none",
                    theme === item.id
                      ? "text-background"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {theme === item.id && (
                    <motion.div
                      layoutId="active-theme"
                      className="absolute inset-0 bg-foreground rounded-md"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                  <item.icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <DropdownMenuSeparator className="m-0 bg-border/50" />

          {/* Links */}
          <div className="py-2">
            <DropdownMenuItem className="py-2.5 px-4 cursor-pointer focus:bg-primary/5 rounded-none group transition-colors">
              <Settings className="h-4 w-4 mr-3 text-muted-foreground group-focus:text-muted-foreground/80 transition-colors" />
              <span className="text-[13px] font-normal text-muted-foreground group-focus:text-primary transition-colors">
                Settings
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="py-2.5 px-4 cursor-pointer focus:bg-primary/5 rounded-none group transition-colors">
              <HelpCircle className="h-4 w-4 mr-3 text-muted-foreground group-focus:text-muted-foreground/80 transition-colors" />
              <span className="text-[13px] font-normal text-muted-foreground group-focus:text-primary transition-colors">
                Support
              </span>
            </DropdownMenuItem>
          </div>

          <DropdownMenuSeparator className="m-0 bg-border/50" />

          {/* Sign out */}
          <div className="p-1">
            <DropdownMenuItem className="py-3 px-4 cursor-pointer focus:bg-red-50 dark:focus:bg-red-950/20 text-red-500 rounded-md group">
              <LogOut className="h-4 w-4 mr-3 group-hover:scale-110 transition-transform" />
              <span className="text-[13px] font-semibold">Sign out</span>
            </DropdownMenuItem>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
