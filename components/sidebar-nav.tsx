"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Search, Target, History } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface SidebarNavProps {
  isCollapsed?: boolean;
}

export function SidebarNav({ isCollapsed }: SidebarNavProps) {
  const pathname = usePathname();

  const navItems = [
    {
      title: "Workspace",
      href: "/dashboard",
      icon: LayoutGrid,
      isActive: pathname === "/dashboard",
    },
    {
      title: "Analyse Website",
      href: "/dashboard/analyse",
      icon: Search,
      isActive:
        pathname.startsWith("/dashboard/analyse") ||
        pathname.startsWith("/dashboard/scans"),
    },
    {
      title: "Competitors Analysis",
      href: "/dashboard/competitors",
      icon: Target,
      isActive: pathname.startsWith("/dashboard/competitors"),
    },
    {
      title: "Scan History & Reports",
      href: "/dashboard/history",
      icon: History,
      isActive:
        pathname.startsWith("/dashboard/history") ||
        pathname.startsWith("/dashboard/reports"),
    },
  ];

  return (
    <nav
      className={cn(
        "grid items-start px-2 font-medium gap-1",
        isCollapsed ? "justify-center" : "px-4",
      )}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const content = (
          <Link
            key={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md py-2 transition-all duration-200",
              item.isActive
                ? "bg-primary/10 text-primary hover:bg-primary/15 "
                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              isCollapsed ? "px-2 justify-center" : "px-3",
            )}
            href={item.href}
          >
            <Icon
              className={cn(
                "h-4 w-4 shrink-0 font-bold",
                item.isActive && "stroke-[2.5px]",
              )}
            />
            {!isCollapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="text-[13px] whitespace-nowrap">
                  {item.title}
                </span>
              </div>
            )}
          </Link>
        );

        if (isCollapsed) {
          return (
            <Tooltip key={item.href} delayDuration={0}>
              <TooltipTrigger asChild>{content}</TooltipTrigger>
              <TooltipContent side="right" className="flex flex-col rounded-md">
                <p className="font-semibold text-[13px]">{item.title}</p>
              </TooltipContent>
            </Tooltip>
          );
        }

        return content;
      })}
    </nav>
  );
}
