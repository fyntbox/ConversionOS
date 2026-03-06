import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  History,
  Target,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  ArrowUpDown,
  Download,
  Trash2,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { UxAuditModal } from "@/components/ux-audit-modal";

export default async function WorkspacePage() {
  const scans = await prisma.scan.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const totalScans = await prisma.scan.count();
  const avgScore =
    scans.length > 0
      ? Math.round(
          scans.reduce((acc, s) => acc + s.frictionScore, 0) / scans.length,
        )
      : 0;
  const totalRevenueLeakage =
    scans.length > 0 ? scans.reduce((acc, s) => acc + s.revenueLeakage, 0) : 0;

  const formatStatValue = (val: number) => {
    if (val >= 1000000) return `+${(val / 1000000).toFixed(0)}M`;
    if (val >= 1000) return `+${(val / 1000).toFixed(0)}K`;
    return `+$${val.toLocaleString()}`;
  };

  const revenueLift = totalRevenueLeakage / (scans.length || 1);

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8 pt-6 container mx-auto">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex flex-col">
          <h2 className="text-[20px] font-semibold text-foreground">
            Workspace
          </h2>
          <p className="text-muted-foreground text-[14px]">
            Welcome back! Monitor your conversion performance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard/competitors">
            <Button
              variant="outline"
              className="text-[13px] border-border/50 rounded-md shadow-none h-9"
            >
              <Target className="mr-2 h-4 w-4" />
              Competitor Analysis
            </Button>
          </Link>
          <UxAuditModal />
          <Link href="/dashboard/analyse">
            <Button className="text-[13px] rounded-md shadow-none h-9">
              <Search className="mr-2 h-4 w-4" />
              New Scan
            </Button>
          </Link>
        </div>
      </div>

      <TooltipProvider delayDuration={0}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Total Scans",
              value: totalScans,
              icon: History,
              sub: "Across all properties",
              color: "group-hover:text-primary",
              iconColor: "text-muted-foreground group-hover:text-primary",
            },
            {
              title: "Avg. Friction",
              value: `${avgScore}/100`,
              icon: AlertTriangle,
              sub: "Average across latest scans",
              color: "group-hover:text-orange-500",
              iconColor: "text-orange-500",
            },
            {
              title: "Avg. Revenue Lift",
              value: formatStatValue(revenueLift),
              fullValue: `+$${revenueLift.toLocaleString()}`,
              icon: TrendingUp,
              sub: "Projected monthly increase",
              color: "group-hover:text-emerald-500",
              iconValueColor: "text-emerald-500",
              iconColor: "text-emerald-500",
              hasTooltip: true,
            },
            {
              title: "Competitors",
              value: "0",
              icon: Target,
              sub: "Tracked competitors",
              color: "group-hover:text-blue-500",
              iconColor: "text-blue-500",
            },
          ].map((stat, i) => (
            <Card
              key={i}
              className="border-border/50 bg-card/50 backdrop-blur-md hover:bg-card/80 transition-all group rounded-md shadow-none ring-0"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle
                  className={cn(
                    "text-[13px] font-semibold text-muted-foreground transition-colors",
                    stat.color,
                  )}
                >
                  {stat.title}
                </CardTitle>
                <stat.icon
                  className={cn("h-4 w-4 transition-colors", stat.iconColor)}
                />
              </CardHeader>
              <CardContent className="p-6 pt-0">
                {stat.hasTooltip ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div
                        className={cn(
                          "text-[32px] font-semibold text-foreground transition-all leading-tight cursor-help",
                          stat.iconValueColor,
                        )}
                      >
                        {stat.value}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent className="rounded-md">
                      <p className="text-[13px] font-semibold">
                        {stat.fullValue}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  <div
                    className={cn(
                      "text-[32px] font-semibold text-foreground transition-all leading-tight",
                      stat.iconValueColor,
                    )}
                  >
                    {stat.value}
                  </div>
                )}
                <p className="text-[13px] text-muted-foreground mt-1 font-medium italic">
                  {stat.sub}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </TooltipProvider>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h3 className="text-xl font-semibold text-foreground">
              Recent Activity
            </h3>
            <p className="text-[14px] text-muted-foreground">
              Detailed timeline of your latest conversion reports
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-9 rounded-md shadow-none border-border/50 text-[13px]"
          >
            <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
            Filter
          </Button>
        </div>

        <Card className="border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden rounded-md shadow-none ring-0">
          <CardContent className="p-0">
            {scans.length === 0 ? (
              <div className="h-48 flex flex-col items-center justify-center p-8 bg-muted/5">
                <div className="p-3 rounded-md bg-muted/20 mb-4 text-muted-foreground">
                  <History className="h-6 w-6" />
                </div>
                <p className="text-muted-foreground text-[14px] font-medium">
                  No activity yet
                </p>
                <Link href="/dashboard/analyse" className="mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-9 rounded-md shadow-none"
                  >
                    Start your first scan
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/50 border-b border-border/50">
                    <TableRow className="hover:bg-transparent border-0 shadow-none">
                      <TableHead className="w-[40%] text-foreground font-semibold h-11 pl-6 group/head cursor-pointer">
                        <div className="flex items-center gap-2">
                          Target URL
                          <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover/head:opacity-100 group-hover/head:text-primary transition-all duration-200" />
                        </div>
                      </TableHead>
                      <TableHead className="text-foreground font-semibold h-11 group/head cursor-pointer">
                        <div className="flex items-center gap-2">
                          Date Analyzed
                          <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover/head:opacity-100 group-hover/head:text-primary transition-all duration-200" />
                        </div>
                      </TableHead>
                      <TableHead className="text-foreground font-semibold h-11 group/head cursor-pointer">
                        <div className="flex items-center gap-2">
                          Friction Score
                          <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover/head:opacity-100 group-hover/head:text-primary transition-all duration-200" />
                        </div>
                      </TableHead>
                      <TableHead className="text-foreground font-semibold h-11 group/head cursor-pointer">
                        <div className="flex items-center gap-2">
                          Projected Revenue Lift
                          <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover/head:opacity-100 group-hover/head:text-primary transition-all duration-200" />
                        </div>
                      </TableHead>
                      <TableHead className="text-right text-foreground font-semibold h-11 pr-6">
                        Action
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TooltipProvider delayDuration={0}>
                      {scans.map((scan) => (
                        <TableRow
                          key={scan.id}
                          className="group border-b border-border/40 hover:bg-muted/20 transition-all duration-200"
                        >
                          <TableCell className="font-medium p-4 pl-6">
                            <div className="flex flex-col max-w-[300px]">
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <span className="text-[13px] text-foreground font-normal group-hover:text-primary transition-colors truncate block">
                                    {scan.url
                                      .replace(/^https?:\/\//, "")
                                      .replace(/\/$/, "")}
                                  </span>
                                </TooltipTrigger>
                                <TooltipContent
                                  side="bottom"
                                  className="rounded-md"
                                >
                                  <p className="text-[13px] font-semibold">
                                    {scan.url}
                                  </p>
                                </TooltipContent>
                              </Tooltip>
                              <span className="text-[13px] text-muted-foreground font-normal">
                                Full audit report
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="text-muted-foreground font-normal text-[13px]">
                            {new Date(scan.createdAt).toLocaleDateString(
                              undefined,
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                scan.frictionScore > 60
                                  ? "destructive"
                                  : scan.frictionScore > 30
                                    ? "secondary"
                                    : "default"
                              }
                              className="font-normal border-none px-2.5 py-0.5 rounded-md shadow-none"
                            >
                              Score: {scan.frictionScore}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-emerald-500 font-normal text-[14px]">
                            +${scan.revenueLeakage.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right p-4 pr-6">
                            <div className="flex items-center justify-end gap-1">
                              <Link href={`/dashboard/scans/${scan.id}`}>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 hover:bg-primary/10 hover:text-primary transition-all active:scale-95 rounded-md shadow-none"
                                >
                                  <ArrowUpRight className="h-4 w-4" />
                                </Button>
                              </Link>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 hover:bg-primary/10 hover:text-primary transition-all active:scale-95 rounded-md shadow-none"
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive transition-all active:scale-95 rounded-md shadow-none"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TooltipProvider>
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
