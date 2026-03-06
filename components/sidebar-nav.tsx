import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Search,
  Eye,
  FileText,
  Target,
  History,
  Settings,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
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
  const [credits, setCredits] = useState<number | null>(null);
  const [totalCredits, setTotalCredits] = useState(200);

  useEffect(() => {
    const fetchCredits = async () => {
      try {
        const res = await fetch("/api/user/credits");
        const data = await res.json();
        if (data.credits !== undefined) {
          setCredits(data.credits);
          setTotalCredits(data.totalCredits || 200);
        }
      } catch (err) {
        console.error("Failed to fetch credits:", err);
      }
    };

    fetchCredits();
    // Refresh every 30 seconds to stay updated
    const interval = setInterval(fetchCredits, 30000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    {
      title: "Overview",
      href: "/dashboard",
      icon: LayoutGrid,
      isActive: pathname === "/dashboard",
    },
    {
      title: "Scan Website",
      href: "/dashboard/analyse",
      icon: Search,
      isActive:
        pathname.startsWith("/dashboard/analyse") ||
        pathname.startsWith("/dashboard/scans"),
    },
    {
      title: "UX Audit",
      href: "/dashboard/ux-audit",
      icon: Eye,
      isActive: pathname.startsWith("/dashboard/ux-audit"),
    },
    {
      title: "Reports",
      href: "/dashboard/reports",
      icon: FileText,
      isActive: pathname.startsWith("/dashboard/reports"),
    },
    {
      title: "Competitor Analysis",
      href: "/dashboard/competitors",
      icon: Target,
      isActive: pathname.startsWith("/dashboard/competitors"),
    },
    {
      title: "History",
      href: "/dashboard/history",
      icon: History,
      isActive: pathname.startsWith("/dashboard/history"),
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
      isActive: pathname.startsWith("/dashboard/settings"),
    },
  ];

  const creditPercentage =
    credits !== null ? (credits / totalCredits) * 100 : 0;

  return (
    <nav
      className={cn(
        "flex flex-col h-full items-stretch px-2 font-medium gap-1",
        isCollapsed ? "justify-center" : "px-4",
      )}
    >
      <div className="flex flex-col gap-1">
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
                  "h-4 w-4 shrink-0 font-semibold",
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
                <TooltipContent
                  side="right"
                  className="flex flex-col rounded-md"
                >
                  <p className="font-semibold text-[13px]">{item.title}</p>
                </TooltipContent>
              </Tooltip>
            );
          }

          return content;
        })}
      </div>
      <div className="mt-auto pt-4 mb-2">
        {!isCollapsed && (
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-primary">
                Credits
              </span>
              <Zap className="h-3.5 w-3.5 text-primary fill-primary" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-medium text-foreground">
                  {credits !== null ? `${credits} / ${totalCredits}` : "..."}
                </span>
                <span className="text-muted-foreground">Free Plan</span>
              </div>
              <div className="h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${creditPercentage}%` }}
                />
              </div>
            </div>
            <Button
              variant="default"
              size="sm"
              className="w-full h-8 text-[12px] font-semibold rounded-md bg-primary hover:bg-primary/90 text-primary-foreground shadow-none"
            >
              Upgrade
            </Button>
          </div>
        )}
        {isCollapsed && (
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <div className="flex flex-col items-center gap-2 p-2 rounded-md bg-primary/5 border border-primary/10 cursor-pointer hover:bg-primary/10 transition-colors mt-2">
                <Zap className="h-4 w-4 text-primary fill-primary" />
              </div>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p className="font-semibold text-[13px]">
                {credits !== null ? `${credits} Credits` : "..."}
              </p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </nav>
  );
}
