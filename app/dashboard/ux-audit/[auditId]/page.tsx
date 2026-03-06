import { UxAuditReport } from "@/types/ux-audit.types";
import { cn } from "@/lib/utils";
import { DownloadReportButton } from "@/components/download-report-button";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import {
  Eye,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ShieldCheck,
  Layout,
  Accessibility,
  BookOpen,
  Zap,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default async function UxAuditReportPage({
  params,
}: {
  params: Promise<{ auditId: string }> | { auditId: string };
}) {
  const resolvedParams = await params;
  const { auditId } = resolvedParams;

  const audit = (await prisma.uxAudit.findUnique({
    where: { id: auditId },
  })) as any;

  if (!audit) {
    notFound();
  }

  const report = audit.auditJson as UxAuditReport;

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-500";
    if (score >= 75) return "text-primary";
    if (score >= 60) return "text-orange-500";
    return "text-destructive";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return "90-100: Excellent UX";
    if (score >= 75) return "75-89: Good UX";
    if (score >= 60) return "60-74: Needs Improvement";
    return "<60: Poor UX";
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8 pt-6 container mx-auto">
      <div className="flex items-center justify-between">
        <Link href="/dashboard/ux-audit">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Audits
          </Button>
        </Link>
        <div className="flex items-center gap-3">
          <Badge
            variant="outline"
            className="h-7 border-border/50 text-[12px] font-medium"
          >
            Audit ID: {audit.id.split("-")[0]}
          </Badge>
          <DownloadReportButton
            data={report}
            filename={`ux-audit-${audit.url.replace(/[^a-z0-9]/gi, "_").toLowerCase()}`}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {/* Main Score Card */}
        <Card className="col-span-4 md:col-span-1 border-border/50 bg-card/50 backdrop-blur-sm shadow-none">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-[13px] font-semibold text-muted-foreground uppercase tracking-wider">
              Overall UX Score
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
            <div
              className={cn(
                "text-7xl font-bold transition-all",
                getScoreColor(report.ux_score),
              )}
            >
              {report.ux_score}
            </div>
            <div className="text-[14px] font-medium text-muted-foreground">
              {getScoreBadge(report.ux_score)}
            </div>
            <div className="w-full pt-4 space-y-3">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[12px] font-medium">
                  <span>Accessibility</span>
                  <span>{report.accessibility_score}%</span>
                </div>
                <Progress
                  value={report.accessibility_score}
                  className="h-1.5"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[12px] font-medium">
                  <span>Heuristics</span>
                  <span>{report.heuristics_score}%</span>
                </div>
                <Progress value={report.heuristics_score} className="h-1.5" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[12px] font-medium">
                  <span>Visual Hierarchy</span>
                  <span>{report.hierarchy_score}%</span>
                </div>
                <Progress value={report.hierarchy_score} className="h-1.5" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Info Grid */}
        <div className="col-span-4 md:col-span-3 grid gap-6 md:grid-cols-3">
          <Card className="border-border/50 bg-card/50 shadow-none">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Accessibility className="h-4 w-4 text-primary" />
                <CardTitle className="text-[15px]">Accessibility</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                Evaluated against WCAG standards for color contrast, font
                readability, and keyboard navigation.
              </p>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card/50 shadow-none">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <CardTitle className="text-[15px]">UX Heuristics</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                Analysis based on Nielsen's 10 usability principles for user
                interface design.
              </p>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card/50 shadow-none">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                <CardTitle className="text-[15px]">Design Laws</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                Review of behavioral design patterns like Hick's Law, Fitts's
                Law, and Miller's Law.
              </p>
            </CardContent>
          </Card>

          {/* Design Laws Compliance */}
          <Card className="col-span-4 border-border/50 bg-card/50 shadow-none">
            <CardHeader>
              <CardTitle className="text-[18px]">
                UX Design Laws Compliance
              </CardTitle>
              <CardDescription className="text-[13px]">
                Evaluation against behavioral UX laws
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(report.laws_compliance).map(([law, passed]) => (
                  <div
                    key={law}
                    className="flex items-center gap-3 p-3 rounded-md bg-muted/20 border border-border/50"
                  >
                    {passed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-orange-500 shrink-0" />
                    )}
                    <span className="text-[13px] font-medium capitalize">
                      {law.replace("_", " ")}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Violations */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <XCircle className="h-5 w-5 text-destructive" />
            Heuristic Violations
          </h3>
          <div className="space-y-4">
            {report.violations.map((v, i) => (
              <Card
                key={i}
                className="border-border/50 overflow-hidden shadow-none hover:border-border transition-all"
              >
                <div
                  className={cn(
                    "h-1 w-full",
                    v.severity === "High"
                      ? "bg-destructive"
                      : v.severity === "Medium"
                        ? "bg-orange-500"
                        : "bg-primary",
                  )}
                />
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-[16px]">{v.title}</CardTitle>
                    <Badge
                      variant={
                        v.severity === "High" ? "destructive" : "secondary"
                      }
                      className="rounded-sm"
                    >
                      {v.severity} Impact
                    </Badge>
                  </div>
                  <CardDescription className="text-[12px] font-medium text-primary uppercase">
                    Principle: {v.principle}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 rounded-md bg-muted/30 text-[13px] text-muted-foreground border border-border/30 italic">
                    Recommendation: {v.recommendation}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            AI UX Suggestions
          </h3>
          <Card className="border-primary/20 bg-primary/5 shadow-none p-0 overflow-hidden">
            <CardContent className="p-6">
              <ul className="space-y-6">
                {report.ai_suggestions.map((s, i) => (
                  <li key={i} className="flex gap-4 group">
                    <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-[12px] font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      {i + 1}
                    </div>
                    <p className="text-[14px] leading-relaxed text-foreground">
                      {s}
                    </p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Friction Areas */}
          <div className="pt-4 space-y-4">
            <h4 className="text-lg font-semibold">UX Friction Areas</h4>
            {report.friction_areas.map((f, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-md border border-border/50 bg-card"
              >
                <AlertCircle className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-[14px] font-semibold">{f.issue}</div>
                  <div className="text-[13px] text-muted-foreground leading-relaxed">
                    <span className="font-medium text-foreground">Impact:</span>{" "}
                    {f.impact} — {f.recommendation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
