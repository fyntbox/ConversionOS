import { prisma } from "@/lib/prisma";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  History,
  Search,
  ArrowUpRight,
  Filter,
  ArrowUpDown,
  Download,
  Trash2,
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DownloadReportButton } from "@/components/download-report-button";

export const dynamic = "force-dynamic";

export default async function HistoryPage() {
  const scans = await prisma.scan.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pt-6 container mx-auto">
      <div className="flex flex-col gap-1">
        <h2 className="text-[20px] font-semibold text-foreground">
          Scan History & Reports
        </h2>
        <p className="text-muted-foreground text-[14px]">
          View your history of generated conversion evaluations and reports.
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-primary" />
          <h3 className="text-[16px] font-semibold text-foreground">
            Recent Reports
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="rounded-md shadow-none h-9 text-[13px] border-border/50"
          >
            <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
            Filter
          </Button>
          <Link href="/dashboard/analyse">
            <Button className="rounded-md shadow-none h-9 text-[13px]">
              <Search className="mr-2 h-4 w-4" />
              New Scan
            </Button>
          </Link>
        </div>
      </div>

      <Card className="border-border/50 bg-card/40 backdrop-blur-md rounded-md overflow-hidden ring-0 shadow-none">
        <CardContent className="p-0">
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
                {scans.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="h-32 text-center text-muted-foreground font-normal"
                    >
                      No reports generated yet. Start a scan to see data here.
                    </TableCell>
                  </TableRow>
                ) : (
                  scans.map((scan: any) => (
                    <TableRow
                      key={scan.id}
                      className="group border-b border-border/40 hover:bg-muted/20 transition-all duration-200"
                    >
                      <TableCell className="p-4 pl-6 max-w-[300px]">
                        <div className="flex flex-col">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="text-[14px] text-foreground font-normal group-hover:text-primary transition-colors truncate block">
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
                          <DownloadReportButton
                            data={scan.reportJson}
                            filename={`audit-${scan.url.replace(/[^a-z0-9]/gi, "_").toLowerCase()}`}
                            variant="ghost"
                            size="icon"
                            showText={false}
                            className="h-8 w-8 hover:bg-primary/10 hover:text-primary transition-all active:scale-95 rounded-md shadow-none"
                          />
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
                  ))
                )}
              </TooltipProvider>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
