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
import { DownloadReportButton } from "@/components/download-report-button";

export const dynamic = "force-dynamic";

export default async function ReportsPage() {
  const scans = await prisma.scan.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2 mb-4">
        <div>
          <h2 className="text-3xl font-semibold">Conversion Reports</h2>
          <p className="text-muted-foreground">
            View your history of generated conversion evaluations.
          </p>
        </div>
        <Link href="/dashboard">
          <Button>New Scan</Button>
        </Link>
      </div>

      <Card className=" border-border/50">
        <CardHeader className="bg-muted/30 border-b pb-4">
          <CardTitle>Recent Scans</CardTitle>
          <CardDescription>
            A chronological timeline of every page you have analyzed.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Target URL</TableHead>
                <TableHead>Date Analyzed</TableHead>
                <TableHead>Friction Score</TableHead>
                <TableHead>Projected Revenue Lift</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scans.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No reports generated yet. Start a scan to see data here.
                  </TableCell>
                </TableRow>
              ) : (
                scans.map((scan: any) => (
                  <TableRow key={scan.id}>
                    <TableCell className="font-medium">
                      <a
                        href={scan.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline hover:text-primary"
                      >
                        {scan.url}
                      </a>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(scan.createdAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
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
                      >
                        {scan.frictionScore} / 100
                      </Badge>
                    </TableCell>
                    <TableCell className="text-emerald-600 font-semibold">
                      +${scan.revenueLeakage.toLocaleString()}/mo
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/dashboard/scans/${scan.id}`}>
                          <Button variant="outline" size="sm">
                            View Report
                          </Button>
                        </Link>
                        <DownloadReportButton
                          data={scan.reportJson}
                          filename={`audit-${scan.url.replace(/[^a-z0-9]/gi, "_").toLowerCase()}`}
                          variant="ghost"
                          size="icon"
                          showText={false}
                          className="h-9 w-9"
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
