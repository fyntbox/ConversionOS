"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Target,
  Search,
  History,
  Trophy,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function CompetitorsPage() {
  const [yourUrl, setYourUrl] = useState("");
  const [competitorUrl, setCompetitorUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!yourUrl || !competitorUrl) return;
    setIsLoading(true);
    // Simulate API call for now
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8 pt-6">
      <div className="flex flex-col">
        <h2 className="text-[20px] font-bold tracking-tight text-foreground">
          Competitor Analysis
        </h2>
        <p className="text-muted-foreground text-[14px]">
          Benchmark your website against industry rivals to uncover conversion
          gaps.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-full md:col-span-2 lg:col-span-1 border-border/50 bg-card/40 backdrop-blur-md self-start rounded-md shadow-none ring-0">
          <CardHeader className="bg-muted/30 border-b pb-4">
            <CardTitle className="text-[16px] font-bold text-foreground flex items-center gap-2">
              <Search className="h-4 w-4 text-primary" />
              New Comparison
            </CardTitle>
            <CardDescription className="text-[13px] font-medium">
              Enter two URLs to compare their conversion mechanics.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleAnalysis} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-muted-foreground ">
                  Your Website
                </label>
                <Input
                  placeholder="https://yourwebsite.com"
                  value={yourUrl}
                  onChange={(e) => setYourUrl(e.target.value)}
                  className="h-11 bg-background border-border/50 rounded-md shadow-none"
                  required
                  type="url"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-muted-foreground ">
                  Competitor Website
                </label>
                <Input
                  placeholder="https://competitor.com"
                  value={competitorUrl}
                  onChange={(e) => setCompetitorUrl(e.target.value)}
                  className="h-11 bg-background border-border/50 rounded-md shadow-none"
                  required
                  type="url"
                />
              </div>
              <Button
                className="w-full h-11 font-bold mt-2 rounded-md shadow-none"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Target className="mr-2 h-4 w-4" />
                    Start Analysis
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="col-span-full lg:col-span-2 grid gap-4 md:grid-cols-2">
          <Card className="border-border/50 bg-muted/20 rounded-md shadow-none ring-0">
            <CardHeader>
              <div className="p-2 w-fit rounded-md bg-primary/10 text-primary mb-2">
                <Search className="h-5 w-5" />
              </div>
              <CardTitle className="text-[16px] font-bold text-foreground">
                Gap Analysis
              </CardTitle>
              <CardDescription className="text-[13px] font-medium">
                Compare specific conversion steps.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary/20 w-full animate-pulse"></div>
              </div>
              <p className="text-[13px] text-muted-foreground mt-4 italic flex items-center gap-1 font-medium">
                <AlertCircle className="h-3 w-3" />
                Start an analysis to see data
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-muted/20 rounded-md shadow-none ring-0">
            <CardHeader>
              <div className="p-2 w-fit rounded-md bg-emerald-500/10 text-emerald-500 mb-2">
                <History className="h-5 w-5" />
              </div>
              <CardTitle className="text-[16px] font-bold text-foreground">
                Benchmarking
              </CardTitle>
              <CardDescription className="text-[13px] font-medium">
                Friction score comparison.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-[13px] font-bold ">
                    <span className="text-muted-foreground">Your Average</span>
                    <span className="text-foreground">---/100</span>
                  </div>
                  <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-muted-foreground/10 w-0"></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[13px] font-bold ">
                    <span className="text-muted-foreground">
                      Industry Top 10%
                    </span>
                    <span className="text-foreground">---/100</span>
                  </div>
                  <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-muted-foreground/10 w-0"></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-full border-border/50 overflow-hidden bg-card/30 rounded-md shadow-none ring-0">
            <CardHeader className="bg-muted/30 border-b pb-4">
              <CardTitle className="text-[16px] font-bold text-foreground">
                Performance Comparison
              </CardTitle>
              <CardDescription className="text-[13px] font-medium">
                Historical friction score tracking
              </CardDescription>
            </CardHeader>
            <CardContent className="h-[180px] flex items-center justify-center p-12">
              <div className="flex flex-col items-center gap-4 text-center">
                <Trophy className="h-8 w-8 text-muted-foreground/30" />
                <p className="text-[13px] text-muted-foreground max-w-xs leading-relaxed font-medium">
                  Run a comparison to see how your site stacks up against rivals
                  in real-time.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
