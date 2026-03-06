import Link from "next/link";
import {
  Eye,
  Plus,
  ArrowUpRight,
  History,
  Download,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { UxAuditModal } from "@/components/ux-audit-modal";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import { DownloadReportButton } from "@/components/download-report-button";

export default async function UxAuditPage() {
  const audits = (await prisma.uxAudit.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
  })) as any[];

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8 pt-6 container mx-auto">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex flex-col">
          <h2 className="text-[20px] font-semibold text-foreground">
            UX Audits
          </h2>
          <p className="text-muted-foreground text-[14px]">
            Manage and run deep user experience audits using Nielsen Heuristics
            and UX Laws.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <UxAuditModal />
        </div>
      </div>

      <div className="grid gap-6">
        {audits.length === 0 ? (
          <Card className="border-dashed border-2 bg-muted/5 flex flex-col items-center justify-center p-12 text-center rounded-md shadow-none">
            <div className="p-4 rounded-full bg-primary/10 mb-4">
              <Eye className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">No UX Audits yet</h3>
            <p className="text-muted-foreground max-w-sm mb-6">
              Run your first UX audit to identify heuristic violations and
              accessibility issues on your pages.
            </p>
            <UxAuditModal />
          </Card>
        ) : (
          <Card className="border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden rounded-md shadow-none ring-0">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/50 border-b border-border/50">
                    <TableRow className="hover:bg-transparent border-0 shadow-none">
                      <TableHead className="w-[40%] text-foreground font-semibold h-11 pl-6">
                        Target Page
                      </TableHead>
                      <TableHead className="text-foreground font-semibold h-11 text-center">
                        UX Score
                      </TableHead>
                      <TableHead className="text-foreground font-semibold h-11">
                        Device
                      </TableHead>
                      <TableHead className="text-foreground font-semibold h-11">
                        Date
                      </TableHead>
                      <TableHead className="text-right text-foreground font-semibold h-11 pr-6">
                        Action
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {audits.map((audit) => (
                      <TableRow
                        key={audit.id}
                        className="group border-b border-border/40 hover:bg-muted/20 transition-all duration-200"
                      >
                        <TableCell className="font-medium p-4 pl-6">
                          <div className="flex flex-col max-w-[300px]">
                            <span className="text-[13px] text-foreground font-normal group-hover:text-primary transition-colors truncate block">
                              {audit.url
                                .replace(/^https?:\/\//, "")
                                .replace(/\/$/, "")}
                            </span>
                            <span className="text-[12px] text-muted-foreground font-normal capitalize">
                              {audit.pageType || "Generic"} •{" "}
                              {audit.primaryGoal || "Convert"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge
                            className={cn(
                              "font-semibold border-none px-2.5 py-0.5 rounded-md shadow-none",
                              audit.uxScore >= 90
                                ? "bg-emerald-500/10 text-emerald-500"
                                : audit.uxScore >= 75
                                  ? "bg-primary/10 text-primary"
                                  : audit.uxScore >= 60
                                    ? "bg-orange-500/10 text-orange-500"
                                    : "bg-destructive/10 text-destructive",
                            )}
                          >
                            {audit.uxScore}/100
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="text-[12px] capitalize font-medium"
                          >
                            {audit.deviceFocus || "Desktop"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground font-normal text-[13px]">
                          {new Date(audit.createdAt).toLocaleDateString(
                            undefined,
                            {
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </TableCell>
                        <TableCell className="text-right p-4 pr-6">
                          <div className="flex items-center justify-end gap-1">
                            <Link href={`/dashboard/ux-audit/${audit.id}`}>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 hover:bg-primary/10 hover:text-primary transition-all rounded-md"
                              >
                                <ArrowUpRight className="h-4 w-4" />
                              </Button>
                            </Link>
                            <DownloadReportButton
                              data={audit.auditJson}
                              filename={`ux-audit-${audit.url.replace(/[^a-z0-9]/gi, "_").toLowerCase()}`}
                              variant="ghost"
                              size="icon"
                              showText={false}
                              className="h-8 w-8 hover:bg-primary/10 hover:text-primary transition-all rounded-md"
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive transition-all rounded-md"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
