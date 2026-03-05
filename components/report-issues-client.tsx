"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  ShieldCheck,
  Lightbulb,
  Zap,
  Filter,
  AlertOctagon,
  AlertTriangle,
  Info,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface Issue {
  id: string;
  priority: string;
  category: string;
  whatIsWrong: string;
  whyItHurts: string;
  exactFix: string;
  improvedCopy?: string;
}

interface ReportIssuesClientProps {
  initialIssues: Issue[];
}

export function ReportIssuesClient({ initialIssues }: ReportIssuesClientProps) {
  const [filter, setFilter] = useState<string>("all");

  const priorities = ["all", "critical", "high", "medium", "low"];

  const filteredIssues = initialIssues.filter((issue) => {
    if (filter === "all") return true;
    // Normalize priority Comparison (assuming issue.priority might match these)
    return issue.priority.toLowerCase() === filter.toLowerCase();
  });

  const getPriorityInfo = (p: string) => {
    const pLower = p.toLowerCase();
    if (pLower === "critical")
      return {
        color:
          "text-red-600 bg-red-100 dark:bg-red-900/30 border-red-200 dark:border-red-800",
        bar: "bg-red-600",
        icon: AlertOctagon,
      };
    if (pLower === "high" || pLower === "destructive")
      return {
        color: "text-destructive bg-destructive/10 border-destructive/20",
        bar: "bg-destructive",
        icon: AlertTriangle,
      };
    if (pLower === "medium")
      return {
        color: "text-orange-500 bg-orange-500/10 border-orange-500/20",
        bar: "bg-orange-500",
        icon: AlertTriangle,
      };
    return {
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
      bar: "bg-emerald-500",
      icon: Info,
    };
  };

  return (
    <div className="lg:col-span-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
        <h3 className="text-[18px] font-bold text-foreground flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" />
          Prioritized Implementation Plan
        </h3>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 p-1 bg-muted/40 rounded-lg border border-border/50 overflow-x-auto no-scrollbar relative">
            {priorities.map((p) => (
              <button
                key={p}
                onClick={() => setFilter(p)}
                className={cn(
                  "relative h-8 text-[13px] font-bold px-4 rounded-md transition-colors  z-10 outline-none",
                  filter === p
                    ? "text-background"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {filter === p && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-foreground rounded-md"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-20">{p}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredIssues.length === 0 ? (
          <Card className="p-12 text-center border-dashed border-2 border-border/50 bg-card/20 rounded-md">
            <div className="flex flex-col items-center gap-3">
              <Filter className="h-8 w-8 text-muted-foreground opacity-20" />
              <p className="text-muted-foreground font-medium text-[14px]">
                No {filter} priority issues found.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilter("all")}
                className="mt-2 text-[12px] font-bold"
              >
                Show all issues
              </Button>
            </div>
          </Card>
        ) : (
          filteredIssues.map((issue) => {
            const pInfo = getPriorityInfo(issue.priority);
            const PriorityIcon = pInfo.icon;

            return (
              <Card
                key={issue.id}
                className="border-border/50 bg-card/40 backdrop-blur-md shadow-none ring-0 overflow-hidden hover:bg-card/60 transition-all border group"
              >
                <div className="flex flex-col">
                  {/* Status Bar */}
                  <div className={cn("h-1 w-full", pInfo.bar)} />

                  <div className="p-6 flex flex-col sm:flex-row gap-6">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-3">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[13px] font-bold  h-6 rounded-md border py-0 px-2 flex items-center gap-1",
                            pInfo.color,
                          )}
                        >
                          <PriorityIcon className="h-3 w-3" />
                          {issue.priority} Priority
                        </Badge>
                        <Badge
                          variant="secondary"
                          className="text-[13px] font-bold  h-6 rounded-md border py-0 px-2 bg-muted/50 text-muted-foreground border-border/50"
                        >
                          {issue.category}
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-[16px] font-bold text-foreground leading-snug">
                          {issue.whatIsWrong}
                        </h4>
                        <p className="text-[13px] text-muted-foreground font-normal leading-relaxed">
                          {issue.whyItHurts}
                        </p>
                      </div>

                      <div className="rounded-xl border border-border/50 bg-muted/20 overflow-hidden mt-4">
                        <div className="p-5">
                          <div className="flex items-start gap-3">
                            <div className="h-7 w-7 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/20">
                              <Lightbulb className="h-4 w-4 text-emerald-500" />
                            </div>
                            <div className="space-y-1.5">
                              <span className="text-[13px] font-bold text-muted-foreground ">
                                Recommended Fix
                              </span>
                              <p className="text-[14px] text-foreground font-normal leading-relaxed">
                                {issue.exactFix}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {issue.improvedCopy && (
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10 mt-4 group/copy transition-all hover:bg-primary/[0.08]">
                          <div className="flex items-start gap-4">
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5 border border-primary/20">
                              <Zap className="h-4 w-4 text-primary" />
                            </div>
                            <div className="space-y-1">
                              <span className="text-[13px] font-bold text-primary  flex items-center gap-2">
                                Suggested Copywriting
                              </span>
                              <p className="text-[14px] font-medium italic text-foreground leading-relaxed">
                                "{issue.improvedCopy}"
                              </p>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            className="h-9 px-4 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 text-[13px] font-bold shadow-none shrink-0"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            Rewrite with AI
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
