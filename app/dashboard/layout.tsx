"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, ChevronLeft, ChevronRight, Moon, Sun, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarNav } from "@/components/sidebar-nav";
import { cn } from "@/lib/utils";
import { UserNav } from "@/components/user-nav";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex min-h-screen w-full bg-[#FBFBFC] dark:bg-[#0A0A0B] font-sans transition-all duration-300">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden flex-col border-r bg-card transition-all duration-300 sm:flex",
          isCollapsed ? "w-16" : "w-64",
        )}
      >
        <div className="flex h-14 items-center border-b px-4 justify-between relative">
          <Link
            className={cn(
              "flex items-center gap-2 font-semibold transition-all duration-300",
              isCollapsed && "opacity-0 invisible w-0",
            )}
            href="/dashboard"
          >
            <Zap className="h-5 w-5 text-primary fill-primary" />
            <span className="text-foreground font-semibold text-[18px]">
              ConversionOS
            </span>
          </Link>
          {isCollapsed && (
            <div className="mx-auto">
              <Zap className="h-5 w-5 text-primary fill-primary" />
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={cn(
              "h-8 w-8 hover:bg-muted rounded-md shadow-none transition-all duration-300 z-50",
              isCollapsed
                ? "fixed left-[76px] top-3 bg-card border border-border shadow-none"
                : "relative",
            )}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
        <div className="flex-1 overflow-auto py-4 flex flex-col">
          <SidebarNav isCollapsed={isCollapsed} />
        </div>
      </aside>
      <div
        className={cn(
          "flex w-full flex-col transition-all duration-300 h-screen",
          isCollapsed ? "sm:pl-16" : "sm:pl-64",
        )}
      >
        {/* TOP NAV strictly fixed/sticky */}
        <header className="sticky top-0 z-30 flex h-14 w-full items-center gap-4 border-b bg-card px-4 backdrop-blur-none sm:px-6 shrink-0 shadow-none">
          <div className="flex flex-1 items-center justify-between">
            <div className="flex items-center gap-2 sm:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="p-0 w-64 border-r border-border/50"
                >
                  <div className="flex h-14 items-center border-b px-4 gap-2 font-semibold bg-card">
                    <Zap className="h-5 w-5 text-primary fill-primary" />
                    <span className="text-foreground font-semibold text-[18px]">
                      ConversionOS
                    </span>
                  </div>
                  <div className="py-4">
                    <SidebarNav isCollapsed={false} />
                  </div>
                </SheetContent>
              </Sheet>
              <Link
                className="flex items-center gap-2 font-semibold"
                href="/dashboard"
              >
                <Zap className="h-5 w-5 text-primary" />
                <span className="text-[16px]">ConversionOS</span>
              </Link>
            </div>
            <div className="hidden sm:block flex-1" />
            <UserNav />
          </div>
        </header>

        {/* MAIN CONTENT with container inside */}
        <main className="flex-1 overflow-auto bg-background">
          <div className="container mx-auto px-4 md:px-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
