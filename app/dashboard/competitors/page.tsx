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
  TrendingUp,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ComparisonResult {
  yourScore: number;
  competitorScore: number;
  gaps: Array<{
    category: string;
    yourPerformance: string;
    competitorPerformance: string;
    recommendation: string;
  }>;
  winningEdge: string;
  revenueGaps: string;
}

export default function CompetitorsPage() {
  const [yourUrl, setYourUrl] = useState("");
  const [competitorUrl, setCompetitorUrl] = useState("");
  const [aiModel, setAiModel] = useState("nemotron");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ComparisonResult | null>(null);

  const handleAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!yourUrl || !competitorUrl) return;
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/ai/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          yourUrl,
          competitorUrl,
          aiProvider: aiModel === "mistral" ? "ollama" : "openrouter",
          aiModel:
            aiModel === "mistral"
              ? "mistral"
              : "nvidia/nemotron-3-nano-30b-a3b:free",
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Comparison failed");

      setResult(data);
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Failed to analyze competitors.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8 pt-6">
      <div className="flex flex-col">
        <h2 className="text-[20px] font-semibold text-foreground">
          Competitor Analysis
        </h2>
        <p className="text-muted-foreground text-[14px]">
          Benchmark your website against industry rivals to uncover conversion
          gaps.
        </p>
      </div>

      <div className="grid gap-8">
        {/* Top: New Comparison Form */}
        <Card className="border-border/50 bg-card/40 backdrop-blur-md rounded-md shadow-none ring-0">
          <CardHeader className="bg-muted/30 border-b pb-4">
            <CardTitle className="text-[16px] font-semibold text-foreground flex items-center gap-2">
              <Search className="h-4 w-4 text-primary" />
              New Comparison Benchmark
            </CardTitle>
            <CardDescription className="text-[13px] font-medium">
              Enter two URLs to run a deep-dive conversion comparison between
              your site and a rival.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <form
              onSubmit={handleAnalysis}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end"
            >
              <div className="space-y-2">
                <label className="text-[13px] font-semibold text-muted-foreground">
                  Your Website
                </label>
                <Input
                  placeholder="https://yourwebsite.com"
                  value={yourUrl}
                  onChange={(e) => setYourUrl(e.target.value)}
                  className="h-12 bg-background/50 border-border/50 rounded-md shadow-none"
                  required
                  type="url"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-semibold text-muted-foreground">
                  Competitor Website
                </label>
                <Input
                  placeholder="https://competitor.com"
                  value={competitorUrl}
                  onChange={(e) => setCompetitorUrl(e.target.value)}
                  className="h-12 bg-background/50 border-border/50 rounded-md shadow-none"
                  required
                  type="url"
                />
              </div>
              <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <label className="text-[13px] font-semibold text-muted-foreground">
                    AI Model
                  </label>
                  <Select value={aiModel} onValueChange={setAiModel}>
                    <SelectTrigger className="h-12 bg-background/50 border-border/50 rounded-md shadow-none">
                      <SelectValue placeholder="AI Model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nemotron">Nemotron (Cloud)</SelectItem>
                      <SelectItem value="mistral">Mistral (Local)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  className="h-12 px-8 font-semibold rounded-md shadow-none self-end"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Target className="mr-2 h-4 w-4" />
                      Compare
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Results Section */}
        {result ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Gap Analysis (Left 2/3) */}
              <Card className="lg:col-span-2 border-border/50 bg-card/40 backdrop-blur-md rounded-md shadow-none ring-0">
                <CardHeader className="bg-muted/30 border-b pb-4">
                  <CardTitle className="text-[16px] font-semibold flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                    Conversion Gap Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.gaps.map((gap, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-lg bg-background/50 border border-border/50 space-y-3 hover:border-primary/30 transition-colors"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-[13px] font-semibold px-2 py-0.5 bg-primary/10 text-primary rounded-md ">
                            {gap.category}
                          </span>
                        </div>
                        <div className="grid gap-3 text-[13px]">
                          <div className="bg-muted/30 p-2 rounded-md">
                            <p className="text-muted-foreground font-semibold text-[13px]  mb-1">
                              Your Focus
                            </p>
                            <p className="leading-relaxed">
                              {gap.yourPerformance}
                            </p>
                          </div>
                          <div className="bg-emerald-500/5 p-2 rounded-md border border-emerald-500/10">
                            <p className="text-emerald-600 font-semibold text-[13px]  mb-1">
                              Competitor Strategy
                            </p>
                            <p className="leading-relaxed">
                              {gap.competitorPerformance}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Benchmarking (Right 1/3) */}
              <Card className="border-border/50 bg-card/40 backdrop-blur-md rounded-md shadow-none ring-0">
                <CardHeader className="bg-muted/30 border-b pb-4">
                  <CardTitle className="text-[16px] font-semibold flex items-center gap-2">
                    <History className="h-4 w-4 text-primary" />
                    Scores
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-8">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm font-semibold">
                      <span className="text-muted-foreground">
                        Your Website
                      </span>
                      <span className="text-primary">
                        {result.yourScore}/100
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-1000"
                        style={{ width: `${result.yourScore}%` }}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm font-semibold">
                      <span className="text-muted-foreground">Competitor</span>
                      <span className="text-red-400">
                        {result.competitorScore}/100
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-400 transition-all duration-1000"
                        style={{ width: `${result.competitorScore}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border/50">
                    <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                      <p className="text-[13px] font-semibold text-emerald-600 mb-2 flex items-center gap-2">
                        <Trophy className="h-4 w-4" /> Winning Edge
                      </p>
                      <p className="text-[13px] text-foreground leading-relaxed italic">
                        "{result.winningEdge}"
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Report Section */}
            <Card className="border-border/50 bg-card/40 backdrop-blur-md rounded-md shadow-none ring-0">
              <CardHeader className="bg-muted/30 border-b pb-4">
                <CardTitle className="text-[16px] font-semibold flex items-center gap-2">
                  <History className="h-4 w-4 text-primary" />
                  Detailed Comparison Report
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <h4 className="text-[14px] font-semibold  text-muted-foreground">
                      Strategic Recommendations
                    </h4>
                    <div className="space-y-4">
                      {result.gaps.map((gap, i) => (
                        <div
                          key={i}
                          className="flex gap-4 p-4 rounded-lg border border-border/50 bg-background/30 group hover:bg-background/60 transition-colors"
                        >
                          <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold shrink-0">
                            {i + 1}
                          </div>
                          <div className="space-y-1">
                            <p className="text-[13px] font-semibold text-foreground">
                              {gap.category} Fix
                            </p>
                            <p className="text-[13px] text-muted-foreground leading-relaxed font-medium">
                              {gap.recommendation}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-[14px] font-semibold  text-muted-foreground">
                      Market Positioning
                    </h4>
                    <div className="p-6 rounded-xl bg-muted/20 border border-border/50 space-y-4 font-normal leading-relaxed text-[14px]">
                      <p className="text-muted-foreground">
                        Based on the analysis between{" "}
                        <span className="text-foreground font-semibold">
                          {yourUrl}
                        </span>{" "}
                        and{" "}
                        <span className="text-foreground font-semibold">
                          {competitorUrl}
                        </span>
                        , the primary conversion gap lies in the{" "}
                        <span className="text-primary font-semibold">
                          {result.gaps[0]?.category}
                        </span>
                        .
                      </p>
                      <p className="text-muted-foreground italic">
                        {result.revenueGaps}
                      </p>
                      <div className="pt-4 border-t border-border/50">
                        <p className="text-foreground font-medium">
                          Implementation of these changes is estimated to help
                          bridge the conversion authority gap currently held by
                          the competitor.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-muted/5 border border-dashed border-border/50 rounded-xl">
            <Target className="h-12 w-12 text-muted-foreground/20 mb-4" />
            <h3 className="text-lg font-semibold text-muted-foreground">
              No comparison data yet
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs text-center">
              Add URLs above to start your bench-marking analysis.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
