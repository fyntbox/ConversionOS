import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  AlertTriangle,
  TrendingUp,
  Target,
  Lightbulb,
  CheckCircle2,
  Activity,
  ArrowLeft,
  Zap,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Eye,
  Type,
  MousePointer2,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { FrictionGauge } from "@/components/friction-gauge";
import { ReportIssuesClient } from "@/components/report-issues-client";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ScanReportPage({
  params,
}: {
  params: Promise<{ scanId: string }> | { scanId: string };
}) {
  const resolvedParams = await params;
  const { scanId } = resolvedParams;

  const scan = await prisma.scan.findUnique({
    where: { id: scanId },
  });

  if (!scan) return notFound();

  const report = scan.reportJson as any;
  const criticalCount =
    report.issues?.filter((i: any) => i.priority.toLowerCase() === "critical")
      .length || 0;

  const getPriorityColor = (p: string) => {
    if (p === "High" || p === "destructive")
      return "text-destructive bg-destructive/10 border-destructive/20";
    if (p === "Medium")
      return "text-orange-500 bg-orange-500/10 border-orange-500/20";
    return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8 pt-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Link
              href="/dashboard/history"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <span className="text-[13px] font-semibold text-muted-foreground ">
              Analysis Report
            </span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-[24px] font-semibold text-foreground">
              Conversion Results
            </h1>
            <Badge
              variant="outline"
              className="bg-muted/50 border-border/50 text-[13px] font-normal px-2 py-0.5 rounded-md"
            >
              {new Date(scan.createdAt).toLocaleDateString(undefined, {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </Badge>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={scan.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-muted-foreground font-normal hover:text-primary transition-colors flex items-center gap-1.5 p-1 px-2 rounded-md hover:bg-muted/50 w-fit"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {scan.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </a>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="rounded-md">
                  <p className="text-[13px] font-semibold">{scan.url}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>

      {/* Hero Stats Grid */}
      <div className="grid gap-6 md:grid-cols-12">
        {/* Friction Centerpiece */}
        <Card className="md:col-span-4 bg-card/40 backdrop-blur-md border-border/50 shadow-none ring-0 overflow-hidden relative group">
          <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-2">
            <CardTitle className="text-[14px] font-semibold text-muted-foreground flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Impact Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center pt-4 pb-8 space-y-6">
            <FrictionGauge score={scan.frictionScore} size={160} />
            <div className="text-center space-y-1">
              <p className="text-[13px] font-semibold text-foreground">
                {scan.frictionScore > 60
                  ? "Critical Resistance"
                  : scan.frictionScore > 30
                    ? "Moderate Resistance"
                    : "Low Resistance"}
              </p>
              <p className="text-[13px] text-muted-foreground font-medium italic">
                Higher friction points kill conversion rates instantly.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Revenue and Issues Grid */}
        <div className="md:col-span-8 grid gap-6 sm:grid-cols-2">
          {/* Revenue Lift Card */}
          <Card className="bg-card/40 backdrop-blur-md border-border/50 shadow-none ring-0 overflow-hidden relative group">
            <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="pb-2">
              <CardTitle className="text-[13px] font-semibold text-emerald-500 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Projected Revenue Lift
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-4">
              <div className="flex flex-col gap-2">
                <div className="text-[42px] font-semibold text-emerald-500 leading-tight">
                  +${scan.revenueLeakage.toLocaleString()}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    Monthly
                  </span>
                  <p className="text-[13px] text-muted-foreground font-medium italic">
                    Estimated from friction reduction
                  </p>
                </div>
                <div className="mt-6 p-4 rounded-md bg-emerald-500/5 border border-emerald-500/10">
                  <p className="text-[13px] text-emerald-800 dark:text-emerald-400 font-medium leading-relaxed">
                    By addressing the top high-priority issues, you can recover
                    significant revenue leakage currently lost to funnel
                    friction.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats Grid */}
          <div className="grid gap-6">
            <Card className="bg-card/40 backdrop-blur-md border-border/50 shadow-none ring-0 overflow-hidden relative h-fit">
              <CardContent className="p-6">
                <div className="flex flex-col gap-4">
                  <div className="h-10 w-10 rounded-md bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] font-semibold text-muted-foreground ">
                      Critical Leaks
                    </p>
                    <p className="text-[28px] font-semibold text-destructive">
                      {criticalCount}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card/40 backdrop-blur-md border-border/50 shadow-none ring-0 overflow-hidden relative h-fit">
              <CardContent className="p-6">
                <div className="flex flex-col gap-4">
                  <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] font-semibold text-muted-foreground ">
                      Total Recommendations
                    </p>
                    <p className="text-[28px] font-semibold text-primary">
                      {report.issues?.length || 0}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Prioritized Issues (Client Component) */}
        <ReportIssuesClient initialIssues={report.issues || []} />

        {/* Sidebar Sections */}
        <div className="lg:col-span-4 space-y-8">
          {/* Quick Wins Card */}
          <Card className="bg-card/40 backdrop-blur-md border-border/50 shadow-none ring-0 overflow-hidden border">
            <CardHeader className="bg-muted/30 border-b pb-4">
              <CardTitle className="text-[14px] font-semibold text-foreground flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber-500" />
                Instant Quick Wins
              </CardTitle>
              <CardDescription className="text-[13px] font-normal">
                Apply these in under 5 minutes
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {report.quickWins?.map((win: any) => (
                <div key={win.id} className="group">
                  <div className="space-y-2">
                    <p className="text-[13px] font-semibold leading-none text-foreground">
                      {win.title}
                    </p>
                    <p className="text-[13px] text-muted-foreground leading-relaxed font-normal bg-muted/30 p-2.5 rounded-md border border-border/30">
                      {win.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Detailed Metric Scores */}
          <Card className="bg-card/40 backdrop-blur-md border-border/50 shadow-none ring-0 overflow-hidden border">
            <CardHeader className="bg-muted/30 border-b pb-4">
              <CardTitle className="text-[14px] font-semibold text-foreground flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {[
                {
                  label: "Market Clarity",
                  score: report.score.clarity,
                  icon: Eye,
                  color: "bg-blue-500",
                },
                {
                  label: "Trust Reliability",
                  score: report.score.trust,
                  icon: ShieldCheck,
                  color: "bg-emerald-500",
                },
                {
                  label: "Value Proposition",
                  score: report.score.offerStrength,
                  icon: Type,
                  color: "bg-amber-500",
                },
                {
                  label: "Conversion Flow",
                  score: report.score.ctaVisibility,
                  icon: MousePointer2,
                  color: "bg-indigo-500",
                },
              ].map((metric) => (
                <div key={metric.label} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "h-7 w-7 rounded-md bg-muted/50 flex items-center justify-center",
                        )}
                      >
                        <metric.icon className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                      <span className="text-[13px] font-semibold text-muted-foreground">
                        {metric.label}
                      </span>
                    </div>
                    <span className="text-[13px] font-semibold text-foreground">
                      {metric.score}
                      <span className="text-muted-foreground font-normal text-[13px] ml-0.5">
                        /100
                      </span>
                    </span>
                  </div>
                  <div className="relative h-1.5 w-full bg-muted/50 rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "absolute inset-y-0 left-0 transition-all duration-1000 ease-out rounded-full",
                        metric.color,
                      )}
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
